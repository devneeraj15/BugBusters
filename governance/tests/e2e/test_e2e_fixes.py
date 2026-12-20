"""Regression tests for the findings of the five-agent QA round (docs/RCA.md)."""
import json
import os
import sqlite3
import sys
import unittest
from pathlib import Path
from unittest import mock

HERE = Path(__file__).resolve()
sys.path.insert(0, str(HERE.parent))  # reuse the server test base
sys.path.insert(0, str(HERE.parents[2]))

from test_e2e_governed import GovernedServerTestBase, _http  # noqa: E402
from gov import ledger  # noqa: E402
from gov.contracts import GUIDANCE_NOTICE  # noqa: E402

PIN = {"verified_by": "demo_pin"}


def _minor_id(runtime_root: Path) -> str:
    conn = sqlite3.connect(runtime_root / "shop.db")
    try:
        rows = conn.execute("SELECT id, dob FROM users WHERE dob > '2010-01-01' ORDER BY id").fetchall()
        return rows[0][0]
    finally:
        conn.close()


class TestStaticAndParams(GovernedServerTestBase):
    def test_dashboard_served_and_traversal_refused(self):  # F1 / S1
        import re as _re
        for path in ("/gov/", "/gov/index.html"):
            code, body, _ = _http(self.base + path)
            self.assertEqual(code, 200, path)
            self.assertTrue(body)
        assets = _re.findall(rb'(?:src|href)="(/gov/assets/[^"]+)"', _http(self.base + "/gov/")[1])
        self.assertTrue(assets, "index.html lists no built assets")
        for path in (a.decode() for a in assets):
            code, body, _ = _http(self.base + path)
            self.assertEqual(code, 200, path)
            self.assertTrue(body)
        for path in ("/gov/../run_governed.py", "/gov/%2e%2e/run_governed.py", "/fixtures/..%5cx.json",
                     "/gov/assets/..%2f..%2frun_governed.py", "/gov/assets/%2e%2e%5crun_governed.py", "/gov/assets/index.html"):
            code, _, _ = _http(self.base + path)
            self.assertEqual(code, 404, path)

    def test_bad_query_params_return_400_not_dropped_connection(self):  # F3 / S4
        for path in ("/gov/api/ledger?limit=abc", "/gov/api/outbox?limit=abc", "/gov/api/ledger?limit=-5"):
            code, body = self.get_json(path)
            self.assertEqual(code, 400, path)
            self.assertIn("error", body)

    def test_guidance_notice_on_data_responses(self):  # S2
        for path in ("/gov/api/consent/user_402", "/gov/api/lineage/user_402",
                     "/gov/api/ledger", "/gov/api/incidents"):
            code, body = self.get_json(path)
            self.assertEqual(code, 200, path)
            self.assertEqual(body["guidance"], GUIDANCE_NOTICE, path)

    def test_oversize_body_and_bad_trigger_rejected(self):  # S5 / F7
        code, _ = self.post_json("/gov/api/consent/user_402", {"pad": "x" * (70 * 1024), **PIN})
        self.assertEqual(code, 400)
        code, body = self.post_json("/gov/api/erasure/user_402", {"trigger": "retention_expiry", **PIN})
        self.assertEqual(code, 400)
        self.assertEqual(body["allowed"], ["on_demand"])

    def test_default_bind_is_loopback(self):  # S6
        import inspect
        import run_governed
        self.assertEqual(inspect.signature(run_governed.create_server).parameters["host"].default, "127.0.0.1")


class TestLedgerIntegrity(GovernedServerTestBase):
    def test_column_tamper_is_detected(self):  # F1 (blocker)
        self.post_json("/gov/api/consent/user_402", {"purpose": "marketing_sms", "action": "grant", **PIN})
        self.post_json("/gov/api/consent/user_402", {"purpose": "marketing_sms", "action": "withdraw", **PIN})
        conn = sqlite3.connect(self.gov_db)
        conn.row_factory = sqlite3.Row
        rows = [dict(r) for r in conn.execute("SELECT * FROM ledger ORDER BY seq")]
        conn.close()
        self.assertTrue(ledger.verify(rows)["ok"])
        for column, value in (("actor", "attacker"), ("type", "consent.granted"), ("subject_ref", "forged")):
            tampered = [dict(r) for r in rows]
            tampered[1][column] = value
            res = ledger.verify(tampered)
            self.assertFalse(res["ok"], column)
            self.assertEqual(res["broken_at"], tampered[1]["seq"], column)

    def test_blocked_send_does_not_store_raw_user_id(self):  # F2
        code, _ = self.post_json("/api/marketing/send/user_402")
        self.assertEqual(code, 403)
        _, led = self.get_json("/gov/api/ledger")
        self.assertNotIn("user_402", json.dumps(led["events"]))


