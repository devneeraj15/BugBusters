"""Hash-chained, tamper-evident ledger logic. Pure functions, no I/O. Owner: P2.

hash = SHA-256(prev_hash || canonical_json(payload)); genesis prev_hash is 64 zeros.
subject_ref = HMAC-SHA256(server_secret, user_id), so the proof does not hold the identity.
"""
import hashlib
import hmac
import json
from typing import Dict, Iterable, List, Optional

GENESIS = "0" * 64
PAYLOAD_KEYS = ("ts", "sim_ts", "type", "subject_ref", "actor", "purpose", "details")


def canonical_json(obj) -> str:
    return json.dumps(obj, sort_keys=True, separators=(",", ":"), ensure_ascii=False)


def subject_ref(secret: bytes, user_id: str) -> str:
    return hmac.new(secret, user_id.encode("utf-8"), hashlib.sha256).hexdigest()


def chain_hash(prev_hash: str, payload_json: str) -> str:
    return hashlib.sha256((prev_hash + payload_json).encode("utf-8")).hexdigest()


def payload_of(event: Dict) -> Dict:
    return {k: event.get(k) for k in PAYLOAD_KEYS}


def make_event(prev_hash: str, seq: int, ts: str, sim_ts: str, type_: str, actor: str,
               subject: Optional[str] = None, purpose: Optional[str] = None,
               details: Optional[Dict] = None) -> Dict:
    """Build the next ledger row. The caller stores it; nothing here touches disk."""
    event = {"ts": ts, "sim_ts": sim_ts, "type": type_, "subject_ref": subject,
             "actor": actor, "purpose": purpose, "details": details or {}}
    payload_json = canonical_json(payload_of(event))
    event.update(seq=seq, payload_json=payload_json, prev_hash=prev_hash,
                 hash=chain_hash(prev_hash, payload_json))
    return event


def verify(rows: Iterable[Dict]) -> Dict:
    """Recompute the whole chain. Rows need seq, prev_hash, hash and payload_json (or the event fields)."""
    rows = sorted(rows, key=lambda r: r["seq"])
    prev, expected_seq, head = GENESIS, None, GENESIS
    for row in rows:
        seq = row["seq"]
        payload_json = row.get("payload_json") or canonical_json(payload_of(row))
        try:
            payload = json.loads(payload_json)
        except ValueError:
            payload = None
        # The hash covers payload_json only, so the copies of ts/type/actor/... kept in
        # their own columns must be compared with it, or editing a column goes unseen.
        columns_differ = payload is None or any(
            k in row and payload.get(k) != row[k]
            for k in ("ts", "sim_ts", "type", "subject_ref", "actor")
        )
        bad = (
            columns_differ
            or (expected_seq is not None and seq != expected_seq)
            or row["prev_hash"] != prev
            or row["hash"] != chain_hash(prev, payload_json)
        )
        if bad:
            return {"ok": False, "length": len(rows), "head": head, "broken_at": seq}
        prev, head, expected_seq = row["hash"], row["hash"], seq + 1
    return {"ok": True, "length": len(rows), "head": head, "broken_at": None}
