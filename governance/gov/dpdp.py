"""DPDP Rules 2025 readiness view. Pure function, no I/O. Owner: P2.

Source: Gazette of India, G.S.R. 846(E), 13 November 2025 (PDF supplied by the project owner, read on 2026-12-20).
Rule 1: Rules 1, 2 and 17-21 in force on publication; Rule 4 one year after; Rules 3, 5-16, 22, 23 eighteen months after.
Counting "eighteen months after 13 Nov 2025" as 13 May 2027 is a reading; confirm with counsel.
This is guidance, not a compliance certificate.
"""
from datetime import date
from typing import Dict, List, Optional

from .contracts import GUIDANCE_NOTICE

PUBLISHED = date(2025, 11, 13)


def add_months(d: date, n: int) -> date:
    m = d.month - 1 + n
    y, m = d.year + m // 12, m % 12 + 1
    for day in (d.day, 28):
        try:
            return date(y, m, day)
        except ValueError:
            continue
    raise ValueError("bad date")


EARLY = PUBLISHED
CONSENT_MANAGERS = add_months(PUBLISHED, 12)
MAIN = add_months(PUBLISHED, 18)


def _rules(cfg: Dict) -> List[Dict]:
    notice_h = int((cfg.get("retention") or {}).get("notice_hours", 48))
    inactive = int((cfg.get("retention") or {}).get("inactive_months", 12))
    grievance = int(cfg.get("grievance_response_days", 30))
    log_days = int((cfg.get("logs") or {}).get("min_retention_days", 365))
    return [
        {"rule": "3", "title": "Notice to the person before consent", "group": "main", "status": "partial",
         "build": "A draft notice lists each data item, purpose, how to withdraw, how to use rights and how to complain (Consent page and /gov/api/notice).",
         "gap": "Written in English only; Hindi and Kannada still to draft and review. It must stand on its own and be linked where people give consent.",
         "action": "Publish the notice link at signup and checkout. Get the Hindi and Kannada versions reviewed."},
        {"rule": "4", "title": "Consent Managers", "group": "consent_managers", "status": "not_applicable",
         "build": "", "gap": "Applies only to companies that register as Consent Managers.", "action": "Nothing for a shop to do."},
        {"rule": "6", "title": "Reasonable security safeguards", "group": "main", "status": "partial",
         "build": "Tamper-evident log of consent and access; breach rules watch exports and bulk reads (6(1)(c)); erasing needs a code.",
         "gap": "No encryption, masking or tokens for the shop's data, because the seed app stores plain text (6(1)(a)). Access control is a demo PIN (6(1)(b)). Contracts with processors (6(1)(f)) are the shop's job. Logs and personal data needed to investigate unauthorised access must be kept for one year (6(1)(e)).",
         "action": "Encrypt stored personal data, replace the PIN with real sign-in, add processor contracts, and confirm one-year log retention."},
        {"rule": "7", "title": "Telling people and the Board about a breach", "group": "main", "status": "built",
         "build": "Alert drafts cover all five items in 7(1) in English, Hindi and Kannada. The Board draft has step 1 (without delay) and step 2 (72 hours, six items) with a countdown.",
         "gap": "Nothing is sent: a person reviews and sends each message and files with the Board. Hindi and Kannada text is a first draft.",
         "action": "Name who reviews and sends, and practise the 72-hour drill."},
        {"rule": "8(1)-(2)", "title": "Erase after inactivity, with 48 hours' notice", "group": "main",
         "status": "built" if notice_h >= 48 else "gap",
         "build": "A person inactive for %d months gets a notice at least %d hours before erasure; signing in or contacting the shop stops it." % (inactive, notice_h),
         "gap": "The 3-year period in the Third Schedule applies only to e-commerce or social media with 2 crore or more registered users, or gaming with 50 lakh or more. %d months is the shop's own choice. If the shop grows past those numbers, review the schedule and its exceptions (account access, virtual tokens)." % inactive,
         "action": "Track registered users against the thresholds."},
        {"rule": "8(3)", "title": "Keep personal data and logs one year, then erase", "group": "main",
         "status": "gap" if (cfg.get("rule_8_3") or {}).get("mode") == "off" else "partial",
         "build": "From 13 May 2027 (or with the demo switch), an erasure request removes the data from every working system and seals database rows and application-log lines in a locked store (AES-256-GCM, key kept apart). Each item is deleted automatically one year after its transaction. The certificate and the customer message say so.",
         "gap": "The key sits in a file next to the store; a real shop needs a key vault. No service can read the sealed data, so answering an authorised State request is a manual step. Only database rows and application-log lines are held: exports, caches and backups are copies and are erased. Whether holding order personal data is the right reading for each shop is a question for counsel.",
         "action": "Confirm the reading with counsel, move the key to a key vault, and agree who handles State requests."},
        {"rule": "9", "title": "Publish a contact for questions", "group": "main", "status": "partial",
         "build": "The contact appears in every notice, alert and deletion summary.",
         "gap": "It is a demo address and must also be published prominently on the website or app.", "action": "Set a real contact and publish it."},
        {"rule": "10", "title": "A parent's verifiable consent for under-18s", "group": "main", "status": "partial",
         "build": "Marketing to under-18s is blocked until a guardian is marked verified. Analytics is always blocked for under-18s (Act s.9(3)).",
         "gap": "Guardian verification is a demo PIN. Rule 10 asks for checks against reliable identity and age details, or a virtual token such as DigiLocker, and that the parent is an adult.",
         "action": "Plug in a real age and parent check."},
        {"rule": "11", "title": "Guardians of persons with disability", "group": "main", "status": "not_applicable",
         "build": "", "gap": "Applies only if the shop knowingly handles such data. Not built.", "action": "Review if it applies."},
        {"rule": "12", "title": "Exemptions for children's data", "group": "main", "status": "not_applicable",
         "build": "", "gap": "Fourth Schedule classes (clinics, schools, creches and similar). A shop is not one.", "action": "None."},
        {"rule": "13", "title": "Extra duties for Significant Data Fiduciaries", "group": "main", "status": "not_applicable",
         "build": "", "gap": "Only if the Government notifies the shop as one.", "action": "None unless notified."},
        {"rule": "14", "title": "People's rights and a grievance period", "group": "main",
         "status": "partial" if grievance <= 90 else "gap",
         "build": "Deletion on request and one-click withdrawal. A %d-day grievance period is published in the notice (limit 90, checked at start-up)." % grievance,
         "gap": "Access to a copy, correction and naming someone to act are not built. The means to make a request, and the identifier needed, must be published on the shop's site (14(1)).",
         "action": "Publish how to make a request; build copy and correction."},
        {"rule": "15", "title": "Transfers outside India", "group": "main", "status": "partial",
         "build": "Outside parties (the mock SMS provider) show on the data map and in the log.",
         "gap": "The country each provider stores data in is not recorded.", "action": "Record it per provider."},
        {"rule": "23", "title": "Government asks for information", "group": "main", "status": "partial",
         "build": "The consent log, deletion certificates and incident records are kept and can be shown.",
         "gap": "No export tool for such a request; handling it is a legal workflow.", "action": "Agree who answers and how."},
    ]


