"""DPDP alignment over the live API: readiness countdown, draft notice, keep-period panel."""
import sys
import unittest
from pathlib import Path

HERE = Path(__file__).resolve()
sys.path.insert(0, str(HERE.parent))
sys.path.insert(0, str(HERE.parents[2]))

from test_e2e_governed import GovernedServerTestBase  # noqa: E402
from gov.contracts import GUIDANCE_NOTICE  # noqa: E402

UID = "user_402"


class TestDpdpApi(GovernedServerTestBase):
    def test_readiness_counts_down_to_may_2027(self):
        code, r = self.get_json("/gov/api/dpdp-readiness?as_of=2026-12-20")
        self.assertEqual(code, 200)
        self.assertEqual((r["deadline"], r["days_left"], r["deadline_passed"]), ("2027-05-13", 144, False))
        self.assertIn(GUIDANCE_NOTICE, r["guidance"])
        code, r = self.get_json("/gov/api/dpdp-readiness?as_of=2027-05-13")
        self.assertTrue(r["deadline_passed"])
        code, r = self.get_json("/gov/api/dpdp-readiness")          # today
        self.assertEqual(code, 200)
        self.assertIsInstance(r["days_left"], int)

    def test_readiness_rejects_a_bad_date(self):
        code, _ = self.get_json("/gov/api/dpdp-readiness?as_of=tomorrow")
        self.assertEqual(code, 400)

    def test_draft_notice(self):
        code, n = self.get_json("/gov/api/notice")
        self.assertEqual(code, 200)
        self.assertEqual(len(n["purposes"]), 6)
        self.assertIn("DRAFT", n["status"])

    def test_keep_period_panel_shows_gst_and_rule_8_3_dates(self):
        code, h = self.get_json("/gov/api/legal-hold/" + UID)
        self.assertEqual(code, 200)
        self.assertEqual(h["gst_months"], 72)
        self.assertEqual(h["logs"]["rule_8_3_from"], "2027-05-13")
        self.assertGreaterEqual(h["logs"]["min_days"], 365)
        self.assertTrue(h["orders"])
        for o in h["orders"]:
            self.assertGreaterEqual(o["keep_until"], o["gst_minimum_until"])
            self.assertGreater(o["rule_8_3_personal_data_until"], o["created_at"][:10])


if __name__ == "__main__":
    unittest.main()
