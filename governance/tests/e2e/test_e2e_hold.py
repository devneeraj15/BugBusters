"""Rule 8(3) locked store: sealed on erasure, unreadable by services, deleted on schedule, nothing left after a failure."""
import json
import shutil
import sqlite3
import sys
import tempfile
import unittest
from pathlib import Path

HERE = Path(__file__).resolve()
sys.path.insert(0, str(HERE.parent))
sys.path.insert(0, str(HERE.parents[2]))

from test_e2e_governed import GovernedServerTestBase  # noqa: E402
from test_p1_components import SEED_SRC  # noqa: E402
from gov.orchestrator import Orchestrator  # noqa: E402
from gov.store import Store, load_datamap, load_policy  # noqa: E402

PIN = {"verified_by": "demo_pin"}
UID = "user_402"


class TestLockedStore(GovernedServerTestBase):
    def _prep(self, rule83="auto"):
        code, _ = self.post_json("/gov/api/clock", {"set": "2026-12-20T10:00:00", **PIN})
        self.assertEqual(code, 200)
        if rule83 != "auto":
            code, st = self.post_json("/gov/api/demo/rule-8-3", {"mode": rule83, **PIN})
            self.assertEqual((code, st["active"]), (200, rule83 == "on"))

    def _originals(self):
        c = sqlite3.connect(self.runtime_root / "shop.db")
        try:
            return c.execute("SELECT name, phone FROM users WHERE id=?", (UID,)).fetchone()
        finally:
            c.close()

    def _erase(self):
        code, res = self.post_json("/gov/api/erasure/" + UID, {"trigger": "on_demand", **PIN})
        self.assertEqual(code, 200, res)
        return res

    def test_before_the_start_date_erasure_holds_nothing(self):
        self._prep()
        code, h = self.get_json("/gov/api/hold/" + UID)
        self.assertFalse(h["rule_8_3"]["active"])
        res = self._erase()
        self.assertIsNone(res["hold"])
        self.assertNotIn("rule_8_3_hold", res["certificate"]["body"] if "body" in res["certificate"] else res["certificate"])
        self.assertFalse((self.tmp / "hold").exists() and any((self.tmp / "hold").iterdir()))

    def test_auto_switches_on_at_the_start_date(self):
        code, _ = self.post_json("/gov/api/clock", {"set": "2027-05-13T09:00:00", **PIN})
        code, h = self.get_json("/gov/api/hold/" + UID)
        self.assertTrue(h["rule_8_3"]["active"])

    def test_full_lifecycle_seal_verify_wait_purge(self):
        self._prep("on")
        name, phone = self._originals()
        self.assertTrue(name and phone)
        res = self._erase()
        hold = res["hold"]
        self.assertGreater(hold["items"], 0)
        self.assertIn("db", hold["categories"])
        self.assertIn("log", hold["categories"])
        # removed from every working system now
        name2, phone2 = self._originals()
        self.assertNotEqual(name2, name)
        self.assertIsNone(phone2)
        # sealed: encrypted file, key kept apart, nothing readable in either
        blob = (self.tmp / "hold" / (hold["hold_id"] + ".bin")).read_bytes()
        key_path = self.keys_dir / "hold" / (hold["hold_id"] + ".key")
        self.assertTrue(key_path.exists())
        for secret in (name, phone, phone.replace("+91 ", "")):
            self.assertNotIn(secret.encode("utf-8"), blob)
        # status API shows counts and integrity, never values
        code, h = self.get_json("/gov/api/hold/" + UID)
        row = h["holds"][0]
        self.assertEqual((row["status"], row["integrity_ok"], row["items_remaining"]), ("held", True, hold["items"]))
        self.assertNotIn(phone, json.dumps(h))
        self.assertNotIn(name, json.dumps(h))
        # the plain-words message says so, in every language
        code, s = self.get_json("/gov/api/erasure/%s/summary?lang=en" % res["request_id"])
        self.assertIn("Locked for a year", s["text"])
        self.assertIn("removed from our working systems", s["text"])
        self.assertNotIn(phone, s["text"])
        for lang in ("hi", "kn"):
            code, s2 = self.get_json("/gov/api/erasure/%s/summary?lang=%s" % (res["request_id"], lang))
            self.assertEqual(code, 200)
            self.assertNotIn("$", s2["text"])
        # certificate carries the hold and no personal data
        code, cert = self.get_json("/gov/api/certificates/" + res["cert_id"])
        body = cert.get("body", cert)
        self.assertTrue(body["rule_8_3_hold"]["applied"])
        self.assertNotIn(phone, json.dumps(body))
        # nothing is due yet
        code, p = self.post_json("/gov/api/hold/purge", PIN)
        self.assertEqual(p["purged_items"], 0)
        # a year and more later everything is deleted automatically
        self.post_json("/gov/api/clock", {"advance_days": 400, **PIN})
        code, p = self.post_json("/gov/api/hold/purge", PIN)
        self.assertEqual(p["purged_items"], hold["items"])
        code, h = self.get_json("/gov/api/hold/" + UID)
        self.assertEqual((h["holds"][0]["status"], h["holds"][0]["items_remaining"]), ("purged", 0))
        self.assertFalse((self.tmp / "hold" / (hold["hold_id"] + ".bin")).exists())
        self.assertFalse(key_path.exists())
        code, led = self.get_json("/gov/api/ledger?limit=200")
        self.assertIn("hold.purged", [e["type"] for e in led["events"]])
        code, v = self.get_json("/gov/api/ledger/verify")
        self.assertTrue(v["ok"])

    def test_partial_purge_keeps_the_rest_sealed(self):
        self._prep("on")
        res = self._erase()
        total = res["hold"]["items"]
        first = res["hold"]["first_delete_after"]
        last = res["hold"]["last_delete_after"]
        self.assertLess(first, last, "seed data should span more than one date")
        # move the clock to just past the earliest date
        self.post_json("/gov/api/clock", {"set": first + "T12:00:00", **PIN})
        code, p = self.post_json("/gov/api/hold/purge", PIN)
        self.assertGreater(p["purged_items"], 0)
        self.assertLess(p["purged_items"], total)
        code, h = self.get_json("/gov/api/hold/" + UID)
        row = h["holds"][0]
        self.assertEqual((row["status"], row["integrity_ok"]), ("held", True))
        self.assertEqual(row["items_remaining"], total - p["purged_items"])

    def test_tampering_is_detected(self):
        self._prep("on")
        hold = self._erase()["hold"]
        path = self.tmp / "hold" / (hold["hold_id"] + ".bin")
        data = bytearray(path.read_bytes())
        data[-1] ^= 0xFF
        path.write_bytes(bytes(data))
        code, h = self.get_json("/gov/api/hold/" + UID)
        self.assertFalse(h["holds"][0]["integrity_ok"])

    def test_switch_needs_the_pin(self):
        code, _ = self.post_json("/gov/api/demo/rule-8-3", {"mode": "on"})
        self.assertEqual(code, 403)
        code, _ = self.post_json("/gov/api/hold/purge", {})
        self.assertEqual(code, 403)
        code, _ = self.post_json("/gov/api/demo/rule-8-3", {"mode": "sometimes", **PIN})
        self.assertEqual(code, 400)


