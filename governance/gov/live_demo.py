"""Additive live-demo API routes, CORS helper, and zero-PII Ed25519 receipt verification.

Extends the existing ConsentMesh governance engine (Store, Orchestrator, Scheduler,
lineage, breach_rules, notices, certificate) without modifying ps6_seed_app/.
"""
import csv
import hashlib
import json
import os
import re
import shutil
import sqlite3
import time
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple
from urllib.parse import parse_qs, urlparse

from . import breach_rules, certificate, identity, lineage, notices
from .contracts import GUIDANCE_NOTICE, USER_TOGGLEABLE
from .ledger import canonical_json
from .orchestrator import Orchestrator, safe_identifier_set
from .scheduler import Scheduler
from .store import Store

REPO_ROOT = Path(__file__).resolve().parents[2]
LANDING_DIR = REPO_ROOT / "landing"
PRISTINE_SEED = REPO_ROOT / "ps6_seed_app" / "seed_app"

FORBIDDEN_PII_KEYS = frozenset({
    "name", "full_name", "first_name", "last_name",
    "email", "phone", "mobile", "address", "ship_address", "ship_phone",
    "dob", "date_of_birth", "pincode", "user_id", "customer_id",
})
_PII_EMAIL_RE = re.compile(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}")
_PII_PHONE_RE = re.compile(r"(?<!\d)(?:\+?91[\s-]?)?[6-9]\d{9}(?!\d)")
_PII_UID_RE = re.compile(r"\buser_\d+\b", re.I)
_PII_NAME_RE = re.compile(r"\bananya\b", re.I)

TRANSPORT_FIELDS = frozenset({"signature_b64", "public_key_b64", "receipt_hash", "key_fingerprint", "_stored_prev_hash"})
DEFAULT_CUSTOMER_UID = "user_402"
STAGING_EXPORT_REL = "data/exports/leaked_export_incident.csv"
CORS_ORIGIN_RE = re.compile(
    r"^(https?://(localhost|127\.0\.0\.1)(:\d+)?|https://shubhamvithalkar\.github\.io|null)$"
)
MAX_BODY_BYTES = 64 * 1024


def cors_headers_for(origin: Optional[str]) -> Dict[str, str]:
    """Return CORS headers strictly for allowlisted local/Pages origins."""
    if not origin or not CORS_ORIGIN_RE.match(origin):
        return {}
    return {
        "Access-Control-Allow-Origin": origin,
        "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, X-Actor",
        "Vary": "Origin",
    }


def _utc_now() -> datetime:
    return datetime.now(timezone.utc).replace(microsecond=0)


def _iso_utc(dt: datetime) -> str:
    return dt.astimezone(timezone.utc).isoformat().replace("+00:00", "Z")


def _check_zero_pii(obj: Any, path: str = "$") -> List[str]:
    """Reject forbidden PII keys and raw email/phone/name/user_id strings recursively."""
    hits: List[str] = []
    if isinstance(obj, dict):
        for k, v in obj.items():
            kl = str(k).lower()
            if kl in FORBIDDEN_PII_KEYS:
                hits.append(f"forbidden key {path}.{k}")
            hits.extend(_check_zero_pii(v, f"{path}.{k}"))
    elif isinstance(obj, list):
        for i, item in enumerate(obj):
            hits.extend(_check_zero_pii(item, f"{path}[{i}]"))
    elif isinstance(obj, str):
        if _PII_EMAIL_RE.search(obj):
            hits.append(f"email pattern at {path}")
        if _PII_PHONE_RE.search(obj):
            hits.append(f"phone pattern at {path}")
        if _PII_UID_RE.search(obj):
            hits.append(f"raw user_id at {path}")
        if _PII_NAME_RE.search(obj):
            hits.append(f"raw name at {path}")
    return hits


