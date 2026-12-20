"""DPDP alignment: keep period, fixed numbers in the Rules, Rule 7 contents, Rule 3 notice, May 2027 readiness."""
import json
import re
import unittest
from datetime import date, datetime
from pathlib import Path

import _helpers as h  # noqa: F401  (sets sys.path)
from gov import dpdp, notices, policy
from gov.contracts import GUIDANCE_NOTICE

CFG = json.loads((Path(__file__).resolve().parents[2] / "config" / "policy.json").read_text(encoding="utf-8"))
BANNED = re.compile(r"legally compliant|fully compliant|guarantee|100% compliant", re.I)


class KeepPeriod(unittest.TestCase):
    def test_gst_period_matches_the_worked_example(self):
        # FY 2020-21: annual return due 31 Dec 2021, plus 72 months = 31 Dec 2027.
        self.assertEqual(policy.legal_hold_until("2020-04-01", CFG)["gst_until"], "2027-12-31")
        self.assertEqual(policy.legal_hold_until("2021-03-31", CFG)["gst_until"], "2027-12-31")
        self.assertEqual(policy.legal_hold_until("2021-04-01", CFG)["gst_until"], "2028-12-31")

    def test_keep_until_is_never_shorter_than_either_rule(self):
        for iso in ("2019-04-01", "2020-02-29", "2023-12-31", "2026-03-31", "2026-04-01"):
            r = policy.legal_hold_until(iso, CFG)
            self.assertGreaterEqual(r["keep_until"], r["gst_until"])
            self.assertGreaterEqual(r["keep_until"], r["floor_until"])

    def test_bad_date_raises(self):
        with self.assertRaises(ValueError):
            policy.legal_hold_until("not-a-date", CFG)

    def test_rule_8_3_is_a_year_from_the_transaction(self):
        self.assertEqual(policy.rule_8_3_until("2026-12-20", CFG), "2027-12-20")


class FixedNumbers(unittest.TestCase):
    def test_default_policy_is_valid(self):
        policy.validate_policy(CFG)

    def test_rejects_values_that_break_the_rules(self):
        for key, bad in (("retention", {"notice_hours": 47}), ("logs", {"min_retention_days": 364})):
            with self.assertRaises(ValueError, msg=key):
                policy.validate_policy({**CFG, key: bad})
        with self.assertRaises(ValueError):
            policy.validate_policy({**CFG, "grievance_response_days": 91})


class Minors(unittest.TestCase):
    NOW = datetime(2026, 12, 20)

    def test_analytics_barred_for_children_even_with_guardian(self):
        d = policy.decide({"dob": "2012-01-01", "guardian_verified": True}, "analytics", "granted", self.NOW)
        self.assertFalse(d["allow"])
        self.assertEqual(d["reason"], "minor_tracking_barred")

    def test_adult_analytics_and_guardian_marketing_unchanged(self):
        self.assertTrue(policy.decide({"dob": "1990-01-01"}, "analytics", "granted", self.NOW)["allow"])
        self.assertTrue(policy.decide({"dob": "2012-01-01", "guardian_verified": True}, "marketing_sms", "granted", self.NOW)["allow"])
        self.assertEqual(policy.decide({"dob": "2012-01-01"}, "marketing_sms", "granted", self.NOW)["reason"], "minor_no_guardian")


