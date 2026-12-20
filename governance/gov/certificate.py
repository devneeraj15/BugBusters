"""Erasure certificate: build, sign (Ed25519), verify, render. Owner: P2.

The certificate holds counts, hashes and reasons, never personal values. Key files and the
database are handled by P1; this module only takes and returns data.
"""
import base64
import hashlib
from html import escape
from typing import Dict, List, Optional

from cryptography.exceptions import InvalidSignature
from cryptography.hazmat.primitives import serialization
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey, Ed25519PublicKey

from .contracts import GUIDANCE_NOTICE, NOT_COVERED
from .identity import contains_pii
from .ledger import canonical_json
from .lineage import summarise


def generate_keypair() -> Dict[str, bytes]:
    key = Ed25519PrivateKey.generate()
    return {
        "private": key.private_bytes(serialization.Encoding.Raw, serialization.PrivateFormat.Raw,
                                     serialization.NoEncryption()),
        "public": key.public_key().public_bytes(serialization.Encoding.Raw, serialization.PublicFormat.Raw),
    }


def fingerprint(public: bytes) -> str:
    return hashlib.sha256(public).hexdigest()[:16]


def kept_items(datamap: Dict) -> List[Dict]:
    """What stays after erasure and why (read from the data map)."""
    out = []
    for e in datamap["locations"]:
        if e["kept_fields"] or e["action"] == "retain":
            out.append({"location": e["location"], "fields": e["kept_fields"] or ["user_id"], "reason": e["reason"]})
    return out


def build(result: Dict, datamap: Dict, ids: Optional[Dict] = None) -> Dict:
    """result: request_id, subject_ref, trigger, requested_at, completed_at, findings_before,
    remaining_after (per-location dict), file_hashes (location -> {before, after}),
    integrity_checks, ledger_head_hash."""
    rows = []
    for row in summarise(result["findings_before"], datamap):
        loc = row["location"]
        h = result.get("file_hashes", {}).get(loc, {})
        rows.append({**row, "remaining_after": result["remaining_after"].get(loc, 0),
                     "file_sha256_before": h.get("before"), "file_sha256_after": h.get("after")})
    body = {
        "cert_id": "cert_" + hashlib.sha256(result["request_id"].encode()).hexdigest()[:12],
        "version": 1,
        "request_id": result["request_id"],
        "subject_ref": result["subject_ref"],
        "trigger": result["trigger"],
        "requested_at": result["requested_at"],
        "completed_at": result["completed_at"],
        "locations": rows,
        "kept_items": kept_items(datamap),
        "not_covered": list(NOT_COVERED),
        "integrity_checks": result["integrity_checks"],
        "ledger_head_hash": result["ledger_head_hash"],
        "guidance": GUIDANCE_NOTICE,
    }
    h = result.get("hold")
    if h:
        body["rule_8_3_hold"] = {"applied": True, "items": h["items"], "categories": h["categories"], "locations": h["locations"],
                                 "first_delete_after": h["first_delete_after"], "last_delete_after": h["last_delete_after"],
                                 "store": "sealed with AES-256-GCM, key kept apart; no service reads it",
                                 "then": "deleted automatically on each item's date"}
    if ids:
        leaked = contains_pii(body, ids)
        if leaked:
            raise ValueError("certificate would contain personal data: %s" % leaked)
    return body


def sign(body: Dict, private: bytes) -> str:
    sig = Ed25519PrivateKey.from_private_bytes(private).sign(canonical_json(body).encode("utf-8"))
    return base64.b64encode(sig).decode()


def verify(body: Dict, signature_b64: str, public: bytes) -> bool:
    try:
        Ed25519PublicKey.from_public_bytes(public).verify(
            base64.b64decode(signature_b64), canonical_json(body).encode("utf-8"))
        return True
    except (InvalidSignature, ValueError):
        return False


def to_html(body: Dict, signature_b64: str, public: bytes) -> str:
    e = escape
    rows = "".join(
        "<tr><td>%s</td><td>%s</td><td>%d</td><td>%s</td><td>%d</td></tr>"
        % (e(r["layer"]), e(r["location"]), r["found"], e(r["action"]), r["remaining_after"]) for r in body["locations"])
    kept = "".join("<li><b>%s</b> (%s): %s</li>" % (e(k["location"]), e(", ".join(k["fields"])), e(k["reason"]))
                   for k in body["kept_items"])
    nc = "".join("<li>%s</li>" % e(x) for x in body["not_covered"])
    h = body.get("rule_8_3_hold")
    hold_html = ("<h2>Locked for a year (DPDP Rule 8(3))</h2><p>%d items are sealed (%s) and deleted automatically between %s and %s. "
                 "They were removed from every working system.</p>" % (h["items"], e(h["store"]), e(str(h["first_delete_after"])), e(str(h["last_delete_after"])))
                 if h else "")
    return (
        "<!doctype html><html lang='en'><meta charset='utf-8'><title>Erasure certificate %s</title>"
        "<body style='font-family:sans-serif;max-width:860px;margin:2em auto'>"
        "<p style='background:#fff3cd;padding:.6em'>%s</p>"
        "<h1>Erasure certificate</h1>"
        "<p>Certificate %s &middot; trigger: %s &middot; completed: %s</p>"
        "<h2>Where we looked and what we did</h2>"
        "<table border='1' cellpadding='4' cellspacing='0'><tr><th>Layer</th><th>Location</th><th>Found</th>"
        "<th>Action</th><th>Left after</th></tr>%s</table>"
        "%s<h2>Kept, and why</h2><ul>%s</ul>"
        "<h2>Not covered</h2><ul>%s</ul>"
        "<p>Integrity checks: %s</p>"
        "<p>Ledger head: <code>%s</code><br>Signature (Ed25519): <code>%s</code><br>Key fingerprint: <code>%s</code></p>"
        "<footer><small>%s</small></footer></body></html>"
        % (e(body["cert_id"]), e(GUIDANCE_NOTICE), e(body["cert_id"]), e(body["trigger"]), e(body["completed_at"]),
           rows, hold_html, kept, nc, e(canonical_json(body["integrity_checks"])), e(body["ledger_head_hash"]),
           e(signature_b64), e(fingerprint(public)), e(GUIDANCE_NOTICE)))