class TestConsentGuards(GovernedServerTestBase):
    def test_guardian_cannot_be_self_declared_and_actor_is_fixed(self):  # F4 / B1 / B2
        minor = _minor_id(self.runtime_root)
        body = {"purpose": "marketing_sms", "action": "grant", "actor": "staff_1",
                "guardian_verified": True, **PIN}
        self.post_json(f"/gov/api/consent/{minor}", body, headers={"X-Actor": "staff_1"})
        code, res = self.post_json(f"/api/marketing/send/{minor}")
        self.assertEqual((code, res["reason"]), (403, "minor_no_guardian"))
        _, led = self.get_json("/gov/api/ledger")
        self.assertEqual({e["actor"] for e in led["events"] if e["type"].startswith("consent.")}, {"data_principal"})
        # the guardian route is a separate PIN
        self.post_json(f"/gov/api/consent/{minor}", {**body, "guardian_pin": "demo_guardian_pin"})
        code, _ = self.post_json(f"/api/marketing/send/{minor}")
        self.assertEqual(code, 200)


class TestErasureRobustness(GovernedServerTestBase):
    def _cm(self):
        return self.httpd.consentmesh

    def test_second_erasure_is_refused_with_existing_certificate(self):  # F4 (erasure)
        c1, first = self.post_json("/gov/api/erasure/user_402", {"trigger": "on_demand", **PIN})
        self.assertEqual(c1, 200)
        c2, again = self.post_json("/gov/api/erasure/user_402", {"trigger": "on_demand", **PIN})
        self.assertEqual(c2, 409)
        self.assertEqual(again["error"], "already_erased")
        self.assertEqual(again["cert_id"], first["cert_id"])
        _, er = self.get_json("/gov/api/erasure")
        self.assertEqual(len(er["requests"]), 1)

    def test_erasure_removes_drafted_alerts_for_the_person(self):  # S3
        self.post_json("/gov/api/clock", {"set": "2026-11-20T18:00:00", **PIN})
        _http(self.base + "/api/admin/export?table=users", headers={"X-Actor": "staff_9"})
        ref = self._cm()["store"].subject_ref("user_402")
        _, box = self.get_json("/gov/api/outbox?kind=breach_alert")
        self.assertTrue(any(m["subject_ref"] == ref for m in box))
        self.post_json("/gov/api/erasure/user_402", {"trigger": "on_demand", **PIN})
        _, box = self.get_json("/gov/api/outbox")
        self.assertFalse(any(m["subject_ref"] == ref for m in box))
        self.assertTrue(any(m["subject_ref"] != ref for m in box))  # other people's alerts stay
        _, led = self.get_json("/gov/api/ledger")
        self.assertIn("erasure.completed", [e["type"] for e in led["events"]])

    def test_scan_failure_returns_json_500_and_changes_nothing(self):  # F3 (erasure)
        cache = self.runtime_root / "data" / "cache" / "session_cache.json"
        before = cache.read_bytes()
        cache.write_bytes(b"{ not json")
        broken = cache.read_bytes()
        code, body = self.post_json("/gov/api/erasure/user_402", {"trigger": "on_demand", **PIN})
        self.assertEqual(code, 500)
        self.assertEqual(body["error"], "erasure_failed")
        self.assertEqual(cache.read_bytes(), broken)
        _, er = self.get_json("/gov/api/erasure")
        self.assertEqual(er["requests"][0]["status"], "rolled_back")
        cache.write_bytes(before)

    def test_failed_rollback_is_still_recorded_and_leaves_no_temp_copy(self):  # F1 / F2 (erasure)
        orch = self._cm()["orchestrator"]

        def boom():
            raise RuntimeError("injected fault")

        with mock.patch("gov.orchestrator.os.replace", side_effect=PermissionError("locked")):
            with self.assertRaises(RuntimeError):
                orch.erase("user_402", fault_injector=boom)
        _, er = self.get_json("/gov/api/erasure")
        self.assertEqual(er["requests"][0]["status"], "rolled_back")
        _, led = self.get_json("/gov/api/ledger")
        failed = [e for e in led["events"] if e["type"] == "erasure.failed"]
        self.assertEqual(len(failed), 1)
        self.assertIn("ROLLBACK INCOMPLETE", failed[0]["details"]["error"])
        leftovers = [p for p in self.runtime_root.rglob("*.restore.tmp")]
        self.assertEqual(leftovers, [])


