"""Breach / bulk-export detection. Deterministic rules, no I/O. Owner: P2.

Why rules and not ML: 500 users, no labelled incidents, 9 hours. A rule set is explainable to an
auditor ("fired R-EXPORT and R-NEWACTOR"), repeatable in a demo, and testable.
"""
import hashlib
import re
from datetime import datetime, timedelta
from typing import Dict, Iterable, List, Optional

from .identity import PHONE_RE

LINE_RE = re.compile(r"^\S+ \S+ admin=(\S+) (GET|POST) (\S+)")
EMAIL_RE = re.compile(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}")
USER_PII = ["name", "email", "phone", "dob", "city", "pincode", "address"]
TABLE_PII = {"users": USER_PII, "orders": ["ship_address", "ship_phone"], "tickets": ["message"]}


def baseline(access_log_lines: Iterable[str]) -> Dict:
    """Which actors normally read data, learned from the access log (staff_1..staff_4 in the seed)."""
    actors, reads = set(), {}
    for line in access_log_lines:
        m = LINE_RE.match(line)
        if m:
            actors.add(m.group(1))
            reads[m.group(1)] = reads.get(m.group(1), 0) + 1
    return {"actors": sorted(actors), "reads": reads}


def _parse(ts: str) -> datetime:
    return datetime.fromisoformat(ts.replace("Z", "+00:00")).replace(tzinfo=None)


def evaluate(event: Dict, base: Dict, window: Optional[List[Dict]], cfg: Dict) -> Dict:
    """event is an AccessEvent; window is earlier AccessEvents (any actor); cfg is policy.json['breach']."""
    fired = []
    w = cfg["weights"]

    def hit(rule, why):
        fired.append({"rule": rule, "score": w[rule], "why": why})

    if event["endpoint"].startswith("/api/admin/export") and event["actor"] not in cfg["export_allowlist"]:
        hit("R-EXPORT", "Export endpoint used by %s, who is not on the export allowlist." % event["actor"])
    if event["rows"] >= cfg["bulk_rows"]:
        hit("R-BULK", "%d rows returned in one response (limit %d)." % (event["rows"], cfg["bulk_rows"]))
    if event["actor"] not in base["actors"]:
        hit("R-NEWACTOR", "%s never appears in the access-log baseline." % event["actor"])
    when = _parse(event["ts"])
    start, end = cfg["business_hours"]
    if when.weekday() >= 5 or not (start <= when.hour < end):
        hit("R-OFFHOURS", "Access at %s is outside business hours (%02d:00 to %02d:00, Monday to Friday)."
            % (when.strftime("%a %H:%M"), start, end))
    since = when - timedelta(minutes=cfg["velocity_minutes"])
    users = set(event["user_ids"])
    for prev in window or []:
        if prev["actor"] == event["actor"] and since <= _parse(prev["ts"]) <= when:
            users |= set(prev["user_ids"])
    if len(users) > cfg["velocity_users"]:
        hit("R-VELOCITY", "%d different people read by %s within %d minutes."
            % (len(users), event["actor"], cfg["velocity_minutes"]))
    score = sum(f["score"] for f in fired)
    severity = "high" if score >= 100 else "med" if score >= cfg["threshold"] else "low"
    return {"score": score, "fired": fired, "is_incident": score >= cfg["threshold"], "severity": severity}


def scope(table: str, rows: List[Dict]) -> List[Dict]:
    """Exactly which people and which fields were in the returned rows (never the values)."""
    people: Dict[str, set] = {}
    for r in rows:
        uid = r.get("id") if table == "users" else r.get("user_id")
        if not uid:
            continue
        got = people.setdefault(uid, set())
        for f in TABLE_PII.get(table, []):
            if r.get(f) not in (None, ""):
                got.add(f)
        if table == "tickets" and isinstance(r.get("message"), str):
            if EMAIL_RE.search(r["message"]):
                got.add("email (inside ticket text)")
            if PHONE_RE.search(r["message"]):
                got.add("phone (inside ticket text)")
    return [{"user_id": u, "fields": sorted(f)} for u, f in sorted(people.items())]


def build_incident(event: Dict, rows: List[Dict], table: str, result: Dict, detected_at: str,
                   report_due_hours: int = 72) -> Dict:
    people = scope(table, rows)
    fields = sorted({f for p in people for f in p["fields"]})
    digest = hashlib.sha256(("%s|%s|%s" % (detected_at, event["actor"], event["endpoint"])).encode()).hexdigest()[:10]
    return {
        "id": "inc_" + digest, "detected_at": detected_at, "rules_fired": result["fired"],
        "severity": result["severity"], "actor": event["actor"], "endpoint": event["endpoint"],
        "table": table, "people_count": len(people), "people": people, "fields": fields,
        "status": "open",
        "board_report_due": (_parse(detected_at) + timedelta(hours=report_due_hours)).isoformat(),
    }
