"""Simulated clock and retention-expiry scheduler. Owner: P1."""
import argparse
import calendar
import json
import sqlite3
from datetime import date, datetime, time, timedelta
from pathlib import Path
from typing import Any, Dict, List, Optional

from . import identity, notices
from .contracts import GUIDANCE_NOTICE
from .orchestrator import Orchestrator
from .store import Store, load_datamap, load_policy


def add_months(d: date, months: int) -> date:
    total = (d.year * 12 + (d.month - 1)) + months
    year = total // 12
    month = total % 12 + 1
    day = min(d.day, calendar.monthrange(year, month)[1])
    return date(year, month, day)


def _parse_iso(ts: str) -> datetime:
    return datetime.fromisoformat(ts.replace("Z", "+00:00")).replace(tzinfo=None)


class Scheduler:
    """Manages simulated time and 48h advance-notice / retention-expiry erasure."""

    def __init__(
        self,
        store: Store,
        orchestrator: Orchestrator,
        runtime_root: Path,
        policy: Dict[str, Any],
    ):
        self.store = store
        self.orchestrator = orchestrator
        self.runtime_root = Path(runtime_root)
        self.policy = policy
        ret = policy["retention"]
        self.inactive_months = int(ret["inactive_months"])
        self.notice_hours = int(ret["notice_hours"])
        self.privacy_contact = policy["privacy_contact"]

    def get_clock(self) -> Dict[str, Any]:
        real_now = self.store.real_now()
        offset = self.store.get_clock_offset()
        sim_now = real_now + timedelta(seconds=offset)
        return {
            "sim_now": sim_now.isoformat(),
            "real_now": real_now.isoformat(),
            "offset_seconds": offset,
        }

    def update_clock(self, payload: Dict[str, Any]) -> Dict[str, Any]:
        if payload.get("reset"):
            self.store.set_clock_offset(0)
        elif "set" in payload and payload["set"]:
            target = _parse_iso(str(payload["set"]))
            offset = int((target - self.store.real_now()).total_seconds())
            self.store.set_clock_offset(offset)
        elif "advance_days" in payload or "advance_hours" in payload:
            days = float(payload.get("advance_days", 0))
            hours = float(payload.get("advance_hours", 0))
            delta = int(round(days * 86400 + hours * 3600))
            self.store.set_clock_offset(self.store.get_clock_offset() + delta)
        else:
            raise ValueError("clock payload requires 'set', 'advance_days', 'advance_hours', or 'reset'")
        return self.get_clock()

    def _read_user_activity(self) -> List[Dict[str, Any]]:
        conn = sqlite3.connect(self.runtime_root / "shop.db", timeout=10.0)
        conn.row_factory = sqlite3.Row
        try:
            rows = conn.execute(
                """
                SELECT u.id, u.name, u.email, u.phone,
                       MAX(
                           u.created_at,
                           COALESCE((SELECT MAX(created_at) FROM orders o WHERE o.user_id = u.id), ''),
                           COALESCE((SELECT MAX(created_at) FROM tickets t WHERE t.user_id = u.id), '')
                       ) AS last_activity
                FROM users u
                ORDER BY u.id ASC
                """
            ).fetchall()
            return [dict(r) for r in rows]
        finally:
            conn.close()

    def sync(self) -> None:
        users = self._read_user_activity()
        entries = []
        for u in users:
            la = u["last_activity"]
            la_date = _parse_iso(la).date()
            erase_dt = datetime.combine(add_months(la_date, self.inactive_months), time(0, 0, 0))
            notice_dt = erase_dt - timedelta(hours=self.notice_hours)
            erased = (
                not identity.has_value(u.get("name"))
                and not u.get("email")
                and not u.get("phone")
            )
            status = "erased" if erased else "scheduled"
            entries.append((u["id"], la, notice_dt.isoformat(), erase_dt.isoformat(), status))
        self.store.sync_retention_schedule(entries)

    def queue(self) -> Dict[str, Any]:
        self.sync()
        sim_now = self.store.sim_now()
        rows = self.store.get_retention_schedule()
        due_notices: List[Dict[str, Any]] = []
        due_erasures: List[Dict[str, Any]] = []
        for r in rows:
            if r["status"] == "erased":
                continue
            item = {**r, "subject_ref": self.store.subject_ref(r["user_id"])}
            if sim_now >= _parse_iso(r["notice_at"]) and not r["notice_sent_at"]:
                due_notices.append(item)
            if sim_now >= _parse_iso(r["erase_at"]) and r["notice_sent_at"] and (
                sim_now >= _parse_iso(r["notice_sent_at"]) + timedelta(hours=self.notice_hours)
            ):
                due_erasures.append(item)
        return {
            "sim_now": sim_now.isoformat(),
            "due_notices": due_notices,
            "due_erasures": due_erasures,
            "total_tracked": len(rows),
            "guidance": GUIDANCE_NOTICE,
        }

    def run(self, user_id: Optional[str] = None) -> Dict[str, Any]:
        self.sync()
        sim_now = self.store.sim_now()
        sim_iso = sim_now.isoformat(timespec="seconds")
        rows = self.store.get_retention_schedule()
        users_by_id = {u["id"]: u for u in self._read_user_activity()}

        notices_sent: List[Dict[str, Any]] = []
        erased: List[Dict[str, Any]] = []
        failed: List[Dict[str, Any]] = []

        for r in rows:
            uid = r["user_id"]
            if user_id and uid != user_id:
                continue
            if r["status"] == "erased":
                continue
            sub_ref = self.store.subject_ref(uid)
            notice_dt = _parse_iso(r["notice_at"])
            erase_dt = _parse_iso(r["erase_at"])

            notice_sent_at = r["notice_sent_at"]
            # If the notice goes out late, the promised erase date moves out with it so
            # the person always gets the full notice period.
            earliest_erase = max(erase_dt, sim_now + timedelta(hours=self.notice_hours))

            if sim_now >= notice_dt and not notice_sent_at:
                user = users_by_id.get(uid, {})
                raw_name = (user.get("name") or "").strip()
                first_name = raw_name.split()[0] if raw_name and identity.has_value(raw_name) else ""
                body = notices.render_retention_notice(
                    {"first_name": first_name},
                    r["last_activity"][:10],
                    earliest_erase.isoformat()[:10],
                    self.notice_hours,
                    "en",
                    self.privacy_contact,
                )
                self.store.mark_retention_notice_sent(uid, sub_ref, body, sim_iso, earliest_erase.isoformat())
                notices_sent.append({"user_id": uid, "subject_ref": sub_ref, "erase_at": earliest_erase.isoformat()})
                notice_sent_at = sim_iso

            notice_served = bool(notice_sent_at) and (
                sim_now >= _parse_iso(notice_sent_at) + timedelta(hours=self.notice_hours)
            )
            if sim_now >= erase_dt and notice_served:
                try:
                    res = self.orchestrator.erase(uid, trigger="retention_expiry", actor="scheduler")
                except Exception as exc:  # rolled back and logged; carry on with the others
                    failed.append({"user_id": uid, "error": str(exc)[:200]})
                    continue
                erased.append({
                    "user_id": uid,
                    "subject_ref": sub_ref,
                    "request_id": res["request_id"],
                    "cert_id": res["cert_id"],
                })

        held = self.orchestrator.purge_holds(actor="scheduler")
        return {
            "sim_now": sim_iso,
            "holds_purged": held["purged_items"],
            "notices_sent": len(notices_sent),
            "erased": len(erased),
            "notice_items": notices_sent,
            "erased_items": erased,
            "failed": failed,
            "guidance": GUIDANCE_NOTICE,
        }


def main() -> None:
    parser = argparse.ArgumentParser(description="ConsentMesh retention scheduler CLI")
    parser.add_argument("--runtime-root", default=str(Path(__file__).resolve().parents[2] / "runtime" / "seed_app"))
    parser.add_argument("--now", help="Set simulated clock to ISO timestamp before running")
    parser.add_argument("--advance-days", type=float, help="Advance simulated clock by N days")
    parser.add_argument("--user", help="Limit retention run to one user_id")
    args = parser.parse_args()

    store = Store()
    dm = load_datamap()
    pol = load_policy()
    runtime = Path(args.runtime_root)
    orch = Orchestrator(store, runtime, dm, pol)
    sched = Scheduler(store, orch, runtime, pol)
    if args.now:
        sched.update_clock({"set": args.now})
    elif args.advance_days is not None:
        sched.update_clock({"advance_days": args.advance_days})
    print(json.dumps(sched.run(user_id=args.user), indent=2))


if __name__ == "__main__":
    main()
