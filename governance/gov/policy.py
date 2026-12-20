"""Consent decision rule. Pure function, no I/O. Owner: P2.

Privacy by default: a person with no recorded consent is blocked from marketing.
A minor without a verified guardian is blocked from marketing even if the toggle is on.
"""
from datetime import date, datetime, timedelta
from typing import Dict, Optional

from .contracts import PURPOSES, USER_TOGGLEABLE

ADULT_AGE = 18


def _add_years(d: date, n: int) -> date:
    try:
        return d.replace(year=d.year + n)
    except ValueError:                      # 29 Feb
        return d.replace(year=d.year + n, day=28)


def legal_hold_until(created_iso: str, cfg: Dict) -> Dict:
    """Date until which an order record is kept for accounting and tax. Pure; raises ValueError on a bad date.

    CGST Act s.36 (checked on secondary sources only): books and records are kept until 72 months after the due
    date of the annual return for the financial year (31 Dec after the year ends). The shop keeps each order for
    the longer of that and `orders_years` from the order date (a business floor; other laws were not checked).
    """
    d = date.fromisoformat(str(created_iso)[:10])
    lh = (cfg or {}).get("legal_hold") or {}
    gst_years = int(lh.get("gst_retention_months", 72)) // 12
    fy_end_year = d.year + 1 if d.month >= 4 else d.year      # Indian financial year ends 31 March
    gst_until = date(fy_end_year + gst_years, 12, 31)
    floor_until = _add_years(d, int(lh.get("orders_years", 8)))
    return {"keep_until": max(gst_until, floor_until).isoformat(), "gst_until": gst_until.isoformat(),
            "floor_until": floor_until.isoformat()}


def rule_8_3_until(created_iso: str, cfg: Dict) -> str:
    """Rule 8(3): personal data and logs of a processing are kept at least one year from its date (in force from 13 May 2027)."""
    d = date.fromisoformat(str(created_iso)[:10])
    days = int(((cfg or {}).get("logs") or {}).get("min_retention_days", 365))
    return (d + timedelta(days=days)).isoformat()


def validate_policy(cfg: Dict) -> None:
    """Refuse a configuration that would break a fixed number in the DPDP Rules (draft reading, see docs/DPDP_MAPPING.md)."""
    if int((cfg.get("retention") or {}).get("notice_hours", 48)) < 48:
        raise ValueError("retention.notice_hours must be at least 48 (Rule 8(2): notice at least 48 hours before erasure)")
    if int(cfg.get("grievance_response_days", 30)) > 90:
        raise ValueError("grievance_response_days must not exceed 90 (Rule 14(3))")
    r83 = cfg.get("rule_8_3") or {}
    if r83.get("mode", "auto") not in ("auto", "on", "off"):
        raise ValueError("rule_8_3.mode must be auto, on or off")
    if int((cfg.get("logs") or {}).get("min_retention_days", 365)) < 365:
        raise ValueError("logs.min_retention_days must be at least 365 (Rule 8(3))")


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
    if purpose == "analytics" and age is not None and age < ADULT_AGE:
        # Act s.9(3): no tracking or behavioural monitoring of children. A guardian cannot lift this for a shop.
        return {"allow": False, "reason": "minor_tracking_barred", "purpose": purpose}
    if age is not None and age < ADULT_AGE and not user.get("guardian_verified"):
        return {"allow": False, "reason": "minor_no_guardian", "purpose": purpose}
    return {"allow": True, "reason": "ok", "purpose": purpose}
