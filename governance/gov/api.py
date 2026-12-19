"""Governance HTTP router (/gov/* and static /gov/ dashboard). Owner: P1."""
import json
import sqlite3
from pathlib import Path
from typing import Any, Dict, Optional
from urllib.parse import parse_qs, urlparse

from . import certificate, identity, lineage, notices, policy as policy_mod
from .contracts import GUIDANCE_NOTICE, USER_TOGGLEABLE
from .orchestrator import Orchestrator, safe_identifier_set
from .scheduler import Scheduler
from .store import Store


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
        self.policy_cfg = policy_cfg
        self.runtime_root = Path(runtime_root)
        self.dashboard_dir = Path(dashboard_dir)
        self.fixtures_dir = Path(fixtures_dir)
        self.fields_by_purpose: Dict[str, list] = {}
        for f in datamap["fields"]:
            for p in f["purposes"]:
                self.fields_by_purpose.setdefault(p, []).append(f["location"])

    def _send_bytes(self, handler, code: int, body: bytes, content_type: str) -> None:
        handler.send_response(code)
        handler.send_header("Content-Type", content_type)
        handler.send_header("Content-Length", str(len(body)))
        handler.end_headers()
        handler.wfile.write(body)

    def _send_json(self, handler, code: int, obj: Any) -> None:
        body = json.dumps(obj, indent=1, ensure_ascii=False).encode("utf-8")
        self._send_bytes(handler, code, body, "application/json; charset=utf-8")

    def _read_json(self, handler) -> Dict[str, Any]:
        length = int(handler.headers.get("Content-Length") or "0")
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

    def _serve_file(self, handler, base_dir: Path, rel_name: str, content_type: str) -> None:
        base_resolved = base_dir.resolve()
        target = (base_resolved / rel_name).resolve()
        if not str(target).startswith(str(base_resolved) + "/") or not target.is_file():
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
            })
            return

        if sub == ["ledger", "verify"]:
            self._send_json(handler, 200, self.store.verify_ledger())
            return

        if sub == ["ledger"]:
            subject = qs.get("subject", [None])[0]
            limit_raw = qs.get("limit", [None])[0]
            limit = int(limit_raw) if limit_raw is not None else None
            self._send_json(handler, 200, {"events": self.store.get_ledger(subject_uid=subject, limit=limit)})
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
                "summary": lineage.summarise(scan["findings"], self.datamap),
                "possible_matches": scan["possible_matches"],
                "possible_total": scan["possible_total"],
                "searched_locations": scan["searched_locations"],
            })
            return

        if sub == ["erasure"]:
            self._send_json(handler, 200, {"requests": self.store.list_erasure_requests()})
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

        if sub == ["pubkey"]:
            self._send_json(handler, 200, {
                "algorithm": "Ed25519",
                "public_key_b64": self.store.public_key_b64,
                "fingerprint": self.store.key_fingerprint,
            })
            return

        if sub == ["incidents"]:
            self._send_json(handler, 200, {"incidents": self.store.list_incidents()})
            return

        if len(sub) == 2 and sub[0] == "incidents":
            inc = self.store.get_incident(sub[1])
            if not inc:
                self._send_json(handler, 404, {"error": "incident not found"})
                return
            self._send_json(handler, 200, inc)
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
                })
                return
            person = next((p for p in inc["people"] if p["user_id"] == uid), None)
            if not person:
                self._send_json(handler, 404, {"error": "user not in incident"})
                return
            user = self._load_user(uid) or {}
            raw_name = (user.get("name") or "").strip()
            first_name = raw_name.split()[0] if raw_name and identity.has_value(raw_name) else ""
            text = notices.render_alert({**person, "first_name": first_name}, inc, lang, self.policy_cfg["privacy_contact"])
            self._send_json(handler, 200, {
                "incident_id": inc["id"],
                "user_id": uid,
                "lang": lang,
                lang: text,
                "text": text,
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
            limit_raw = qs.get("limit", [None])[0]
            limit = int(limit_raw) if limit_raw is not None else None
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
        header_actor = (handler.headers.get("X-Actor") or "").strip()

        if len(sub) == 2 and sub[0] == "consent":
            uid = sub[1]
            if body.get("verified_by") != "demo_pin":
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
            actor = body.get("actor") or header_actor or "data_principal"
            gv = body.get("guardian_verified")
            res = self.store.set_consent(
                uid, purpose, action, actor,
                guardian_verified=bool(gv) if gv is not None else None,
                details={"verified_by": "demo_pin"},
            )
            self._send_json(handler, 200, res)
            return

        if len(sub) == 2 and sub[0] == "erasure":
            uid = sub[1]
            if body.get("verified_by") != "demo_pin":
                self._send_json(handler, 403, {"error": "verification_required", "guidance": GUIDANCE_NOTICE})
                return
            user = self._load_user(uid)
            if not user:
                self._send_json(handler, 404, {"error": "user not found"})
                return
            if body.get("dry_run"):
                self._send_json(handler, 200, self.orchestrator.dry_run(uid))
                return
            trigger = body.get("trigger") or "on_demand"
            actor = body.get("actor") or header_actor or "data_principal"
            res = self.orchestrator.erase(uid, trigger=trigger, actor=actor)
            self._send_json(handler, 200, res)
            return

        if sub == ["clock"]:
            try:
                self._send_json(handler, 200, self.scheduler.update_clock(body))
            except ValueError as exc:
                self._send_json(handler, 400, {"error": str(exc)})
            return

        if sub == ["retention", "run"]:
            uid = body.get("user_id")
            self._send_json(handler, 200, self.scheduler.run(user_id=uid))
            return

        self._send_json(handler, 404, {"error": "not found"})
