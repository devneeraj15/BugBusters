"""Identity resolution. Pure functions, no I/O. Owner: P2.

The same person appears in different formats in different places (seed README note), e.g.
9999912402, +91 99999 12402, 099999-12402, +91-9999912402.
"""
import json
import re
from typing import Dict, List, Optional, Set

# 10 digits with optional +91 / 91 / 0 prefix and an optional space or dash in the middle.
PHONE_RE = re.compile(r"(?<![\d.])(?:\+?91[\s-]?|0)?\d{5}[\s-]?\d{5}(?!\d)")
STRONG_KINDS = ("user_id", "email", "phone")   # enough to treat a record as this person's


def normalise_phone(value) -> Optional[str]:
    """Return the 10-digit national number, or None if it does not look like one."""
    if value is None:
        return None
    digits = re.sub(r"\D", "", str(value))
    if len(digits) == 12 and digits.startswith("91"):
        digits = digits[2:]
    elif len(digits) == 11 and digits.startswith("0"):
        digits = digits[1:]
    return digits if len(digits) == 10 else None


def normalise_email(value) -> Optional[str]:
    return str(value).strip().lower() if value else None


def identifier_set(user: Dict) -> Dict[str, str]:
    """Identifiers of one person, taken from their shop.db users row."""
    ids = {
        "user_id": user.get("id"),
        "email": normalise_email(user.get("email")),
        "phone": normalise_phone(user.get("phone")),
        "name": (user.get("name") or "").strip() or None,
        "address": (user.get("address") or "").strip() or None,
    }
    return {k: v for k, v in ids.items() if v}


def has_value(value) -> bool:
    """True if a field still holds data (not empty, not an erasure marker)."""
    if value is None:
        return False
    text = str(value).strip()
    return bool(text) and not text.startswith("[erased")


def text_matches(text: str, ids: Dict[str, str]) -> Set[str]:
    """Which identifier kinds appear in free text."""
    kinds: Set[str] = set()
    if not text:
        return kinds
    low = text.lower()
    if ids.get("user_id") and re.search(r"(?<![A-Za-z0-9_])%s(?![A-Za-z0-9_])" % re.escape(ids["user_id"]), text):
        kinds.add("user_id")
    if ids.get("email") and ids["email"] in low:
        kinds.add("email")
    if ids.get("phone"):
        for m in PHONE_RE.finditer(text):
            if normalise_phone(m.group(0)) == ids["phone"]:
                kinds.add("phone")
                break
    if ids.get("name") and ids["name"].lower() in low:
        kinds.add("name")
    if ids.get("address") and ids["address"].lower() in low:
        kinds.add("address")
    return kinds


def best_kind(kinds: Set[str]) -> str:
    for k in STRONG_KINDS:
        if k in kinds:
            return k
    return "name" if "name" in kinds else ""


def redact_text(text: str, ids: Dict[str, str]) -> str:
    """Replace this person's contact details inside one piece of text."""
    out = text
    if ids.get("email"):
        out = re.sub(re.escape(ids["email"]), "[email-erased]", out, flags=re.IGNORECASE)
    if ids.get("phone"):
        out = PHONE_RE.sub(
            lambda m: "[phone-erased]" if normalise_phone(m.group(0)) == ids["phone"] else m.group(0), out)
    if ids.get("address"):
        out = re.sub(re.escape(ids["address"]), "[address-erased]", out, flags=re.IGNORECASE)
    if ids.get("name"):
        out = re.sub(re.escape(ids["name"]), "[name-erased]", out, flags=re.IGNORECASE)
    return out


def contains_pii(obj, ids: Dict[str, str]) -> List[str]:
    """Kinds of this person's identifiers found anywhere inside obj (used by the no-PII checks)."""
    text = obj if isinstance(obj, str) else json.dumps(obj, ensure_ascii=False)
    return sorted(k for k in text_matches(text, ids))
