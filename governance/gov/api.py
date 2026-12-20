"""Governance HTTP router (/gov/* and static /gov/ dashboard). Owner: P1."""
import hmac
import json
import secrets
import sqlite3
import threading
import time
from datetime import date
from pathlib import Path
from typing import Any, Dict, Optional
from urllib.parse import parse_qs, urlparse

from . import certificate, dpdp, hold as hold_mod, identity, lineage, notices, policy as policy_mod, vendor
from .contracts import GUIDANCE_NOTICE, USER_TOGGLEABLE
from .live_demo import cors_headers_for
from .orchestrator import Orchestrator, safe_identifier_set
from .scheduler import Scheduler
from .store import Store


MAX_BODY_BYTES = 64 * 1024
# Demo-grade stand-ins, see docs/LIMITATIONS.md. Any caller can send these constants.
DEMO_PIN = "demo_pin"
DEMO_GUARDIAN_PIN = "demo_guardian_pin"
API_TRIGGERS = ("on_demand",)


def _int_param(qs: Dict[str, list], name: str) -> Optional[int]:
    """Parse an optional positive integer query parameter; ValueError means HTTP 400."""
    raw = qs.get(name, [None])[0]
    if raw is None:
        return None
    try:
        val = int(raw)
    except ValueError:
        raise ValueError(f"{name} must be a whole number")
    if val < 1 or val > 10000:
        raise ValueError(f"{name} must be between 1 and 10000")
    return val