class TestFailureLeavesNothing(unittest.TestCase):
    def setUp(self):
        self.tmp = Path(tempfile.mkdtemp(prefix="cm_hold_fail_"))
        self.rt = self.tmp / "runtime" / "seed_app"
        shutil.copytree(SEED_SRC, self.rt)
        self.store = Store(db_path=self.tmp / "gov.db", keys_dir=self.tmp / "keys")
        self.orch = Orchestrator(self.store, self.rt, load_datamap(), load_policy())
        self.orch.rule83_override = "on"

    def tearDown(self):
        shutil.rmtree(self.tmp, ignore_errors=True)

    def test_failure_after_sealing_removes_the_hold_and_restores_the_data(self):
        c = sqlite3.connect(self.rt / "shop.db")
        before = c.execute("SELECT name, phone FROM users WHERE id=?", (UID,)).fetchone()
        c.close()
        real = self.store.complete_erasure_tx

        def boom(**kw):
            self.assertTrue(any((self.tmp / "hold").iterdir()), "hold should be sealed by now")
            raise RuntimeError("simulated failure after sealing")
        self.store.complete_erasure_tx = boom
        with self.assertRaises(RuntimeError):
            self.orch.erase(UID)
        self.store.complete_erasure_tx = real
        self.assertEqual(list((self.tmp / "hold").glob("*.bin")), [])
        self.assertEqual(list((self.tmp / "keys" / "hold").glob("*.key")), [])
        self.assertEqual(self.store.hold_list(), [])
        c = sqlite3.connect(self.rt / "shop.db")
        after = c.execute("SELECT name, phone FROM users WHERE id=?", (UID,)).fetchone()
        c.close()
        self.assertEqual(after, before)          # rolled back
        res = self.orch.erase(UID)                # and a retry works
        self.assertGreater(res["hold"]["items"], 0)


if __name__ == "__main__":
    unittest.main()
