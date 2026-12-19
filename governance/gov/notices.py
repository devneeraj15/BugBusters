"""Plain-language notices (EN / HI / KN) and the regulator report draft. Owner: P2.

Everything rendered here ends with GUIDANCE_NOTICE. Alerts and the regulator draft are drafts:
a human reviews them before anything is sent. Hindi and Kannada wording is a first draft that
needs review by a fluent speaker (see docs/LIMITATIONS.md).
"""
from pathlib import Path
from string import Template
from typing import Dict

from .contracts import GUIDANCE_NOTICE
from .breach_rules import _parse

TEMPLATE_DIR = Path(__file__).resolve().parent.parent / "templates"
LANGS = ("en", "hi", "kn")

FIELD_LABELS = {
    "name": {"en": "Name", "hi": "नाम", "kn": "ಹೆಸರು"},
    "email": {"en": "Email address", "hi": "ईमेल पता", "kn": "ಇಮೇಲ್ ವಿಳಾಸ"},
    "phone": {"en": "Phone number", "hi": "फ़ोन नंबर", "kn": "ಫೋನ್ ಸಂಖ್ಯೆ"},
    "dob": {"en": "Date of birth", "hi": "जन्म तिथि", "kn": "ಜನ್ಮ ದಿನಾಂಕ"},
    "city": {"en": "City", "hi": "शहर", "kn": "ನಗರ"},
    "pincode": {"en": "PIN code", "hi": "पिन कोड", "kn": "ಪಿನ್ ಕೋಡ್"},
    "address": {"en": "Address", "hi": "पता", "kn": "ವಿಳಾಸ"},
    "ship_address": {"en": "Delivery address", "hi": "डिलीवरी का पता", "kn": "ವಿತರಣಾ ವಿಳಾಸ"},
    "ship_phone": {"en": "Delivery phone number", "hi": "डिलीवरी फ़ोन नंबर", "kn": "ವಿತರಣಾ ಫೋನ್ ಸಂಖ್ಯೆ"},
    "message": {"en": "Support message text", "hi": "सहायता संदेश का पाठ", "kn": "ಬೆಂಬಲ ಸಂದೇಶದ ಪಠ್ಯ"},
    "email (inside ticket text)": {"en": "Email address written in a support message",
                                    "hi": "सहायता संदेश में लिखा ईमेल पता",
                                    "kn": "ಬೆಂಬಲ ಸಂದೇಶದಲ್ಲಿ ಬರೆದ ಇಮೇಲ್ ವಿಳಾಸ"},
    "phone (inside ticket text)": {"en": "Phone number written in a support message",
                                    "hi": "सहायता संदेश में लिखा फ़ोन नंबर",
                                    "kn": "ಬೆಂಬಲ ಸಂದೇಶದಲ್ಲಿ ಬರೆದ ಫೋನ್ ಸಂಖ್ಯೆ"},
}


def _load(name: str, lang: str) -> Template:
    if lang not in LANGS:
        raise ValueError("unsupported language: %s" % lang)
    return Template((TEMPLATE_DIR / ("%s.%s.txt" % (name, lang))).read_text(encoding="utf-8"))


def label(field: str, lang: str) -> str:
    return FIELD_LABELS.get(field, {}).get(lang, field)


def render_alert(person: Dict, incident: Dict, lang: str, contact: str) -> str:
    """person: {"user_id", "fields", "first_name" (optional, supplied by the caller from the DB)}."""
    body = _load("alert", lang).substitute(
        first_name=person.get("first_name") or "",
        when=incident["detected_at"],
        details=", ".join(label(f, lang) for f in person["fields"]),
        contact=contact,
    ).replace("Hello ,", "Hello,").replace("नमस्ते ,", "नमस्ते,").replace("ನಮಸ್ಕಾರ ,", "ನಮಸ್ಕಾರ,")
    return body.strip() + "\n\n" + GUIDANCE_NOTICE + "\n"


def render_retention_notice(person: Dict, last_activity: str, erase_at: str, hours: int,
                            lang: str, contact: str) -> str:
    body = _load("retention", lang).substitute(
        first_name=person.get("first_name") or "", last_activity=last_activity,
        erase_at=erase_at, hours=hours, contact=contact)
    return body.strip() + "\n\n" + GUIDANCE_NOTICE + "\n"


def render_regulator_draft(incident: Dict, contact: str) -> Dict:
    """Structured draft plus a markdown rendering. Stamped DRAFT / GUIDANCE ONLY."""
    categories = sorted({label(f, "en") for f in incident["fields"]})
    draft = {
        "stamp": "DRAFT - GUIDANCE ONLY",
        "incident_id": incident["id"],
        "nature_of_breach": "Unauthorised or unexpected bulk read of the %s table through %s by actor %s."
                            % (incident.get("table", "customer"), incident["endpoint"], incident["actor"]),
        "detected_at": incident["detected_at"],
        "time_window": {"start": incident["detected_at"], "end": incident["detected_at"]},
        "data_categories": categories,
        "number_of_people_affected": incident["people_count"],
        "likely_consequences": "Unwanted contact or fraud attempts using the exposed details. Misuse not confirmed.",
        "rules_fired": [r["rule"] for r in incident["rules_fired"]],
        "measures_taken": [
            "Incident recorded in the tamper-evident ledger.",
            "Per-person plain-language alerts drafted and stored in English; Hindi and Kannada versions render on request. All need human review before sending.",
            "Recommended next step: review the actor's access. The tool does not block or flag the actor on its own unless export blocking is switched on.",
        ],
        "contact": contact,
        "detailed_report_due": incident["board_report_due"],
        "report_window_hours": 72,
        "countdown": "72-hour window starts at detection (%s) and ends %s" % (
            incident["detected_at"], incident["board_report_due"]),
        "guidance": GUIDANCE_NOTICE,
    }
    draft["markdown"] = _markdown(draft)
    return draft


def _markdown(d: Dict) -> str:
    lines = ["# Incident report (%s)" % d["stamp"], "",
             "Incident: %s" % d["incident_id"], "",
             "- **Nature of the breach:** %s" % d["nature_of_breach"],
             "- **Detected at:** %s" % d["detected_at"],
             "- **Data categories:** %s" % ", ".join(d["data_categories"]),
             "- **People affected:** %d" % d["number_of_people_affected"],
             "- **Likely consequences:** %s" % d["likely_consequences"],
             "- **Rules fired:** %s" % ", ".join(d["rules_fired"]),
             "- **Measures taken:**"]
    lines += ["  - %s" % m for m in d["measures_taken"]]
    lines += ["- **Contact:** %s" % d["contact"],
              "- **Detailed report due:** %s (72 hours after detection)" % d["detailed_report_due"],
              "- **Countdown:** %s" % d["countdown"],
              "", d["guidance"], ""]
    return "\n".join(lines)