class Readiness(unittest.TestCase):
    def test_countdown_to_13_may_2027(self):
        r = dpdp.readiness(CFG, date(2026, 12, 20))
        self.assertEqual(r["deadline"], "2027-05-13")
        self.assertEqual(r["days_left"], 144)
        self.assertFalse(r["deadline_passed"])
        by = {t["date"]: t["in_force"] for t in r["timeline"]}
        self.assertEqual(by, {"2025-11-13": True, "2026-11-13": True, "2027-05-13": False})

    def test_on_and_after_the_date(self):
        r = dpdp.readiness(CFG, date(2027, 5, 13))
        self.assertTrue(r["deadline_passed"])
        self.assertEqual(r["days_left"], 0)
        self.assertTrue(all(x["in_force"] for x in r["rules"]))

    def test_rules_start_on_the_right_dates(self):
        by = {x["rule"]: x for x in dpdp.readiness(CFG, date(2026, 12, 20))["rules"]}
        self.assertTrue(by["4"]["in_force"])
        for k in ("3", "6", "7", "8(3)", "10", "14"):
            self.assertFalse(by[k]["in_force"], k)
            self.assertEqual(by[k]["in_force_from"], "2027-05-13")

    def test_known_gap_is_reported_and_counts_add_up(self):
        r = dpdp.readiness(CFG, date(2026, 12, 20))
        by = {x["rule"]: x for x in r["rules"]}
        self.assertEqual(by["8(3)"]["status"], "partial")      # locked store is built; key vault and counsel review remain
        off = dpdp.readiness({**CFG, "rule_8_3": {"mode": "off"}}, date(2026, 12, 20))
        self.assertEqual({x["rule"]: x for x in off["rules"]}["8(3)"]["status"], "gap")
        self.assertEqual(by["7"]["status"], "built")
        self.assertEqual(sum(r["counts"].values()), len(r["rules"]))

    def test_no_compliance_claim(self):
        text = json.dumps(dpdp.readiness(CFG, date(2026, 12, 20))).replace(GUIDANCE_NOTICE, "")
        self.assertIsNone(BANNED.search(text))


class BreachContents(unittest.TestCase):
    INC = {"id": "inc_1", "endpoint": "/api/customers/export", "actor": "svc_x", "fields": ["name", "phone"],
           "detected_at": "2026-12-20T10:00:00", "people_count": 12, "rules_fired": [{"rule": "R-EXPORT"}],
           "board_report_due": "2026-12-23T10:00:00", "table": "customers"}

    def test_board_draft_has_every_rule_7_2_item(self):
        d = notices.render_regulator_draft(self.INC, "privacy@shop.example")
        for k in ("nature_of_breach", "location_of_occurrence", "likely_consequences", "broad_facts_and_reasons", "measures_taken",
                  "findings_about_person_responsible", "remedial_measures_to_prevent_recurrence", "intimations_to_data_principals"):
            self.assertIn(k, d)
        self.assertEqual(d["intimations_to_data_principals"], {**d["intimations_to_data_principals"], "drafted": 12, "sent": 0})
        self.assertIn("without delay", d["board_intimation"]["step_1"].lower())
        self.assertIn("72 hours", d["board_intimation"]["step_2"])
        self.assertIn("Telling the Board", d["markdown"])

    def test_alert_covers_the_five_items_in_rule_7_1(self):
        person = {"user_id": "u1", "fields": ["name"], "first_name": "Ananya"}
        t = notices.render_alert(person, self.INC, "en", "privacy@shop.example")
        for needle in ("What happened", "Likely effect", "What we have done so far", "What you can do", "Who to contact"):
            self.assertIn(needle, t)
        for lang in ("hi", "kn"):
            self.assertNotIn("$", notices.render_alert(person, self.INC, lang, "c"))


class Rule3Notice(unittest.TestCase):
    def test_notice_itemises_data_purposes_withdrawal_rights_and_complaint(self):
        n = notices.consent_notice(CFG)
        self.assertEqual(len(n["purposes"]), 6)
        for p in n["purposes"]:
            self.assertTrue(p["data"] and p["why"])
        self.assertEqual({p["purpose"] for p in n["purposes"] if p["optional"]}, {"marketing_sms", "marketing_email", "analytics"})
        self.assertIn("Stop", n["withdraw"])
        self.assertIn(CFG["privacy_contact"], n["grievance"])
        self.assertIn("Data Protection Board", n["complaint"])
        self.assertLessEqual(n["grievance_days"], 90)
        self.assertIsNone(BANNED.search(json.dumps(n).replace(GUIDANCE_NOTICE, "")))


if __name__ == "__main__":
    unittest.main()