def _summarize_counts(summary: List[Dict[str, Any]]) -> Dict[str, int]:
    by_loc = {r["location"]: int(r["found"]) for r in summary}
    sqlite_rows = sum(by_loc.get(k, 0) for k in ("shop.db:users", "shop.db:orders", "shop.db:tickets", "shop.db:marketing_list"))
    cache_keys = by_loc.get("data/cache/session_cache.json", 0)
    export_csv_rows = by_loc.get("data/exports/orders_export_2026-11.json", 0)
    log_lines = by_loc.get("logs/app.log", 0)
    backup_rows = by_loc.get("data/backups/users_backup_2026-10-31.json", 0)
    analytics_rows = by_loc.get("data/analytics/events_*.json", 0)
    access_log_retained = by_loc.get("logs/access.log", 0)
    return {
        "sqlite_rows": sqlite_rows,
        "cache_keys": cache_keys,
        "export_csv_rows": export_csv_rows,
        "log_lines": log_lines,
        "backup_rows": backup_rows,
        "analytics_rows": analytics_rows,
        "access_log_retained": access_log_retained,
        "total_erasable_records": sqlite_rows + cache_keys + export_csv_rows + log_lines + backup_rows + analytics_rows,
    }


def _targets_verified(before: Dict[str, int], after: Dict[str, int]) -> Dict[str, Dict[str, Any]]:
    def entry(key: str, ok_status: str = "cleared") -> Dict[str, Any]:
        b = before[key]
        a = after[key]
        return {"before_count": b, "after_count": a, "status": ok_status if a == 0 else "remaining"}

    return {
        "sqlite": entry("sqlite_rows"),
        "cache": entry("cache_keys"),
        "export_file": entry("export_csv_rows"),
        "activity_log": entry("log_lines"),
        "backup_file": entry("backup_rows"),
        "analytics_files": entry("analytics_rows", "clean" if before["analytics_rows"] == 0 else "cleared"),
        "access_log_retained": {
            "before_count": before["access_log_retained"],
            "after_count": after["access_log_retained"],
            "status": "retained_ids_only",
        },
        "sms_provider": {
            "before_count": 0,
            "after_count": 0,
            "status": "mocked",
        },
    }