class ApiRouter:
    """Routes /gov/ static assets, /fixtures/* (for comparison mode), and /gov/api/* endpoints."""

    def __init__(
        self,
        store: Store,
        orchestrator: Orchestrator,
        scheduler: Scheduler,
        datamap: Dict[str, Any],
        policy_cfg: Dict[str, Any],
        runtime_root: Path,
        dashboard_dir: Path,
        fixtures_dir: Path,
    ):
        self.store = store
        self.orchestrator = orchestrator
        self.scheduler = scheduler
        self.datamap = datamap
        policy_mod.validate_policy(policy_cfg)
        self.policy_cfg = policy_cfg
        self.runtime_root = Path(runtime_root)
        self.dashboard_dir = Path(dashboard_dir)
        self.fixtures_dir = Path(fixtures_dir)
        self._otps: Dict[str, list] = {}   # user_id -> [code, expires_epoch, wrong_tries]
        self._otp_lock = threading.Lock()
        self.fields_by_purpose: Dict[str, list] = {}
        for f in datamap["fields"]:
            for p in f["purposes"]:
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
        body = json.dumps(obj, indent=1, ensure_ascii=False).encode("utf-8")
        self._send_bytes(handler, code, body, "application/json; charset=utf-8")

    def _read_json(self, handler) -> Dict[str, Any]:
        try:
            length = int(handler.headers.get("Content-Length") or "0")
        except ValueError:
            raise ValueError("invalid Content-Length")
        if length < 0 or length > MAX_BODY_BYTES:
            # Drain a bounded amount so the client reads our 400 instead of a reset.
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

    def _load_user(self, user_id: str) -> Optional[Dict[str, Any]]:
        conn = sqlite3.connect(self.runtime_root / "shop.db", timeout=10.0)
        conn.row_factory = sqlite3.Row
        try:
            row = conn.execute("SELECT * FROM users WHERE id=?", (user_id,)).fetchone()
            return dict(row) if row else None
        finally:
            conn.close()

    def _vendor_row(self, uid: str) -> Dict[str, Any]:
        return {"layer": vendor.PLACE_LAYER, "location": vendor.PLACE_ID,
                "found": vendor.count_for(self.runtime_root, uid), "action": "vendor_delete"}

    def _otp_issue(self, uid: str) -> str:
        code = "%06d" % secrets.randbelow(10 ** 6)
        with self._otp_lock:
            self._otps[uid] = [code, time.time() + 300, 0]
        return code

    def _otp_ok(self, uid: str, code: Any) -> bool:
        """Single-use, 5 minutes, 5 wrong tries. Demo stand-in for a code sent to the person's phone."""
        if not isinstance(code, str):
            return False
        with self._otp_lock:
            item = self._otps.get(uid)
            if not item or time.time() > item[1]:
                self._otps.pop(uid, None)
                return False
            if hmac.compare_digest(item[0], code.strip()):
                self._otps.pop(uid, None)
                return True
            item[2] += 1
            if item[2] >= 5:
                self._otps.pop(uid, None)
            return False

    def _legal_hold(self, uid: str) -> Dict[str, Any]:
        lh = self.policy_cfg.get("legal_hold") or {}
        years = int(lh.get("orders_years", 8))
        gst_months = int(lh.get("gst_retention_months", 72))
        conn = sqlite3.connect(self.runtime_root / "shop.db", timeout=10.0)
        conn.row_factory = sqlite3.Row
        try:
            rows = conn.execute("SELECT id, item, amount, status, created_at FROM orders WHERE user_id=? ORDER BY created_at, id", (uid,)).fetchall()
        finally:
            conn.close()
        orders = []
        for r in rows:
            until = gst = rule83 = None
            try:
                rule83 = policy_mod.rule_8_3_until(r["created_at"], self.policy_cfg)
                p = policy_mod.legal_hold_until(r["created_at"], self.policy_cfg)
                until, gst = p["keep_until"], p["gst_until"]
            except ValueError:
                pass
            orders.append({"id": r["id"], "item": r["item"], "amount": r["amount"], "status": r["status"],
                           "created_at": r["created_at"], "keep_until": until, "gst_minimum_until": gst,
                           "rule_8_3_personal_data_until": rule83})
        log_days = int((self.policy_cfg.get("logs") or {}).get("min_retention_days", 365))
        return {"user_id": uid, "years": years, "gst_months": gst_months, "count": len(orders),
                "total": sum(o["amount"] or 0 for o in orders), "orders": orders,
                "basis": ("Kept for accounting and tax. Under the GST law (CGST Act section 36) books and records are kept until %d months "
                          "after the due date of the annual return for that financial year. This shop keeps each order for the longer of "
                          "that and %d years from the order date. The %d-year floor is a business choice, and income-tax and company-law "
                          "periods were not checked. Not legal advice." % (gst_months, years, years)),
                "logs": {"min_days": log_days,
                         "text": ("Access records hold only IDs, never a name or phone. They are kept at least %d days from the event. "
                                  "From 13 May 2027, Rule 8(3) of the DPDP Rules asks for personal data, traffic data and logs of each processing to "
                                  "be kept for at least a year (for State access purposes), then erased unless another law needs longer. Its own "
                                  "example keeps order details and personal data for a year even if the person deletes the account. Today an erasure "
                                  "request blanks personal fields at once; see the readiness tab for the decision this needs." % log_days),
                         "rule_8_3_from": "2027-05-13"},
                "guidance": GUIDANCE_NOTICE}

    def _minors_summary(self) -> Dict[str, Any]:
        """Count and status-check users under 18 without exposing personal values."""
        sim_now = self.store.sim_now()
        conn = sqlite3.connect(self.runtime_root / "shop.db", timeout=10.0)
        conn.row_factory = sqlite3.Row
        try:
            users = conn.execute("SELECT id, email, phone, dob FROM users WHERE dob IS NOT NULL ORDER BY id ASC").fetchall()
            mkt = conn.execute("SELECT email, phone FROM marketing_list").fetchall()
        finally:
            conn.close()

        mkt_emails = {identity.normalise_email(r["email"]) for r in mkt if r["email"]}
        mkt_phones = {identity.normalise_phone(r["phone"]) for r in mkt if r["phone"]}
        minors = []
        for u in users:
            age = policy_mod.age_on(u["dob"], sim_now.date())
            if age is None or age >= policy_mod.ADULT_AGE:
                continue
            in_mkt = (
                identity.normalise_email(u["email"]) in mkt_emails
                or identity.normalise_phone(u["phone"]) in mkt_phones
            )
            state, gv, _ = self.store.get_consent(u["id"], "marketing_sms")
            dec = policy_mod.decide({"dob": u["dob"], "guardian_verified": gv}, "marketing_sms", state, sim_now)
            minors.append({
                "user_id": u["id"],
                "in_marketing_list": in_mkt,
                "consent_state": state,
                "guardian_verified": gv,
                "marketing_allowed": dec["allow"],
                "block_reason": None if dec["allow"] else dec["reason"],
            })
        return {
            "total_minors": len(minors),
            "in_marketing_list": sum(1 for m in minors if m["in_marketing_list"]),
            "unverified_in_marketing_list": sum(1 for m in minors if m["in_marketing_list"] and not m["guardian_verified"]),
            "minors": minors,
            "guidance": GUIDANCE_NOTICE,
        }

    def _at_rest_export_scan(self) -> Dict[str, Any]:
        """Count rows still holding shipping PII in the static orders export JSON."""
        rel = "data/exports/orders_export_2026-11.json"
        path = self.runtime_root / rel
        if not path.is_file():
            return {"location": rel, "exists": False, "guidance": GUIDANCE_NOTICE}
        rows = json.loads(path.read_text(encoding="utf-8"))
        with_pii = sum(
            1 for r in rows
            if identity.has_value(r.get("ship_address")) or identity.has_value(r.get("ship_phone"))
        )
        return {
            "location": rel,
            "exists": True,
            "total_rows": len(rows),
            "rows_with_pii": with_pii,
            "rows_without_pii": len(rows) - with_pii,
            "pii_fields": ["ship_address", "ship_phone"],
            "guidance": GUIDANCE_NOTICE,
        }

    def _serve_file(self, handler, base_dir: Path, rel_name: str, content_type: str) -> None:
        base_resolved = base_dir.resolve()
        target = (base_resolved / rel_name).resolve()
        if not target.is_relative_to(base_resolved) or not target.is_file():
            self._send_json(handler, 404, {"error": "not found"})
            return
        self._send_bytes(handler, 200, target.read_bytes(), content_type)

    def handle_get(self, handler) -> None:
        parsed = urlparse(handler.path)
        path = parsed.path
        qs = parse_qs(parsed.query)

        if path == "/gov":
            handler.send_response(302)
            handler.send_header("Location", "/gov/")
            handler.end_headers()
            return
        if path in ("/gov/", "/gov/index.html"):
            self._serve_file(handler, self.dashboard_dir, "index.html", "text/html; charset=utf-8")
            return
        if path == "/gov/app.js":
            self._serve_file(handler, self.dashboard_dir, "app.js", "application/javascript; charset=utf-8")
            return
        if path.startswith("/gov/assets/"):
            name = path[len("/gov/assets/"):]
            ctype = {".js": "application/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
                     ".svg": "image/svg+xml", ".woff2": "font/woff2"}.get(Path(name).suffix)
            if not ctype or "/" in name or "\\" in name:
                self._send_json(handler, 404, {"error": "not found"})
                return
            self._serve_file(handler, self.dashboard_dir / "assets", name, ctype)
            return
        if path.startswith("/fixtures/") or path.startswith("/gov/fixtures/"):
            name = path.split("/fixtures/", 1)[1]
            if not name.endswith(".json") or "/" in name:
                self._send_json(handler, 404, {"error": "not found"})
                return
            self._serve_file(handler, self.fixtures_dir, name, "application/json; charset=utf-8")
            return

        parts = path.strip("/").split("/")
        if parts[:2] != ["gov", "api"]:
            self._send_json(handler, 404, {"error": "not found"})
            return

        sub = parts[2:]
        if sub == ["health"]:
            self._send_json(handler, 200, {"ok": True, "guidance": GUIDANCE_NOTICE})
            return

        if sub == ["datamap"]:
            self._send_json(handler, 200, {"fields": self.datamap["fields"]})
            return

        if len(sub) == 2 and sub[0] == "consent":
            uid = sub[1]
            user = self._load_user(uid)
            if not user:
                self._send_json(handler, 404, {"error": "user not found"})
                return
            consents = self.store.get_user_consents(uid)
            age = policy_mod.age_on(user.get("dob"), self.store.sim_now().date())
            is_minor = age is not None and age < policy_mod.ADULT_AGE
            guardian_verified = any(v["guardian_verified"] for v in consents.values())
            purposes = []
            for p in USER_TOGGLEABLE:
                rec = consents.get(p, {})
                purposes.append({
                    "purpose": p,
                    "fields": self.fields_by_purpose.get(p, []),
                    "state": rec.get("state", "not_recorded"),
                    "updated_at": rec.get("updated_at"),
                    "enforced_action": "POST /api/marketing/send" if p == "marketing_sms" else None,
                })
            self._send_json(handler, 200, {
                "user_id": uid,
                "is_minor": is_minor,
                "guardian_verified": guardian_verified,
                "purposes": purposes,
                "guidance": GUIDANCE_NOTICE,
            })
            return

        if sub == ["ledger", "verify"]:
            self._send_json(handler, 200, self.store.verify_ledger())
            return

        if sub == ["ledger"]:
            subject = qs.get("subject", [None])[0]
            try:
                limit = _int_param(qs, "limit")
            except ValueError as exc:
                self._send_json(handler, 400, {"error": str(exc)})
                return
            self._send_json(handler, 200, {
                "events": self.store.get_ledger(subject_uid=subject, limit=limit),
                "guidance": GUIDANCE_NOTICE,
            })
            return

        if len(sub) == 2 and sub[0] == "lineage":
            uid = sub[1]
            user = self._load_user(uid)
            if not user:
                self._send_json(handler, 404, {"error": "user not found"})
                return
            ids = safe_identifier_set(user)
            scan = lineage.scan(self.runtime_root, ids, self.datamap)
            self._send_json(handler, 200, {
                "subject_ref": self.store.subject_ref(uid),
                "findings": scan["findings"],
                "summary": lineage.summarise(scan["findings"], self.datamap) + [self._vendor_row(uid)],
                "possible_matches": scan["possible_matches"],
                "possible_total": scan["possible_total"],
                "searched_locations": scan["searched_locations"],
                "guidance": GUIDANCE_NOTICE,
            })
            return

        if sub == ["erasure"]:
            reqs = self.store.list_erasure_requests()
            for r in reqs:
                v = self.store.vendor_get(r["subject_ref"])
                r["vendor_status"] = v["status"] if v else None
            self._send_json(handler, 200, {"requests": reqs})
            return

        if len(sub) == 3 and sub[0] == "erasure" and sub[2] == "summary":
            lang = qs.get("lang", ["en"])[0]
            if lang not in notices.LANGS:
                self._send_json(handler, 400, {"error": "unsupported language", "allowed": list(notices.LANGS)})
                return
            req = next((r for r in self.store.list_erasure_requests() if r["request_id"] == sub[1]), None)
            cert = self.store.get_certificate(req["cert_id"]) if req and req.get("cert_id") else None
            if not req or not cert:
                self._send_json(handler, 404, {"error": "no completed erasure with that id"})
                return
            v = self.store.vendor_get(req["subject_ref"])
            years = int((self.policy_cfg.get("legal_hold") or {}).get("orders_years", 8))
            text = notices.render_erasure_summary(cert["body"], lang, (v or {}).get("status") or "none", years,
                                                  self.policy_cfg.get("privacy_contact", ""))
            self._send_json(handler, 200, {"request_id": req["request_id"], "lang": lang, "text": text,
                                           "vendor_status": (v or {}).get("status") or "none", "guidance": GUIDANCE_NOTICE})
            return

        if len(sub) == 2 and sub[0] == "legal-hold":
            if not self._load_user(sub[1]):
                self._send_json(handler, 404, {"error": "user not found"})
                return
            self._send_json(handler, 200, self._legal_hold(sub[1]))
            return

        if len(sub) == 2 and sub[0] == "hold":
            ref = self.store.subject_ref(sub[1])
            rows = []
            for r in self.store.hold_list(subject_ref=ref):
                rows.append({"hold_id": r["hold_id"], "request_id": r["request_id"], "sealed_at": r["sealed_at"], "status": r["status"],
                             "items_total": r["items_total"], "items_remaining": r["items_remaining"],
                             "categories": json.loads(r["categories_json"]), "locations": json.loads(r["locations_json"]),
                             "next_delete_after": r["next_delete_after"], "last_delete_after": r["last_delete_after"], "purged_at": r["purged_at"],
                             "integrity_ok": hold_mod.verify(self.store, self.orchestrator.hold_dir, r) if r["status"] == "held" else None})
            self._send_json(handler, 200, {"user_id": sub[1], "rule_8_3": self.orchestrator.rule_8_3_state(), "holds": rows,
                                           "note": "Sealed values are never shown by any service. Retrieval for an authorised request is a manual legal step.",
                                           "guidance": GUIDANCE_NOTICE})
            return

        if sub == ["dpdp-readiness"]:
            raw = qs.get("as_of", [None])[0]
            try:
                as_of = date.fromisoformat(raw) if raw else date.today()
            except ValueError:
                self._send_json(handler, 400, {"error": "as_of must be YYYY-MM-DD"})
                return
            self._send_json(handler, 200, dpdp.readiness(self.policy_cfg, as_of))
            return

        if sub == ["notice"]:
            self._send_json(handler, 200, notices.consent_notice(self.policy_cfg))
            return

        if len(sub) == 2 and sub[0] == "vendor":
            if not self._load_user(sub[1]):
                self._send_json(handler, 404, {"error": "user not found"})
                return
            self._send_json(handler, 200, {**self.orchestrator.vendor_status(sub[1]), "guidance": GUIDANCE_NOTICE})
            return

        if len(sub) == 3 and sub[0] == "certificates" and sub[2] == "verify":
            cert_id = sub[1]
            cert = self.store.get_certificate(cert_id)
            if not cert:
                self._send_json(handler, 404, {"error": "certificate not found"})
                return
            valid = certificate.verify(cert["body"], cert["signature_b64"], self.store.public_key)
            ledger_check = self.store.verify_ledger()
            head_hash = cert["body"].get("ledger_head_hash", "")
            self._send_json(handler, 200, {
                "cert_id": cert_id,
                "valid": valid,
                "fingerprint": self.store.key_fingerprint,
                "ledger_head_hash": head_hash,
                "ledger_anchored": self.store.hash_in_ledger(head_hash),
                "ledger_ok": bool(ledger_check.get("ok")),
                "guidance": GUIDANCE_NOTICE,
            })
            return

        if len(sub) == 2 and sub[0] == "certificates":
            raw_id = sub[1]
            want_html = raw_id.endswith(".html")
            cert_id = raw_id[:-5] if want_html else raw_id
            cert = self.store.get_certificate(cert_id)
            if not cert:
                self._send_json(handler, 404, {"error": "certificate not found"})
                return
            if want_html:
                html = certificate.to_html(cert["body"], cert["signature_b64"], self.store.public_key)
                self._send_bytes(handler, 200, html.encode("utf-8"), "text/html; charset=utf-8")
            else:
                self._send_json(handler, 200, cert)
            return

        if sub == ["minors"]:
            self._send_json(handler, 200, self._minors_summary())
            return

        if sub == ["at-rest-scan"]:
            self._send_json(handler, 200, self._at_rest_export_scan())
            return

        if sub == ["pubkey"]:
            self._send_json(handler, 200, {
                "algorithm": "Ed25519",
                "public_key_b64": self.store.public_key_b64,
                "fingerprint": self.store.key_fingerprint,
            })
            return

        if sub == ["incidents"]:
            self._send_json(handler, 200, {"incidents": self.store.list_incidents(), "guidance": GUIDANCE_NOTICE})
            return

        if len(sub) == 2 and sub[0] == "incidents":
            inc = self.store.get_incident(sub[1])
            if not inc:
                self._send_json(handler, 404, {"error": "incident not found"})
                return
            self._send_json(handler, 200, {**inc, "guidance": GUIDANCE_NOTICE})
            return

        if len(sub) == 3 and sub[0] == "incidents" and sub[2] == "alerts":
            inc = self.store.get_incident(sub[1])
            if not inc:
                self._send_json(handler, 404, {"error": "incident not found"})
                return
            lang = qs.get("lang", ["en"])[0]
            if lang not in notices.LANGS:
                self._send_json(handler, 400, {"error": "unsupported language", "allowed": list(notices.LANGS)})
                return
            uid = qs.get("user", [None])[0]
            if not uid:
                self._send_json(handler, 200, {
                    "incident_id": inc["id"],
                    "lang": lang,
                    "people_count": inc["people_count"],
                    "note": "Specify ?user=<user_id> to render an individual draft alert.",
                    "guidance": GUIDANCE_NOTICE,
                })
                return
            person = next((p for p in inc["people"] if p["user_id"] == uid), None)
            if not person:
                self._send_json(handler, 404, {"error": "user not in incident"})
                return
            user = self._load_user(uid) or {}
            raw_name = (user.get("name") or "").strip()
            first_name = raw_name.split()[0] if raw_name and identity.has_value(raw_name) else ""
            person_ctx = {**person, "first_name": first_name}
            by_lang = {
                code: notices.render_alert(person_ctx, inc, code, self.policy_cfg["privacy_contact"])
                for code in notices.LANGS
            }
            self._send_json(handler, 200, {
                "incident_id": inc["id"],
                "user_id": uid,
                "lang": lang,
                **by_lang,
                "text": by_lang[lang],
            })
            return

        if len(sub) == 3 and sub[0] == "incidents" and sub[2] in ("regulator-draft", "regulator-draft.md"):
            inc = self.store.get_incident(sub[1])
            if not inc:
                self._send_json(handler, 404, {"error": "incident not found"})
                return
            draft = notices.render_regulator_draft(inc, self.policy_cfg["privacy_contact"])
            if sub[2].endswith(".md"):
                self._send_bytes(handler, 200, draft["markdown"].encode("utf-8"), "text/markdown; charset=utf-8")
            else:
                self._send_json(handler, 200, draft)
            return

        if sub == ["outbox"]:
            kind = qs.get("kind", [None])[0]
            try:
                limit = _int_param(qs, "limit")
            except ValueError as exc:
                self._send_json(handler, 400, {"error": str(exc)})
                return
            self._send_json(handler, 200, self.store.list_outbox(kind=kind, limit=limit))
            return

        if sub == ["clock"]:
            self._send_json(handler, 200, self.scheduler.get_clock())
            return

        if sub == ["retention", "queue"]:
            self._send_json(handler, 200, self.scheduler.queue())
            return

        self._send_json(handler, 404, {"error": "not found"})

    def handle_post(self, handler) -> None:
        parsed = urlparse(handler.path)
        parts = parsed.path.strip("/").split("/")
        if parts[:2] != ["gov", "api"]:
            self._send_json(handler, 404, {"error": "not found"})
            return

        try:
            body = self._read_json(handler)
        except Exception as exc:
            self._send_json(handler, 400, {"error": f"invalid JSON: {exc}"})
            return

        sub = parts[2:]

        if len(sub) == 2 and sub[0] == "consent":
            uid = sub[1]
            if body.get("verified_by") != DEMO_PIN:
                self._send_json(handler, 403, {"error": "verification_required", "guidance": GUIDANCE_NOTICE})
                return
            user = self._load_user(uid)
            if not user:
                self._send_json(handler, 404, {"error": "user not found"})
                return
            purpose = body.get("purpose")
            action = body.get("action")
            if purpose not in USER_TOGGLEABLE:
                self._send_json(handler, 400, {
                    "error": "purpose_not_toggleable",
                    "allowed": USER_TOGGLEABLE,
                    "guidance": GUIDANCE_NOTICE,
                })
                return
            if action not in ("grant", "withdraw"):
                self._send_json(handler, 400, {"error": "invalid action; expected grant or withdraw"})
                return
            # The person using the page must not be able to name another actor or vouch
            # for their own guardian: the actor is fixed, and the guardian flag only
            # changes when the separate guardian PIN is supplied.
            actor = "data_principal"
            gv = True if body.get("guardian_pin") == DEMO_GUARDIAN_PIN else None
            res = self.store.set_consent(
                uid, purpose, action, actor,
                guardian_verified=gv,
                details={"verified_by": "demo_pin", "guardian_checked": gv is True},
            )
            self._send_json(handler, 200, res)
            return

        if sub == ["otp", "request"]:
            uid = body.get("user_id")
            if not isinstance(uid, str) or not self._load_user(uid):
                self._send_json(handler, 404, {"error": "user not found"})
                return
            code = self._otp_issue(uid)
            self._send_json(handler, 200, {
                "sent": True, "channel": "demo", "expires_in_seconds": 300, "demo_code": code,
                "note": "Demo mode: no SMS is sent, so the code is shown here. In real use it goes to the person's phone.",
                "guidance": GUIDANCE_NOTICE})
            return

        if len(sub) == 3 and sub[0] == "erasure" and sub[2] == "vendor-retry":
            uid = sub[1]
            if body.get("verified_by") != DEMO_PIN:
                self._send_json(handler, 403, {"error": "verification_required", "guidance": GUIDANCE_NOTICE})
                return
            if not self._load_user(uid):
                self._send_json(handler, 404, {"error": "user not found"})
                return
            self._send_json(handler, 200, {**self.orchestrator.vendor_delete(uid), "guidance": GUIDANCE_NOTICE})
            return

        if sub == ["demo", "rule-8-3"]:
            if body.get("verified_by") != DEMO_PIN:
                self._send_json(handler, 403, {"error": "verification_required", "guidance": GUIDANCE_NOTICE})
                return
            mode = body.get("mode", "auto")
            if mode not in ("on", "off", "auto"):
                self._send_json(handler, 400, {"error": "mode must be on, off or auto"})
                return
            self.orchestrator.rule83_override = None if mode == "auto" else mode
            self._send_json(handler, 200, {**self.orchestrator.rule_8_3_state(), "guidance": GUIDANCE_NOTICE})
            return

        if sub == ["hold", "purge"]:
            if body.get("verified_by") != DEMO_PIN:
                self._send_json(handler, 403, {"error": "verification_required", "guidance": GUIDANCE_NOTICE})
                return
            self._send_json(handler, 200, {**self.orchestrator.purge_holds(actor="data_principal"), "guidance": GUIDANCE_NOTICE})
            return

        if sub == ["demo", "vendor-fault"]:
            if body.get("verified_by") != DEMO_PIN:
                self._send_json(handler, 403, {"error": "verification_required", "guidance": GUIDANCE_NOTICE})
                return
            try:
                n = int(body.get("fail_next", 0))
            except (TypeError, ValueError):
                self._send_json(handler, 400, {"error": "fail_next must be a whole number"})
                return
            self.orchestrator.vendor_fault.set(n)
            self._send_json(handler, 200, {"fail_next": self.orchestrator.vendor_fault.fail_next, "mock": True, "guidance": GUIDANCE_NOTICE})
            return

        if len(sub) == 2 and sub[0] == "erasure":
            uid = sub[1]
            if body.get("verified_by") != DEMO_PIN and not self._otp_ok(uid, body.get("otp")):
                self._send_json(handler, 403, {"error": "verification_required", "guidance": GUIDANCE_NOTICE})
                return
            user = self._load_user(uid)
            if not user:
                self._send_json(handler, 404, {"error": "user not found"})
                return
            if body.get("dry_run"):
                dry = self.orchestrator.dry_run(uid)
                dry["summary"] = dry["summary"] + [self._vendor_row(uid)]
                self._send_json(handler, 200, dry)
                return
            trigger = body.get("trigger") or "on_demand"
            if trigger not in API_TRIGGERS:
                self._send_json(handler, 400, {"error": "invalid trigger", "allowed": list(API_TRIGGERS)})
                return
            done = self.store.completed_erasure(uid)
            if done:
                self._send_json(handler, 409, {
                    "error": "already_erased",
                    "cert_id": done["cert_id"],
                    "completed_at": done["erased_at"],
                    "guidance": GUIDANCE_NOTICE,
                })
                return
            try:
                res = self.orchestrator.erase(uid, trigger=trigger, actor="data_principal")
            except Exception as exc:  # the orchestrator has already rolled back and logged
                self._send_json(handler, 500, {
                    "error": "erasure_failed",
                    "detail": str(exc)[:200],
                    "rolled_back": True,
                    "guidance": GUIDANCE_NOTICE,
                })
                return
            self._send_json(handler, 200, res)
            return

        if sub == ["clock"]:
            if body.get("verified_by") != DEMO_PIN:
                self._send_json(handler, 403, {"error": "verification_required", "guidance": GUIDANCE_NOTICE})
                return
            try:
                self._send_json(handler, 200, self.scheduler.update_clock(body))
            except ValueError as exc:
                self._send_json(handler, 400, {"error": str(exc)})
            return

        if sub == ["retention", "run"]:
            if body.get("verified_by") != DEMO_PIN:
                self._send_json(handler, 403, {"error": "verification_required", "guidance": GUIDANCE_NOTICE})
                return
            uid = body.get("user_id")
            if not uid and body.get("all") is not True:
                due = self.scheduler.queue()
                self._send_json(handler, 400, {
                    "error": "scope_required",
                    "detail": "Send user_id for one person, or all=true to run for everyone who is due.",
                    "due_notices": len(due["due_notices"]),
                    "due_erasures": len(due["due_erasures"]),
                    "guidance": GUIDANCE_NOTICE,
                })
                return
            try:
                self._send_json(handler, 200, self.scheduler.run(user_id=uid))
            except Exception as exc:
                self._send_json(handler, 500, {"error": "retention_run_failed", "detail": str(exc)[:200]})
            return

        self._send_json(handler, 404, {"error": "not found"})
