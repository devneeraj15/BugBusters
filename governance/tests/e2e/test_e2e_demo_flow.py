"""Demo-flow alignment: one-time code, ETA/duration, mock SMS provider with retry, plain-words summary, tax-records panel."""
import json
import sqlite3
import sys
import unittest
from pathlib import Path

HERE = Path(__file__).resolve()
sys.path.insert(0, str(HERE.parent))
sys.path.insert(0, str(HERE.parents[2]))

from test_e2e_governed import GovernedServerTestBase  # noqa: E402
from gov.contracts import GUIDANCE_NOTICE  # noqa: E402

PIN = {"verified_by": "demo_pin"}
UID = "user_402"


def _allow_and_send(t):
    code, _ = t.post_json("/gov/api/consent/" + UID, {"purpose": "marketing_sms", "action": "grant", **PIN})
    t.assertEqual(code, 200)
    code, _ = t.post_json("/api/marketing/send/" + UID)
    t.assertEqual(code, 200)


class TestOneTimeCode(GovernedServerTestBase):
    def test_erasure_needs_pin_or_valid_single_use_code(self):
        code, _ = self.post_json("/gov/api/erasure/" + UID, {"trigger": "on_demand"})
        self.assertEqual(code, 403)
        code, _ = self.post_json("/gov/api/erasure/" + UID, {"trigger": "on_demand", "otp": "000000"})
        self.assertEqual(code, 403)
        code, o = self.post_json("/gov/api/otp/request", {"user_id": UID})
        self.assertEqual(code, 200)
        self.assertRegex(o["demo_code"], r"^\d{6}$")
        self.assertIn("no SMS is sent", o["note"])
        wrong = "%06d" % ((int(o["demo_code"]) + 1) % 10 ** 6)
        code, _ = self.post_json("/gov/api/erasure/" + UID, {"trigger": "on_demand", "otp": wrong})
        self.assertEqual(code, 403)
        code, res = self.post_json("/gov/api/erasure/" + UID, {"trigger": "on_demand", "otp": o["demo_code"]})
        self.assertEqual(code, 200, res)
        self.assertIn("duration_ms", res)
        # single use: the same code cannot start another erasure (also refused as already erased)
        code, _ = self.post_json("/gov/api/erasure/user_001", {"trigger": "on_demand", "otp": o["demo_code"]})
        self.assertEqual(code, 403)

    def test_code_expires_after_five_wrong_tries(self):
        code, o = self.post_json("/gov/api/otp/request", {"user_id": UID})
        wrong = "%06d" % ((int(o["demo_code"]) + 1) % 10 ** 6)
        for _ in range(5):
            self.post_json("/gov/api/erasure/" + UID, {"trigger": "on_demand", "otp": wrong})
        code, _ = self.post_json("/gov/api/erasure/" + UID, {"trigger": "on_demand", "otp": o["demo_code"]})
        self.assertEqual(code, 403)

    def test_code_request_for_unknown_user(self):
        code, _ = self.post_json("/gov/api/otp/request", {"user_id": "user_999999"})
        self.assertEqual(code, 404)


