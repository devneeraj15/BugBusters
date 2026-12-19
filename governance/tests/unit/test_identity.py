import unittest
import _helpers  # noqa: F401
from gov.identity import PHONE_RE, contains_pii, normalise_phone, redact_text, text_matches

IDS = {"user_id": "user_402", "email": "ananya.kulkarni402@example.com", "phone": "9999912402",
       "name": "Ananya Kulkarni", "address": "12, 4th Cross, Hubballi"}


class IdentityTests(unittest.TestCase):
    def test_all_real_phone_formats_normalise_the_same(self):
        for f in ["9999912402", "+91 99999 12402", "099999-12402", "+91-9999912402"]:
            self.assertEqual(normalise_phone(f), "9999912402", f)

    def test_neighbour_number_does_not_match(self):
        self.assertNotIn("phone", text_matches("phone=9999910402", IDS))
        self.assertEqual(normalise_phone("12345"), None)

    def test_ip_addresses_are_not_phones(self):
        self.assertIsNone(PHONE_RE.search("ip=10.142.124.23"))

    def test_user_id_needs_a_whole_token(self):
        self.assertIn("user_id", text_matches("user=user_402 ip=1", IDS))
        self.assertNotIn("user_id", text_matches("user=user_4021", IDS))

    def test_redact_removes_all_contact_details(self):
        line = "order=853 user=user_402 name=Ananya Kulkarni phone=+91 99999 12402 email=ANANYA.KULKARNI402@example.com"
        out = redact_text(line, IDS)
        self.assertEqual(contains_pii(out, {k: v for k, v in IDS.items() if k != "user_id"}), [])
        self.assertIn("user_402", out)

    def test_other_persons_phone_is_untouched(self):
        self.assertIn("9999910402", redact_text("phone=9999910402", IDS))


if __name__ == "__main__":
    unittest.main()
