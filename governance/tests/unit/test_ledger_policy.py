import unittest
from datetime import datetime
import _helpers  # noqa: F401
from gov import ledger, policy


def chain(n=4):
    rows, prev = [], ledger.GENESIS
    for i in range(1, n + 1):
        ev = ledger.make_event(prev, i, "2026-12-20T10:00:0%d+05:30" % i, "2026-12-20T10:00:0%d" % i,
                               "consent.granted", "data_principal", "ref%d" % i, "marketing_sms", {"n": i})
        rows.append(ev)
        prev = ev["hash"]
    return rows


class LedgerTests(unittest.TestCase):
    def test_clean_chain_verifies(self):
        r = ledger.verify(chain())
        self.assertTrue(r["ok"])
        self.assertEqual(r["length"], 4)
        self.assertIsNone(r["broken_at"])

    def test_edit_is_detected_at_the_right_row(self):
        rows = chain()
        rows[1]["payload_json"] = rows[1]["payload_json"].replace("marketing_sms", "analytics")
        self.assertEqual(ledger.verify(rows)["broken_at"], 2)

    def test_deleted_row_is_detected(self):
        rows = chain()
        del rows[1]
        self.assertFalse(ledger.verify(rows)["ok"])

    def test_subject_ref_hides_the_user_id(self):
        ref = ledger.subject_ref(b"secret", "user_402")
        self.assertNotIn("402", ref)
        self.assertEqual(ref, ledger.subject_ref(b"secret", "user_402"))
        self.assertNotEqual(ref, ledger.subject_ref(b"other", "user_402"))


class PolicyTests(unittest.TestCase):
    NOW = datetime(2026, 12, 20, 12, 0)
    ADULT = {"dob": "1998-06-14"}

    def test_default_is_blocked(self):
        d = policy.decide(self.ADULT, "marketing_sms", "not_recorded", self.NOW)
        self.assertEqual((d["allow"], d["reason"]), (False, "not_recorded"))

    def test_grant_allows_withdraw_blocks(self):
        self.assertTrue(policy.decide(self.ADULT, "marketing_sms", "granted", self.NOW)["allow"])
        d = policy.decide(self.ADULT, "marketing_sms", "withdrawn", self.NOW)
        self.assertEqual(d["reason"], "consent_withdrawn")

    def test_minor_needs_guardian(self):
        minor = {"dob": "2012-01-01"}
        self.assertEqual(policy.decide(minor, "marketing_sms", "granted", self.NOW)["reason"], "minor_no_guardian")
        minor["guardian_verified"] = True
        self.assertTrue(policy.decide(minor, "marketing_sms", "granted", self.NOW)["allow"])

    def test_service_purposes_are_not_toggles(self):
        self.assertEqual(policy.decide(self.ADULT, "order_fulfilment", "withdrawn", self.NOW)["reason"],
                         "needed_for_service")

    def test_unknown_purpose_denied(self):
        self.assertFalse(policy.decide(self.ADULT, "selling_data", "granted", self.NOW)["allow"])


if __name__ == "__main__":
    unittest.main()