class TestRetentionOrder(GovernedServerTestBase):
    def test_notice_then_48_hours_then_erasure(self):  # F2 (blocker)
        # Past the erase date with no notice yet: the old code sent the notice and erased in one call.
        self.post_json("/gov/api/clock", {"set": "2027-11-07T00:00:00", **PIN})
        _, r1 = self.post_json("/gov/api/retention/run", {"user_id": "user_402", **PIN})
        self.assertEqual((r1["notices_sent"], r1["erased"]), (1, 0))
        _, box = self.get_json("/gov/api/outbox?kind=retention_notice")
        self.assertIn("2027-11-09", box[0]["body"])  # a late notice moves the erase date out
        self.post_json("/gov/api/clock", {"advance_hours": 24, **PIN})
        _, r2 = self.post_json("/gov/api/retention/run", {"user_id": "user_402", **PIN})
        self.assertEqual(r2["erased"], 0)
        self.post_json("/gov/api/clock", {"advance_hours": 25, **PIN})  # now 49 h after the notice
        _, r3 = self.post_json("/gov/api/retention/run", {"user_id": "user_402", **PIN})
        self.assertEqual(r3["erased"], 1)

    def test_unscoped_run_and_unpinned_clock_are_refused(self):  # F3 / S5
        self.post_json("/gov/api/clock", {"set": "2027-11-10T00:00:00", **PIN})
        code, body = self.post_json("/gov/api/retention/run", PIN)
        self.assertEqual((code, body["error"]), (400, "scope_required"))
        code, _ = self.post_json("/gov/api/retention/run", {"user_id": "user_402"})
        self.assertEqual(code, 403)
        code, _ = self.post_json("/gov/api/clock", {"advance_days": 400})
        self.assertEqual(code, 403)
        _, q = self.get_json("/gov/api/retention/queue")
        self.assertEqual(q["due_erasures"], [])  # nobody has been given notice yet


class TestBreachNoise(GovernedServerTestBase):
    def test_empty_read_is_not_an_incident_and_repeat_export_is_one_incident(self):  # F4 / F5
        self.post_json("/gov/api/clock", {"set": "2026-11-21T03:00:00", **PIN})  # Saturday night
        _http(self.base + "/api/users/user_5")  # no such user, unknown actor, off hours
        _, inc = self.get_json("/gov/api/incidents")
        self.assertEqual(inc["incidents"], [])
        for _ in range(3):
            _http(self.base + "/api/admin/export?table=users", headers={"X-Actor": "staff_9"})
        _, inc = self.get_json("/gov/api/incidents")
        self.assertEqual(len(inc["incidents"]), 1)
        _, box = self.get_json("/gov/api/outbox?kind=breach_alert")
        self.assertEqual(len(box), 500)

    def test_repeat_export_still_blocked_when_enforced(self):  # guard against the dedupe hiding enforcement
        with mock.patch.dict(os.environ, {"ENFORCE_EXPORT_BLOCK": "1"}):
            for _ in range(2):
                code, body, _ = _http(self.base + "/api/admin/export?table=users", headers={"X-Actor": "staff_9"})
                self.assertEqual(code, 403)

    def test_alert_and_draft_claims_are_true(self):  # F6 / dashboard F2, F5
        self.post_json("/gov/api/clock", {"set": "2026-11-20T18:00:00", **PIN})
        _http(self.base + "/api/admin/export?table=users", headers={"X-Actor": "staff_9"})
        _, inc = self.get_json("/gov/api/incidents")
        iid = inc["incidents"][0]["id"]
        _, alert = self.get_json(f"/gov/api/incidents/{iid}/alerts?lang=kn&user=user_402")
        self.assertTrue({"en", "hi", "kn", "text"} <= set(alert))
        _, draft = self.get_json(f"/gov/api/incidents/{iid}/regulator-draft")
        self.assertIn("72-hour", draft["countdown"])
        self.assertNotIn("flagged for review", json.dumps(draft))
        _, led = self.get_json("/gov/api/ledger")
        drafted = [e for e in led["events"] if e["type"] == "incident.alerts_drafted"][0]
        self.assertEqual(drafted["details"]["stored_langs"], ["en"])


if __name__ == "__main__":
    unittest.main()
