"""Runtime server hooks: GovernedH(app.H), q/log wrappers, thread-local context. Owner: P1."""
import hashlib
import json
import os
import re
import threading
from datetime import timedelta
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

from . import breach_rules, identity, notices, policy as policy_mod
from .api import ApiRouter
from .contracts import GUIDANCE_NOTICE
from . import vendor as vendor_mod
from .live_demo import LiveDemoRouter, cors_headers_for
from .store import Store

EXPECTED_APP_SHA256 = "4d2e138f3db7a4ce809eb064cdaac0192f4f7a3db9578056157f48f5e7430a18"
_TABLE_RE = re.compile(r"\bFROM\s+(users|orders|tickets)\b", re.IGNORECASE)
_LOG_USER_RE = re.compile(r"\buser=(user_\d+)\b")


class _BlockedExportError(Exception):
    def __init__(self, incident: Dict[str, Any]):
        super().__init__("export blocked by governance policy")
        self.incident = incident


def file_sha256(path: Path) -> str:
    h = hashlib.sha256()
    with open(path, "rb") as fh:
        for chunk in iter(lambda: fh.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def verify_seed_app_hash(app_py: Path) -> str:
    digest = file_sha256(app_py)
    if digest != EXPECTED_APP_SHA256:
        raise RuntimeError(
            f"seed app.py hash mismatch at {app_py}: got {digest}, expected {EXPECTED_APP_SHA256}"
        )
    return digest


def make_governed_handler(
    app_module,
    store: Store,
    router: ApiRouter,
    policy_cfg: Dict[str, Any],
    runtime_root: Path,
):
    """Wrap app.q and app.log and return GovernedH(app.H) bound to this runtime."""
    orig_q = app_module.q
    orig_log = app_module.log
    ctx = threading.local()

    with open(Path(runtime_root) / "logs" / "access.log", encoding="utf-8") as fh:
        breach_base = breach_rules.baseline(fh)

    breach_cfg = policy_cfg["breach"]
    privacy_contact = policy_cfg["privacy_contact"]

    def _first_names_for(table: str, rows: List[Dict[str, Any]]) -> Dict[str, str]:
        if table == "users":
            source = rows
        else:
            source = orig_q("SELECT id, name FROM users")
        out: Dict[str, str] = {}
        for r in source:
            raw = (r.get("name") or "").strip()
            out[r["id"]] = raw.split()[0] if raw and identity.has_value(raw) else ""
        return out

    def wrapped_q(sql: str, a=()):
        rows = orig_q(sql, a)
        req = getattr(ctx, "req", None)
        if not req or not req.get("is_read_endpoint"):
            return rows

        m = _TABLE_RE.search(sql)
        if not m:
            return rows

        table = m.group(1).lower()
        id_col = "id" if table == "users" else "user_id"
        user_ids = list(dict.fromkeys(r[id_col] for r in rows if r.get(id_col)))
        pii_cols = breach_rules.TABLE_PII.get(table, [])
        fields = sorted({f for r in rows for f in pii_cols if r.get(f) not in (None, "")})
        sim_ts = req["sim_ts"]

        ev = {
            "ts": sim_ts,
            "actor": req["actor"],
            "endpoint": req["endpoint"],
            "table": table,
            "rows": len(rows),
            "user_ids": user_ids,
            "fields": fields,
        }

        since_dt = breach_rules._parse(sim_ts) - timedelta(minutes=int(breach_cfg["velocity_minutes"]))
        window = store.recent_access_events(since_dt.isoformat(), sim_ts)
        store.record_access_event(ev)

        res = breach_rules.evaluate(ev, breach_base, window, breach_cfg)
        # No rows means nobody was exposed, so there is nothing to report. One incident
        # per actor and table per velocity window: repeats are already covered by it.
        already = (
            store.open_incident_since(ev["actor"], table, since_dt.isoformat())
            if res["is_incident"] and user_ids else None
        )
        if res["is_incident"] and user_ids and not already:
            inc = breach_rules.build_incident(
                ev, rows, table, res, sim_ts, int(breach_cfg["report_due_hours"])
            )
            names = _first_names_for(table, rows)
            alert_rows: List[Tuple[str, str, str, str]] = []
            for p in inc["people"]:
                uid = p["user_id"]
                body = notices.render_alert(
                    {**p, "first_name": names.get(uid, "")}, inc, "en", privacy_contact
                )
                alert_rows.append((store.subject_ref(uid), "en", body, sim_ts))
            inc = store.persist_incident(inc, alert_rows, inc["board_report_due"])
            already = inc["id"]
        if (
            already
            and os.environ.get("ENFORCE_EXPORT_BLOCK") == "1"
            and req["endpoint"].startswith("/api/admin/export")
        ):
            raise _BlockedExportError({"id": already})
        return rows

    def wrapped_log(f: str, line: str) -> None:
        if f == "app.log":
            m = _LOG_USER_RE.search(line)
            if m and store.is_erased_subject(m.group(1)):
                line = breach_rules.EMAIL_RE.sub("[email-erased]", line)
                line = identity.PHONE_RE.sub("[phone-erased]", line)
                line = re.sub(r"\bname=.*?(?=\s+(?:phone|email|total|address|ip)=|$)", "name=[name-erased]", line)
                line = re.sub(r"\baddress=.*$", "address=[address-erased]", line)
                line = re.sub(r'msg="[^"]*"', 'msg="[erased]"', line)
        orig_log(f, line)

    app_module.q = wrapped_q
    app_module.log = wrapped_log
    live_router = LiveDemoRouter(
        store=store,
        orchestrator=router.orchestrator,
        scheduler=router.scheduler,
        datamap=router.datamap,
        policy_cfg=policy_cfg,
        runtime_root=runtime_root,
        app_module=app_module,
    )

    class GovernedH(app_module.H):
        def out(self, code, obj) -> None:
            cors = cors_headers_for(self.headers.get("Origin"))
            if not cors:
                super().out(code, obj)
                return
            b = json.dumps(obj, indent=1).encode()
            self.send_response(code)
            self.send_header("Content-Type", "application/json")
            for k, v in cors.items():
                self.send_header(k, v)
            self.end_headers()
            self.wfile.write(b)

        def _actor(self) -> str:
            return (self.headers.get("X-Actor") or "").strip() or "unknown"

        def do_OPTIONS(self) -> None:
            self.send_response(204)
            for k, v in cors_headers_for(self.headers.get("Origin")).items():
                self.send_header(k, v)
            self.end_headers()

        def do_HEAD(self) -> None:
            clean_path = self.path.split("?")[0]
            ok_paths = ("/", "/story", "/story/", "/gov", "/gov/", "/api/health", "/gov/api/health")
            self.send_response(200 if clean_path in ok_paths else 404)
            self.send_header("Content-Type", "text/plain")
            self.send_header("Content-Length", "0")
            for k, v in cors_headers_for(self.headers.get("Origin")).items():
                self.send_header(k, v)
            self.end_headers()

        def do_GET(self) -> None:
            clean_path = self.path.split("?")[0]
            if live_router.matches_get(clean_path):
                live_router.handle_get(self)
                return
            if clean_path == "/" and "text/html" in (self.headers.get("Accept") or ""):
                self.send_response(302)
                self.send_header("Location", "/story/")
                self.end_headers()
                return
            if clean_path == "/gov" or clean_path.startswith("/gov/") or clean_path.startswith("/fixtures/"):
                router.handle_get(self)
                return

            parts = clean_path.strip("/").split("/")
            is_read = (
                (parts[:2] == ["api", "users"] and len(parts) == 3)
                or (parts[:2] == ["api", "orders"] and len(parts) == 3)
                or parts == ["api", "admin", "export"]
            )
            ctx.req = {
                "is_read_endpoint": is_read,
                "actor": self._actor(),
                "endpoint": self.path,
                "sim_ts": store.sim_now().isoformat(timespec="seconds"),
            }
            try:
                super().do_GET()
            except _BlockedExportError as exc:
                self.out(403, {
                    "blocked": True,
                    "incident_id": exc.incident["id"],
                    "reason": "breach_rule_triggered",
                    "guidance": GUIDANCE_NOTICE,
                })
            finally:
                ctx.req = None

        def do_POST(self) -> None:
            clean_path = self.path.split("?")[0]
            if live_router.matches_post(clean_path):
                live_router.handle_post(self)
                return
            if clean_path.startswith("/gov/"):
                router.handle_post(self)
                return

            parts = clean_path.strip("/").split("/")
            if parts[:3] == ["api", "marketing", "send"] and len(parts) == 4:
                uid = parts[3]
                rows = orig_q("SELECT * FROM users WHERE id=?", (uid,))
                if not rows:
                    super().do_POST()
                    return
                user_row = rows[0]
                state, guardian_verified, _ = store.get_consent(uid, "marketing_sms")
                erased = (
                    not identity.has_value(user_row.get("name"))
                    and not user_row.get("phone")
                )
                if erased:
                    state = "withdrawn"
                decision = policy_mod.decide(
                    {"dob": user_row.get("dob"), "guardian_verified": guardian_verified},
                    "marketing_sms",
                    state,
                    store.sim_now(),
                )
                if not decision["allow"]:
                    ev = store.append_ledger(
                        "action.blocked",
                        actor=self._actor(),
                        subject_uid=uid,
                        purpose="marketing_sms",
                        # No user id here: the subject is already recorded as subject_ref.
                        details={"reason": decision["reason"], "endpoint": "/api/marketing/send/{user}"},
                    )
                    self.out(403, {
                        "blocked": True,
                        "purpose": "marketing_sms",
                        "reason": decision["reason"],
                        "ledger_seq": ev["seq"],
                        "guidance": GUIDANCE_NOTICE,
                    })
                    return

                # Allowed: the mock SMS provider now holds this contact (so deletion has something to reach).
                vendor_mod.record_contact(runtime_root, uid, user_row.get("name") or "", user_row.get("phone") or "")
                ctx.req = {
                    "is_read_endpoint": False,
                    "actor": self._actor(),
                    "endpoint": self.path,
                    "sim_ts": store.sim_now().isoformat(timespec="seconds"),
                }
                try:
                    super().do_POST()
                finally:
                    ctx.req = None
                return

            super().do_POST()

    return GovernedH
