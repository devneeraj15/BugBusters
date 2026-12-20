"""Shared constants and types (frozen contract, see docs/WORK_SPLIT.md).

Owner: P1 (Antigravity). Seeded here from blueprint section 3.3 so both workers code against
the same names. Changes only at sync checkpoints, via docs/CONTRACT_CHANGES.md.
"""
from typing import Any, Dict, List, Optional, TypedDict

GUIDANCE_NOTICE = (
    "Guidance only. This tool helps with privacy tasks; it does not make any "
    "organisation legally compliant and is not legal advice."
)

# security_logging is an addition to the blueprint list (see docs/CONTRACT_CHANGES.md #1).
PURPOSES = ["order_fulfilment", "support", "marketing_sms", "marketing_email",
            "analytics", "age_verification", "security_logging"]
# Other purposes are "needed for the service": withdrawing them means the erasure flow.
USER_TOGGLEABLE = ["marketing_sms", "marketing_email", "analytics"]
CONSENT_STATES = ["granted", "withdrawn", "not_recorded"]

EVENT_TYPES = [
    "consent.granted", "consent.withdrawn", "action.blocked",
    "erasure.requested", "erasure.notice_sent", "erasure.completed", "erasure.failed",
    "certificate.issued", "incident.detected", "incident.alerts_drafted",
    "incident.regulator_draft",
    "hold.purged", "vendor.deletion_requested", "vendor.deletion_pending", "vendor.deletion_acknowledged",
]

# Always printed in certificates and on the dashboard (rule H3).
NOT_COVERED = [
    "Copies held by third parties, for example the SMS provider that received marketing messages.",
    "Exports, screenshots or files copied outside the app folders.",
    "Backup media other than the backup file in data/backups.",
    "Changes made directly on the host by someone with file access (the ledger can be rewritten from the start by that person).",
    "Name variants below the match threshold (such as initials); these are listed for human review only.",
]


class Finding(TypedDict):
    layer: str          # sqlite | log | json
    location: str       # e.g. shop.db:orders, logs/app.log
    record_key: str     # pk value, line:N, index:N or dict key
    fields: List[str]
    match_kind: str     # user_id | email | phone
    count: int


class Action(TypedDict):
    location: str
    record_key: str
    op: str             # anonymise | null_fields | redact_text | delete_row | delete_key | retain
    fields: List[str]
    reason: str


class LedgerEvent(TypedDict):
    seq: int
    ts: str
    sim_ts: str
    type: str
    subject_ref: Optional[str]
    actor: str
    purpose: Optional[str]
    details: Dict[str, Any]
    prev_hash: str
    hash: str


class AccessEvent(TypedDict):
    ts: str
    actor: str
    endpoint: str
    table: str
    rows: int
    user_ids: List[str]
    fields: List[str]


class Incident(TypedDict):
    id: str
    detected_at: str
    rules_fired: List[Dict[str, Any]]
    severity: str       # low | med | high
    actor: str
    endpoint: str
    people_count: int
    people: List[Dict[str, Any]]
    status: str         # open | notified | closed
    board_report_due: str