class TestMockProviderAndRetry(GovernedServerTestBase):
    def test_provider_failure_keeps_local_erasure_and_retry_clears_it(self):
        _allow_and_send(self)
        code, lin = self.get_json("/gov/api/lineage/" + UID)
        row = [r for r in lin["summary"] if r["layer"] == "third_party"][0]
        self.assertEqual(row["found"], 1)
        code, f = self.post_json("/gov/api/demo/vendor-fault", {"fail_next": 1})
        self.assertEqual(code, 403)            # needs the PIN
        code, f = self.post_json("/gov/api/demo/vendor-fault", {"fail_next": 1, **PIN})
        self.assertEqual((code, f["fail_next"]), (200, 1))

        code, res = self.post_json("/gov/api/erasure/" + UID, {"trigger": "on_demand", **PIN})
        self.assertEqual(code, 200, res)
        self.assertEqual(res["status"], "completed")            # local erasure is done and signed
        self.assertEqual(res["vendor"]["status"], "pending")
        self.assertEqual(res["vendor"]["attempts"], 1)
        self.assertEqual(res["vendor"]["provider_holds"], 1)    # the provider still holds the contact
        code, reqs = self.get_json("/gov/api/erasure")
        self.assertEqual(reqs["requests"][0]["vendor_status"], "pending")

        code, r2 = self.post_json("/gov/api/erasure/" + UID + "/vendor-retry", PIN)
        self.assertEqual((code, r2["status"], r2["provider_holds"]), (200, "acknowledged", 0))
        code, again = self.post_json("/gov/api/erasure/" + UID + "/vendor-retry", PIN)
        self.assertEqual(again["status"], "acknowledged")
        self.assertEqual(again["attempts"], 2)                  # a repeat call changes nothing

        code, led = self.get_json("/gov/api/ledger?subject=" + UID + "&limit=100")
        types = [e["type"] for e in led["events"]]
        for t in ("vendor.deletion_requested", "vendor.deletion_pending", "vendor.deletion_acknowledged"):
            self.assertIn(t, types)
        self.assertTrue(self.get_json("/gov/api/ledger/verify")[1]["ok"])
        self.assertNotIn(UID, json.dumps(led["events"]))        # still no raw user id in the log

    def test_no_contact_means_provider_status_none(self):
        code, res = self.post_json("/gov/api/erasure/" + UID, {"trigger": "on_demand", **PIN})
        self.assertEqual(res["vendor"]["status"], "none")

    def test_provider_failure_does_not_block_the_other_places(self):
        _allow_and_send(self)
        self.post_json("/gov/api/demo/vendor-fault", {"fail_next": 3, **PIN})
        code, res = self.post_json("/gov/api/erasure/" + UID, {"trigger": "on_demand", **PIN})
        self.assertEqual(res["vendor"]["status"], "pending")
        code, lin = self.get_json("/gov/api/lineage/" + UID)
        local = [r for r in lin["summary"] if r["layer"] != "third_party" and r["action"] != "retain"]
        self.assertTrue(all(r["found"] == 0 for r in local))
        code, r2 = self.post_json("/gov/api/erasure/" + UID + "/vendor-retry", PIN)
        self.assertEqual((r2["status"], r2["attempts"]), ("pending", 2))
        self.assertGreater(len(r2["next_retry_at"]), 10)


class TestSummaryAndLegalHold(GovernedServerTestBase):
    def test_summary_in_three_languages_without_personal_values(self):
        conn = sqlite3.connect(self.runtime_root / "shop.db")
        name, phone, email = conn.execute("SELECT name, phone, email FROM users WHERE id=?", (UID,)).fetchone()
        conn.close()
        _allow_and_send(self)
        code, res = self.post_json("/gov/api/erasure/" + UID, {"trigger": "on_demand", **PIN})
        rid = res["request_id"]
        for lang in ("en", "hi", "kn"):
            code, s = self.get_json("/gov/api/erasure/%s/summary?lang=%s" % (rid, lang))
            self.assertEqual(code, 200)
            for secret in (name, phone, email):
                self.assertNotIn(secret, s["text"])
            self.assertIn("8", s["text"])                       # the keep period appears
            self.assertIn(GUIDANCE_NOTICE, s["text"])            # the guidance line is appended in every language
        code, s = self.get_json("/gov/api/erasure/%s/summary?lang=en" % rid)
        self.assertIn("deleted", s["text"].lower())
        self.assertNotIn("legally compliant", s["text"].replace(GUIDANCE_NOTICE, ""))   # only the guidance line may say it
        self.assertEqual(self.get_json("/gov/api/erasure/%s/summary?lang=xx" % rid)[0], 400)
        self.assertEqual(self.get_json("/gov/api/erasure/req_nope/summary?lang=en")[0], 404)

    def test_legal_hold_lists_kept_orders_without_personal_fields(self):
        code, before = self.get_json("/gov/api/legal-hold/" + UID)
        self.assertEqual(code, 200)
        self.assertEqual(before["count"], 5)
        self.post_json("/gov/api/erasure/" + UID, {"trigger": "on_demand", **PIN})
        code, after = self.get_json("/gov/api/legal-hold/" + UID)
        self.assertEqual((after["count"], after["total"]), (before["count"], before["total"]))   # nothing lost
        self.assertEqual(set(after["orders"][0]), {"id", "item", "amount", "status", "created_at", "keep_until", "gst_minimum_until", "rule_8_3_personal_data_until"})
        self.assertEqual(after["orders"][0]["keep_until"][5:], after["orders"][0]["created_at"][5:10])
        self.assertEqual(int(after["orders"][0]["keep_until"][:4]) - int(after["orders"][0]["created_at"][:4]), 8)
        self.assertEqual(self.get_json("/gov/api/legal-hold/user_999999")[0], 404)


if __name__ == "__main__":
    unittest.main()