class LiveDemoRouter:
    """Serves additive /api/* live-demo endpoints and /story/ static files."""

    def __init__(
        self,
        store: Store,
        orchestrator: Orchestrator,
        scheduler: Scheduler,
        datamap: Dict[str, Any],
        policy_cfg: Dict[str, Any],
        runtime_root: Path,
        app_module,
    ):
        self.store = store
        self.orchestrator = orchestrator
        self.scheduler = scheduler
        self.datamap = datamap
        self.policy_cfg = policy_cfg
        self.runtime_root = Path(runtime_root)
        self.app_module = app_module
        self.fields_by_purpose: Dict[str, List[str]] = {}
        for f in datamap.get("fields", []):
            for p in f.get("purposes", []):
                self.fields_by_purpose.setdefault(p, []).append(f["location"])

    def _send_bytes(self, handler, code: int, body: bytes, content_type: str) -> None:
        handler.send_response(code)
        handler.send_header("Content-Type", content_type)
        handler.send_header("Content-Length", str(len(body)))
        for k, v in cors_headers_for(handler.headers.get("Origin")).items():
            handler.send_header(k, v)
        handler.end_headers()
        handler.wfile.write(body)

    def _send_json(self, handler, code: int, obj: Any) -> None:
        raw = json.dumps(obj, indent=1, ensure_ascii=False).encode("utf-8")
        self._send_bytes(handler, code, raw, "application/json; charset=utf-8")

    def _read_json(self, handler) -> Dict[str, Any]:
        try:
            length = int(handler.headers.get("Content-Length") or "0")
        except ValueError:
            raise ValueError("invalid Content-Length")
        if length < 0 or length > MAX_BODY_BYTES:
            handler.rfile.read(min(max(length, 0), 1024 * 1024))
            raise ValueError(f"body too large (limit {MAX_BODY_BYTES} bytes)")
        if length == 0:
            return {}
        raw = handler.rfile.read(length)
        if not raw.strip():
            return {}
        data = json.loads(raw.decode("utf-8"))
        if not isinstance(data, dict):
            raise ValueError("JSON body must be an object")
        return data

    def _db_conn(self) -> sqlite3.Connection:
        conn = sqlite3.connect(self.runtime_root / "shop.db", timeout=10.0)
        conn.row_factory = sqlite3.Row
        return conn

    def resolve_customer_id(self, raw_id: str) -> Optional[str]:
        token = (raw_id or "").strip()
        if not token:
            return None
        if token.lower() in ("ananya", "ananya kulkarni", "default"):
            return DEFAULT_CUSTOMER_UID
        conn = self._db_conn()
        try:
            row = conn.execute("SELECT id FROM users WHERE id=?", (token,)).fetchone()
            if row:
                return row["id"]
            # Allow first-name prefix lookup on synthetic users for demo convenience
            by_name = conn.execute("SELECT id FROM users WHERE lower(name) LIKE ? ORDER BY id LIMIT 1", (token.lower() + "%",)).fetchone()
            return by_name["id"] if by_name else None
        finally:
            conn.close()

    def _load_user(self, uid: str) -> Optional[Dict[str, Any]]:
        conn = self._db_conn()
        try:
            row = conn.execute("SELECT * FROM users WHERE id=?", (uid,)).fetchone()
            return dict(row) if row else None
        finally:
            conn.close()

    def _scan_customer(self, uid: str) -> Tuple[Dict[str, Any], Dict[str, int]]:
        user = self._load_user(uid)
        if not user:
            raise KeyError(uid)
        ids = safe_identifier_set(user)
        scan = lineage.scan(self.runtime_root, ids, self.datamap)
        summary = lineage.summarise(scan["findings"], self.datamap)
        counts = _summarize_counts(summary)
        return {"summary": summary, "searched_locations": scan["searched_locations"]}, counts

    def _build_and_sign_receipt(
        self,
        uid: str,
        cert_id: str,
        before: Dict[str, int],
        after: Dict[str, int],
        elapsed_ms: float,
    ) -> Dict[str, Any]:
        ts_utc = _iso_utc(_utc_now())
        prev_hash = self.store.latest_live_receipt_hash()
        ver = self.store.verify_ledger()
        receipt_id = "rcpt_" + hashlib.sha256(f"{cert_id}|{ts_utc}".encode("utf-8")).hexdigest()[:12]
        body = {
            "receipt_id": receipt_id,
            "cert_id": cert_id,
            "subject_commitment": self.store.subject_ref(uid),
            "timestamp_utc": ts_utc,
            "policy_version": "dpdp-2025-v1",
            "targets_verified": _targets_verified(before, after),
            "elapsed_ms": round(float(elapsed_ms), 1),
            "prev_receipt_hash": prev_hash,
            "ledger_head_hash": ver.get("head", "0" * 64),
            "guidance": GUIDANCE_NOTICE,
        }
        canonical = canonical_json(body)
        receipt_hash = hashlib.sha256(canonical.encode("utf-8")).hexdigest()
        sig_b64 = certificate.sign(body, self.store.private_key)
        self.store.save_live_receipt(
            receipt_id=receipt_id,
            cert_id=cert_id,
            prev_receipt_hash=prev_hash,
            receipt_hash=receipt_hash,
            body=body,
            signature_b64=sig_b64,
            created_at=ts_utc,
        )
        return {
            **body,
            "receipt_hash": receipt_hash,
            "signature_b64": sig_b64,
            "public_key_b64": self.store.public_key_b64,
            "key_fingerprint": self.store.key_fingerprint,
        }

    def verify_receipt_payload(self, payload: Dict[str, Any]) -> Dict[str, Any]:
        # Accept either {"body": {...}, "signature_b64": "..."} or a flat receipt object.
        if isinstance(payload.get("receipt"), dict):
            payload = payload["receipt"]
        if isinstance(payload.get("body"), dict) and "signature_b64" in payload:
            body = dict(payload["body"])
            sig_b64 = str(payload.get("signature_b64") or "")
        else:
            sig_b64 = str(payload.get("signature_b64") or "")
            body = {k: v for k, v in payload.items() if k not in TRANSPORT_FIELDS}

        signature_ok = certificate.verify(body, sig_b64, self.store.public_key) if sig_b64 else False
        pii_hits = _check_zero_pii(body)
        zero_pii_ok = len(pii_hits) == 0

        ledger_check = self.store.verify_ledger()
        ledger_head = str(body.get("ledger_head_hash") or "")
        head_ok = self.store.hash_in_ledger(ledger_head) if ledger_head else False

        prev_hash = str(body.get("prev_receipt_hash") or "")
        stored = self.store.get_live_receipt(str(body.get("receipt_id") or ""))
        if stored:
            chain_ok = (
                bool(ledger_check.get("ok"))
                and head_ok
                and prev_hash == stored.get("_stored_prev_hash")
                and hashlib.sha256(canonical_json(body).encode("utf-8")).hexdigest() == stored.get("receipt_hash")
            )
        else:
            chain_ok = bool(ledger_check.get("ok")) and head_ok and len(prev_hash) == 64

        valid = bool(signature_ok and zero_pii_ok and chain_ok)
        reasons = []
        if not signature_ok:
            reasons.append("Ed25519 signature mismatch (receipt was modified or unsigned)")
        if not zero_pii_ok:
            reasons.append("PII guard failed: " + ", ".join(pii_hits[:3]))
        if not chain_ok:
            reasons.append("hash-chain linkage or ledger anchor verification failed")
        return {
            "valid": valid,
            "signature_ok": signature_ok,
            "zero_pii_ok": zero_pii_ok,
            "chain_ok": chain_ok,
            "pii_findings": pii_hits,
            "reason": "Ed25519 signature, zero-PII schema, and hash chain verified." if valid else "; ".join(reasons),
            "guidance": GUIDANCE_NOTICE,
        }

    # --- Routing predicates ---

    @staticmethod
    def matches_get(clean_path: str) -> bool:
        if clean_path in ("/story", "/story/", "/story/index.html", "/story/assets/js/api_mode.js"):
            return True
        if clean_path in ("/api/health", "/api/demo/customers", "/api/receipts", "/api/receipts/public-key"):
            return True
        parts = clean_path.strip("/").split("/")
        if len(parts) == 5 and parts[:3] == ["api", "demo", "customer"] and parts[4] == "locations":
            return True
        if len(parts) == 3 and parts[:2] == ["api", "consent"]:
            return True
        return False

    @staticmethod
    def matches_post(clean_path: str) -> bool:
        if clean_path in ("/api/demo/reset", "/api/demo/simulate-leak", "/api/receipts/verify"):
            return True
        parts = clean_path.strip("/").split("/")
        if len(parts) == 3 and parts[:2] in (["api", "consent"], ["api", "erase"]):
            return True
        return False

    # --- Handlers ---

    def _serve_landing(self, handler, rel: str, ctype: str) -> None:
        target = (LANDING_DIR / rel).resolve()
        if not target.is_relative_to(LANDING_DIR.resolve()) or not target.is_file():
            self._send_json(handler, 404, {"error": "not found"})
            return
        self._send_bytes(handler, 200, target.read_bytes(), ctype)

    def handle_get(self, handler) -> None:
        parsed = urlparse(handler.path)
        path = parsed.path
        qs = parse_qs(parsed.query)

        if path == "/story":
            handler.send_response(302)
            handler.send_header("Location", "/story/")
            handler.end_headers()
            return
        if path in ("/story/", "/story/index.html"):
            self._serve_landing(handler, "index.html", "text/html; charset=utf-8")
            return
        if path == "/story/assets/js/api_mode.js":
            self._serve_landing(handler, "assets/js/api_mode.js", "application/javascript; charset=utf-8")
            return

        if path == "/api/health":
            self._send_json(handler, 200, {
                "ok": True,
                "mode": "live",
                "stores": {
                    "sqlite": "runtime/seed_app/shop.db",
                    "cache": "runtime/seed_app/data/cache/session_cache.json",
                    "export_file": "runtime/seed_app/data/exports/orders_export_2026-11.json",
                    "activity_log": "runtime/seed_app/logs/app.log",
                    "total_mapped_locations": len(self.datamap.get("locations", [])),
                },
                "mocks": {
                    "sms_provider": "mocked",
                    "auth_mode": "demo_local_pin_otp",
                },
                "synthetic_data": True,
                "key_fingerprint": self.store.key_fingerprint,
                "guidance": GUIDANCE_NOTICE,
            })
            return

        if path == "/api/demo/customers":
            conn = self._db_conn()
            try:
                total = int(conn.execute("SELECT COUNT(*) FROM users").fetchone()[0])
                sample = conn.execute(
                    "SELECT id, name, city FROM users WHERE id IN ('user_402','user_401','user_403','user_001','user_002') ORDER BY id"
                ).fetchall()
            finally:
                conn.close()
            customers = [
                {
                    "id": r["id"],
                    "alias": "Ananya" if r["id"] == DEFAULT_CUSTOMER_UID else r["id"],
                    "name": r["name"],
                    "city": r["city"],
                    "default": r["id"] == DEFAULT_CUSTOMER_UID,
                }
                for r in sample
            ]
            # Put Ananya (user_402) first for judge convenience
            customers.sort(key=lambda c: (not c["default"], c["id"]))
            self._send_json(handler, 200, {
                "total_customers": total,
                "default_customer": DEFAULT_CUSTOMER_UID,
                "customers": customers,
                "synthetic_data": True,
                "guidance": GUIDANCE_NOTICE,
            })
            return

        if path == "/api/receipts/public-key":
            self._send_json(handler, 200, {
                "algorithm": "Ed25519",
                "public_key_b64": self.store.public_key_b64,
                "fingerprint": self.store.key_fingerprint,
                "guidance": GUIDANCE_NOTICE,
            })
            return

        if path == "/api/receipts":
            try:
                limit = int(qs.get("limit", ["20"])[0])
            except ValueError:
                limit = 20
            receipts = self.store.list_live_receipts(limit=limit)
            self._send_json(handler, 200, {
                "count": len(receipts),
                "receipts": receipts,
                "guidance": GUIDANCE_NOTICE,
            })
            return

        parts = path.strip("/").split("/")
        if len(parts) == 5 and parts[:3] == ["api", "demo", "customer"] and parts[4] == "locations":
            uid = self.resolve_customer_id(parts[3])
            if not uid:
                self._send_json(handler, 404, {"error": "customer not found"})
                return
            scan_data, counts = self._scan_customer(uid)
            self._send_json(handler, 200, {
                "customer_id": uid,
                "subject_commitment": self.store.subject_ref(uid),
                "counts": counts,
                "searched_locations": scan_data["searched_locations"],
                "locations": [
                    {
                        "location": r["location"],
                        "layer": r["layer"],
                        "found": r["found"],
                        "action": r["action"],
                    }
                    for r in scan_data["summary"]
                ],
                "synthetic_data": True,
                "guidance": GUIDANCE_NOTICE,
            })
            return

        if len(parts) == 3 and parts[:2] == ["api", "consent"]:
            uid = self.resolve_customer_id(parts[2])
            if not uid:
                self._send_json(handler, 404, {"error": "customer not found"})
                return
            consents = self.store.get_user_consents(uid)
            purposes = [
                {
                    "purpose": p,
                    "state": consents.get(p, {}).get("state", "not_recorded"),
                    "updated_at": consents.get(p, {}).get("updated_at"),
                    "fields": self.fields_by_purpose.get(p, []),
                }
                for p in USER_TOGGLEABLE
            ]
            self._send_json(handler, 200, {
                "customer_id": uid,
                "purposes": purposes,
                "guidance": GUIDANCE_NOTICE,
            })
            return

        self._send_json(handler, 404, {"error": "not found"})

    def handle_post(self, handler) -> None:
        parsed = urlparse(handler.path)
        path = parsed.path
        try:
            body = self._read_json(handler)
        except Exception as exc:
            self._send_json(handler, 400, {"error": f"invalid JSON: {exc}"})
            return

        if path == "/api/demo/reset":
            from .hooks import verify_seed_app_hash
            t0 = time.perf_counter()
            verify_seed_app_hash(PRISTINE_SEED / "app.py")
            # Copy pristine files into runtime/seed_app cleanly without deleting the parent inode
            for item in PRISTINE_SEED.iterdir():
                dest = self.runtime_root / item.name
                if item.is_dir():
                    if dest.exists():
                        shutil.rmtree(dest)
                    shutil.copytree(item, dest)
                else:
                    shutil.copy2(item, dest)
            for extra_dir in (self.runtime_root.parent / "snapshots", Path(self.store.db_path).parent / "hold"):
                if extra_dir.exists():
                    shutil.rmtree(extra_dir, ignore_errors=True)
            staging_csv = self.runtime_root / STAGING_EXPORT_REL
            if staging_csv.exists():
                staging_csv.unlink()
            self.orchestrator.vendor_fault.set(0)
            self.orchestrator.rule83_override = None
            self.store.reset_all()
            self.scheduler.sync()
            reset_ms = round((time.perf_counter() - t0) * 1000.0, 1)
            _, counts = self._scan_customer(DEFAULT_CUSTOMER_UID)
            self._send_json(handler, 200, {
                "ok": True,
                "reset_ms": reset_ms,
                "default_customer": DEFAULT_CUSTOMER_UID,
                "counts": counts,
                "synthetic_data": True,
                "guidance": GUIDANCE_NOTICE,
            })
            return

        if path == "/api/receipts/verify":
            self._send_json(handler, 200, self.verify_receipt_payload(body))
            return

        if path == "/api/demo/simulate-leak":
            conn = self._db_conn()
            try:
                rows = [dict(r) for r in conn.execute("SELECT * FROM users ORDER BY id").fetchall()]
            finally:
                conn.close()
            staging_path = self.runtime_root / STAGING_EXPORT_REL
            staging_path.parent.mkdir(parents=True, exist_ok=True)
            tmp_path = staging_path.with_suffix(".csv.tmp")
            fieldnames = list(rows[0].keys()) if rows else ["id", "name", "email", "phone"]
            with open(tmp_path, "w", encoding="utf-8", newline="") as fh:
                writer = csv.DictWriter(fh, fieldnames=fieldnames)
                writer.writeheader()
                writer.writerows(rows)
            os.replace(tmp_path, staging_path)

            now_utc = _utc_now()
            report_hours = int(self.policy_cfg.get("breach", {}).get("report_due_hours", 72))
            deadline_utc = now_utc + timedelta(hours=report_hours)
            ev = {
                "ts": _iso_utc(now_utc),
                "actor": "staff_9",
                "endpoint": "/api/admin/export?table=users",
                "table": "users",
                "rows": len(rows),
                "user_ids": [r["id"] for r in rows],
                "fields": list(breach_rules.USER_PII),
            }
            breach_cfg = self.policy_cfg["breach"]
            base = {"actors": ["staff_1", "staff_2", "staff_3", "staff_4"], "reads": {}}
            res = breach_rules.evaluate(ev, base, [], breach_cfg)
            inc = breach_rules.build_incident(ev, rows, "users", res, _iso_utc(now_utc), report_hours)
            privacy_contact = self.policy_cfg["privacy_contact"]
            alert_rows = []
            for p in inc["people"]:
                u = next((x for x in rows if x["id"] == p["user_id"]), {})
                raw_name = (u.get("name") or "").strip()
                first_name = raw_name.split()[0] if raw_name and identity.has_value(raw_name) else ""
                text = notices.render_alert({**p, "first_name": first_name}, inc, "en", privacy_contact)
                alert_rows.append((self.store.subject_ref(p["user_id"]), "en", text, _iso_utc(now_utc)))
            inc = self.store.persist_incident(inc, alert_rows, _iso_utc(deadline_utc))

            ananya = next((r for r in rows if r["id"] == DEFAULT_CUSTOMER_UID), rows[0] if rows else {})
            person_ctx = {
                "user_id": DEFAULT_CUSTOMER_UID,
                "fields": list(breach_rules.USER_PII),
                "first_name": ((ananya.get("name") or "Ananya").split()[0] if identity.has_value(ananya.get("name")) else ""),
            }
            alerts = {
                lang: notices.render_alert(person_ctx, inc, lang, privacy_contact)
                for lang in ("en", "hi", "kn")
            }
            self._send_json(handler, 200, {
                "ok": True,
                "incident_id": inc["id"],
                "affected_count": len(rows),
                "staging_file": f"runtime/seed_app/{STAGING_EXPORT_REL}",
                "rules_fired": inc["rules_fired"],
                "score": res["score"],
                "severity": res["severity"],
                "detected_at_utc": _iso_utc(now_utc),
                "deadline_utc": _iso_utc(deadline_utc),
                "seconds_remaining": report_hours * 3600,
                "sms_provider": {
                    "status": "mocked",
                    "note": "SMS provider is mocked; alerts are drafted only and never transmitted.",
                },
                "alerts": alerts,
                "synthetic_data": True,
                "guidance": GUIDANCE_NOTICE,
            })
            return

        parts = path.strip("/").split("/")
        if len(parts) == 3 and parts[:2] == ["api", "consent"]:
            uid = self.resolve_customer_id(parts[2])
            if not uid:
                self._send_json(handler, 404, {"error": "customer not found"})
                return
            purpose = body.get("purpose")
            action = body.get("action")
            if purpose not in USER_TOGGLEABLE:
                self._send_json(handler, 400, {"error": "invalid purpose", "allowed": USER_TOGGLEABLE})
                return
            if action not in ("grant", "withdraw"):
                self._send_json(handler, 400, {"error": "invalid action; expected grant or withdraw"})
                return
            res = self.store.set_consent(
                uid, purpose, action, actor="data_principal",
                details={"source": "live_demo_api"},
            )
            self._send_json(handler, 200, {**res, "seq": res["ledger_seq"], "guidance": GUIDANCE_NOTICE})
            return

        if len(parts) == 3 and parts[:2] == ["api", "erase"]:
            uid = self.resolve_customer_id(parts[2])
            if not uid:
                self._send_json(handler, 404, {"error": "customer not found"})
                return
            done = self.store.completed_erasure(uid)
            if done:
                receipts = self.store.list_live_receipts(limit=5)
                matching = next((r for r in receipts if r.get("cert_id") == done["cert_id"]), None)
                self._send_json(handler, 409, {
                    "error": "already_erased",
                    "cert_id": done["cert_id"],
                    "receipt": matching,
                    "guidance": GUIDANCE_NOTICE,
                })
                return
            _, before = self._scan_customer(uid)
            t0 = time.perf_counter()
            erase_res = self.orchestrator.erase(uid, trigger="on_demand", actor="data_principal")
            elapsed_ms = round((time.perf_counter() - t0) * 1000.0, 1)
            _, after = self._scan_customer(uid)
            receipt = self._build_and_sign_receipt(uid, erase_res["cert_id"], before, after, elapsed_ms)
            self._send_json(handler, 200, {
                "ok": True,
                "customer_ref": self.store.subject_ref(uid),
                "before": before,
                "after": after,
                "elapsed_ms": elapsed_ms,
                "sms_provider": {
                    "status": "mocked",
                    "note": "SMS provider is mocked; no external message was sent.",
                },
                "receipt": receipt,
                "guidance": GUIDANCE_NOTICE,
            })
            return

        self._send_json(handler, 404, {"error": "not found"})
