import json
import sqlite3
import unittest
import _helpers as h
from gov import breach_rules, certificate, erasure, ledger, lineage, notices
from gov.contracts import GUIDANCE_NOTICE, NOT_COVERED
from gov.identity import contains_pii

CFG = h.policy()["breach"]


def event(actor, endpoint, rows, ts, uids=()):
    return {"ts": ts, "actor": actor, "endpoint": endpoint, "table": "users", "rows": rows,
            "user_ids": list(uids), "fields": []}


class BreachTests(unittest.TestCase):
    def setUp(self):
        self.root = h.temp_seed()
        with open(self.root / "logs/access.log", encoding="utf-8") as fh:
            self.base = breach_rules.baseline(fh)

    def tearDown(self):
        h.cleanup(self.root)

    def test_baseline_learns_staff_1_to_4(self):
        self.assertEqual(self.base["actors"], ["staff_1", "staff_2", "staff_3", "staff_4"])

    def test_normal_staff_read_is_not_an_incident(self):
        r = breach_rules.evaluate(event("staff_1", "/api/users/user_5", 1, "2026-11-13T10:00:00", ["user_5"]),
                                  self.base, [], CFG)
        self.assertFalse(r["is_incident"])
        self.assertEqual(r["fired"], [])

    def test_export_by_staff_9_is_an_incident(self):
        r = breach_rules.evaluate(event("staff_9", "/api/admin/export?table=users", 500, "2026-11-20T18:00:00"),
                                  self.base, [], CFG)
        rules = {f["rule"] for f in r["fired"]}
        self.assertEqual(rules, {"R-EXPORT", "R-BULK", "R-NEWACTOR", "R-OFFHOURS"})
        self.assertTrue(r["is_incident"])
        self.assertEqual(r["severity"], "high")

    def test_slow_scraping_trips_velocity_rule(self):
        window = [event("staff_2", "/api/users/u", 1, "2026-11-13T10:%02d:00" % m, ["user_%d" % m]) for m in range(0, 9)]
        many = [event("staff_2", "/api/users/u", 1, "2026-11-13T10:05:00", ["u_%d" % i]) for i in range(35)]
        r = breach_rules.evaluate(event("staff_2", "/api/users/u", 1, "2026-11-13T10:06:00", ["x"]), self.base, many, CFG)
        self.assertIn("R-VELOCITY", {f["rule"] for f in r["fired"]})
        r2 = breach_rules.evaluate(event("staff_2", "/api/users/u", 1, "2026-11-13T10:06:00", ["x"]), self.base, window, CFG)
        self.assertNotIn("R-VELOCITY", {f["rule"] for f in r2["fired"]})

    def _export_incident(self, table="users"):
        c = sqlite3.connect(self.root / "shop.db")
        c.row_factory = sqlite3.Row
        rows = [dict(r) for r in c.execute("select * from %s" % table)]
        c.close()
        ev = event("staff_9", "/api/admin/export?table=%s" % table, len(rows), "2026-11-20T18:00:00")
        res = breach_rules.evaluate(ev, self.base, [], CFG)
        return breach_rules.build_incident(ev, rows, table, res, "2026-11-20T18:00:00"), rows

    def test_incident_lists_500_people_and_7_fields(self):
        inc, _ = self._export_incident()
        self.assertEqual(inc["people_count"], 500)
        self.assertEqual(len(inc["fields"]), 7)
        self.assertEqual(inc["board_report_due"], "2026-11-23T18:00:00")

    def test_ticket_free_text_identifiers_are_scoped_per_person(self):
        inc, _ = self._export_incident("tickets")
        p = {x["user_id"]: x["fields"] for x in inc["people"]}
        self.assertIn("email (inside ticket text)", p["user_402"])
        self.assertEqual(p["user_402"].count("message"), 1)

    def test_alert_and_regulator_draft(self):
        inc, _ = self._export_incident()
        person = next(x for x in inc["people"] if x["user_id"] == "user_402")
        person = {**person, "first_name": "Ananya"}
        for lang in ("en", "hi", "kn"):
            text = notices.render_alert(person, inc, lang, "privacy@shop.example")
            self.assertIn("Ananya", text)
            self.assertIn(GUIDANCE_NOTICE, text)
            self.assertNotIn("$", text)
        draft = notices.render_regulator_draft(inc, "privacy@shop.example")
        self.assertEqual(draft["stamp"], "DRAFT - GUIDANCE ONLY")
        self.assertEqual(draft["number_of_people_affected"], 500)
        self.assertIn("72 hours", draft["markdown"])

    def test_retention_notice_renders(self):
        t = notices.render_retention_notice({"first_name": "Ananya"}, "2025-11-04", "2027-11-06", 48, "en", "x@y")
        self.assertIn("48 hours", t)
        self.assertIn("2027-11-06", t)


class CertificateTests(unittest.TestCase):
    def setUp(self):
        self.root = h.temp_seed()
        self.dm = h.datamap()
        self.ids = h.ids_for(self.root)
        scan = lineage.scan(self.root, self.ids, self.dm)
        self.result = {"request_id": "req_1", "subject_ref": ledger.subject_ref(b"k", "user_402"),
                       "trigger": "on_demand", "requested_at": "2026-12-20T10:00:00", "completed_at": "2026-12-20T10:00:03",
                       "findings_before": scan["findings"], "remaining_after": {}, "file_hashes": {},
                       "integrity_checks": {"orphans": 0, "sums_unchanged": True}, "ledger_head_hash": "a" * 64}
        self.keys = certificate.generate_keypair()

    def tearDown(self):
        h.cleanup(self.root)

    def test_certificate_has_no_personal_data_and_verifies(self):
        body = certificate.build(self.result, self.dm, self.ids)
        self.assertEqual(contains_pii(body, self.ids), [])
        sig = certificate.sign(body, self.keys["private"])
        self.assertTrue(certificate.verify(body, sig, self.keys["public"]))
        self.assertEqual(body["not_covered"], NOT_COVERED)
        self.assertEqual(sum(r["found"] for r in body["locations"]), 25)

    def test_tampered_certificate_fails(self):
        body = certificate.build(self.result, self.dm, self.ids)
        sig = certificate.sign(body, self.keys["private"])
        body["locations"][0]["found"] = 0
        self.assertFalse(certificate.verify(body, sig, self.keys["public"]))

    def test_build_refuses_to_include_personal_data(self):
        self.result["trigger"] = "ananya.kulkarni402@example.com"
        with self.assertRaises(ValueError):
            certificate.build(self.result, self.dm, self.ids)

    def test_html_carries_guidance_and_not_covered(self):
        body = certificate.build(self.result, self.dm, self.ids)
        html = certificate.to_html(body, certificate.sign(body, self.keys["private"]), self.keys["public"])
        self.assertIn("Guidance only", html)
        self.assertIn("Not covered", html)


if __name__ == "__main__":
    unittest.main()