def readiness(cfg: Dict, as_of: Optional[date] = None) -> Dict:
    as_of = as_of or date.today()
    starts = {"early": EARLY, "consent_managers": CONSENT_MANAGERS, "main": MAIN}
    rules = []
    for r in _rules(cfg):
        start = starts[r["group"]]
        rules.append({**r, "in_force_from": start.isoformat(), "in_force": as_of >= start})
    counts: Dict[str, int] = {}
    for r in rules:
        counts[r["status"]] = counts.get(r["status"], 0) + 1
    return {
        "as_of": as_of.isoformat(),
        "published": PUBLISHED.isoformat(),
        "deadline": MAIN.isoformat(),
        "days_left": max((MAIN - as_of).days, 0),
        "deadline_passed": as_of >= MAIN,
        "timeline": [
            {"date": EARLY.isoformat(), "what": "Rules 1, 2 and 17 to 21 (set-up of the Data Protection Board)", "in_force": as_of >= EARLY},
            {"date": CONSENT_MANAGERS.isoformat(), "what": "Rule 4 (Consent Managers)", "in_force": as_of >= CONSENT_MANAGERS},
            {"date": MAIN.isoformat(), "what": "Rules 3, 5 to 16, 22 and 23: the shop's own duties begin", "in_force": as_of >= MAIN},
        ],
        "counts": counts,
        "rules": rules,
        "not_covered": "Rules 16 to 22 cover research exemptions, the Board and appeals; they need no shop build.",
        "source": "Gazette of India G.S.R. 846(E), 13 Nov 2025 (PDF supplied by the project owner).",
        "date_note": "Eighteen months after 13 Nov 2025 is read as 13 May 2027. Confirm the counting with counsel.",
        "guidance": GUIDANCE_NOTICE,
    }
