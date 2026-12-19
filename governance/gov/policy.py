"""Consent decision rule. Pure function, no I/O. Owner: P2.

Privacy by default: a person with no recorded consent is blocked from marketing.
A minor without a verified guardian is blocked from marketing even if the toggle is on.
"""
from datetime import date, datetime
from typing import Dict, Optional

from .contracts import PURPOSES, USER_TOGGLEABLE

ADULT_AGE = 18


def age_on(dob_iso: Optional[str], today: date) -> Optional[int]:
    if not dob_iso:
        return None
    born = datetime.strptime(dob_iso[:10], "%Y-%m-%d").date()
    return today.year - born.year - ((today.month, today.day) < (born.month, born.day))


def decide(user: Dict, purpose: str, state: str, now: datetime) -> Dict:
    """user needs dob and optionally guardian_verified; state is granted|withdrawn|not_recorded."""
    if purpose not in PURPOSES:
        return {"allow": False, "reason": "unknown_purpose", "purpose": purpose}
    if purpose not in USER_TOGGLEABLE:
        # Needed for the service; withdrawing these means the erasure flow, not a toggle.
        return {"allow": True, "reason": "needed_for_service", "purpose": purpose}
    if state == "withdrawn":
        return {"allow": False, "reason": "consent_withdrawn", "purpose": purpose}
    if state != "granted":
        return {"allow": False, "reason": "not_recorded", "purpose": purpose}
    age = age_on(user.get("dob"), now.date())
    if age is not None and age < ADULT_AGE and not user.get("guardian_verified"):
        return {"allow": False, "reason": "minor_no_guardian", "purpose": purpose}
    return {"allow": True, "reason": "ok", "purpose": purpose}
