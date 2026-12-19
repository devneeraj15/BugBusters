"""Component & unit-level tests for all P1 runtime modules and Alternative B endpoints."""
import json
import shutil
import sqlite3
import subprocess
import sys
import tempfile
import threading
import unittest
from datetime import date
from pathlib import Path
from unittest import mock

HERE = Path(__file__).resolve()
REPO_ROOT = HERE.parents[3]
GOV_DIR = REPO_ROOT / "governance"
SEED_SRC = REPO_ROOT / "ps6_seed_app" / "seed_app"
sys.path.insert(0, str(HERE.parent))
sys.path.insert(0, str(GOV_DIR))

from gov import breach_rules, identity, ledger  # noqa: E402
from gov.contracts import GUIDANCE_NOTICE  # noqa: E402
from gov.hooks import verify_seed_app_hash  # noqa: E402
from gov.orchestrator import Orchestrator, _check_integrity, safe_identifier_set  # noqa: E402
from gov.scheduler import Scheduler, add_months, main as scheduler_main  # noqa: E402
from gov.store import Store, load_datamap, load_policy  # noqa: E402
from scripts.restore_backup import _matches_tombstone, restore_with_guard  # noqa: E402
from scripts.verify_cert import verify_remote  # noqa: E402
from test_e2e_governed import GovernedServerTestBase, _http  # noqa: E402


class TestStoreUnit(unittest.TestCase):
    def setUp(self):
        self.tmp = Path(tempfile.mkdtemp(prefix="cm_p1_store_"))
        self.store = Store(db_path=self.tmp / "gov.db", keys_dir=self.tmp / "keys")

    def tearDown(self):
        shutil.rmtree(self.tmp, ignore_errors=True)

    def test_concurrent_ledger_appends_stay_chained(self):
        errors = []

        def worker(idx: int):
            try:
                for j in range(5):
                    self.store.append_ledger(
                        "consent.granted",
                        actor="data_principal",
                        subject_uid=f"user_{idx:03d}",
                        purpose="marketing_sms",
                        details={"round": j},
                    )
            except Exception as exc:
                errors.append(exc)

        threads = [threading.Thread(target=worker, args=(i,)) for i in range(6)]
        for t in threads:
            t.start()
        for t in threads:
            t.join(timeout=10)
        self.assertEqual(errors, [])
        res = self.store.verify_ledger()
        self.assertTrue(res["ok"])
        self.assertEqual(res["length"], 30)

    def test_incident_collision_suffix_and_withdraw_granted_consents(self):
        inc = {
            "id": "inc_fixed",
            "detected_at": "2026-11-20T18:00:00",
            "rules_fired": [{"rule": "R-EXPORT", "score": 50, "why": "test"}],
            "severity": "med",
            "actor": "staff_9",
            "endpoint": "/api/admin/export?table=users",
            "table": "users",
            "people_count": 1,
            "people": [{"user_id": "user_402", "fields": ["email"]}],
            "fields": ["email"],
            "status": "open",
            "board_report_due": "2026-11-23T18:00:00",
        }
        i1 = self.store.persist_incident(inc, [("ref1", "en", "body1", "2026-11-20T18:00:00")], inc["board_report_due"])
        i2 = self.store.persist_incident(inc, [("ref1", "en", "body2", "2026-11-20T18:00:00")], inc["board_report_due"])
        self.assertEqual(i1["id"], "inc_fixed")
        self.assertEqual(i2["id"], "inc_fixed_2")

        self.store.set_consent("user_402", "marketing_sms", "grant", "data_principal")
        self.store.set_consent("user_402", "analytics", "withdraw", "data_principal")
        self.store.withdraw_granted_consents("user_402", "data_principal", "on_demand")
        self.assertEqual(self.store.get_consent("user_402", "marketing_sms")[0], "withdrawn")
        self.assertEqual(self.store.get_consent("user_402", "analytics")[0], "withdrawn")
        self.assertEqual(self.store.get_consent("user_402", "marketing_email")[0], "not_recorded")


class TestSchedulerAndOrchestratorUnit(unittest.TestCase):
    def setUp(self):
        self.tmp = Path(tempfile.mkdtemp(prefix="cm_p1_sched_"))
        self.rt = self.tmp / "runtime" / "seed_app"
        shutil.copytree(SEED_SRC, self.rt)
        self.store = Store(db_path=self.tmp / "gov.db", keys_dir=self.tmp / "keys")
        self.dm = load_datamap()
        self.pol = load_policy()
        self.orch = Orchestrator(self.store, self.rt, self.dm)
        self.sched = Scheduler(self.store, self.orch, self.rt, self.pol)

    def tearDown(self):
        shutil.rmtree(self.tmp, ignore_errors=True)

    def test_add_months_leap_and_month_end_clamping(self):
        self.assertEqual(add_months(date(2026, 1, 31), 1), date(2026, 2, 28))
        self.assertEqual(add_months(date(2028, 1, 31), 1), date(2028, 2, 29))
        self.assertEqual(add_months(date(2026, 11, 6), 12), date(2027, 11, 6))

    def test_clock_validation_reset_and_new_activity_resets_notice(self):
        with self.assertRaises(ValueError):
            self.sched.update_clock({})
        clk = self.sched.update_clock({"set": "2027-11-04T09:00:00"})
        self.assertTrue(clk["sim_now"].startswith("2027-11-04"))
        self.sched.run(user_id="user_402")
        before = [r for r in self.store.get_retention_schedule() if r["user_id"] == "user_402"][0]
        self.assertIsNotNone(before["notice_sent_at"])

        # User places a new order -> erase_at moves out and notice_sent_at resets
        conn = sqlite3.connect(self.rt / "shop.db")
        conn.execute(
            "INSERT INTO orders(user_id, item, amount, status, ship_address, ship_phone, created_at) "
            "VALUES ('user_402', 'Book', 199, 'delivered', 'Addr', '9999912402', '2027-11-01T10:00:00')"
        )
        conn.commit()
        conn.close()
        self.sched.sync()
        after = [r for r in self.store.get_retention_schedule() if r["user_id"] == "user_402"][0]
        self.assertIsNone(after["notice_sent_at"])
        self.assertTrue(after["erase_at"].startswith("2028-11-01"))

        reset = self.sched.update_clock({"reset": True})
        self.assertEqual(reset["offset_seconds"], 0)

    def test_scheduler_cli_runs_notice_and_erasure(self):
        argv_notice = [
            "scheduler", "--runtime-root", str(self.rt),
            "--now", "2027-11-04T09:00:00", "--user", "user_402",
        ]
        with mock.patch.dict("os.environ", {
            "CONSENTMESH_GOV_DB": str(self.tmp / "gov.db"),
            "CONSENTMESH_KEYS_DIR": str(self.tmp / "keys"),
        }):
            with mock.patch.object(sys, "argv", argv_notice):
                scheduler_main()
        row = [r for r in self.store.get_retention_schedule() if r["user_id"] == "user_402"][0]
        self.assertEqual(row["status"], "notified")

    def test_safe_identifier_set_and_integrity_guard(self):
        ids = safe_identifier_set({
            "id": "user_402", "name": "[erased]", "address": "[erased]",
            "email": None, "phone": None,
        })
        self.assertEqual(ids, {"user_id": "user_402"})

        conn = sqlite3.connect(self.rt / "shop.db")
        with self.assertRaises(RuntimeError):
            _check_integrity(conn, ((0, 0), (0, 0), 0))
        conn.close()

    def test_hash_mismatch_and_restore_backup_phone_variant(self):
        bad_app = self.tmp / "bad_app.py"
        bad_app.write_text("# tampered\n", encoding="utf-8")
        with self.assertRaises(RuntimeError):
            verify_seed_app_hash(bad_app)

        self.orch.erase("user_402", trigger="on_demand", actor="data_principal")
        hashes = {self.store.subject_ref("user_402")}
        for t in self.store.list_tombstones():
            hashes.update(t["identifiers_hmac"].values())
        self.assertTrue(_matches_tombstone(self.store, {"id": "other", "phone": "+91 99999 12402"}, hashes))
        self.assertTrue(_matches_tombstone(self.store, {"id": "other", "email": "ANANYA.KULKARNI402@EXAMPLE.COM"}, hashes))
        summary = restore_with_guard(
            self.rt, self.tmp / "gov.db", self.tmp / "keys",
            SEED_SRC / "data" / "backups" / "users_backup_2026-10-31.json",
        )
        self.assertEqual(summary["re_erased_from_tombstones"], 1)


class TestHooksAndAlternativeBEndpoints(GovernedServerTestBase):
    def test_write_path_log_redaction_for_erased_user(self):
        # Erase user_402 first, then simulate app.log write via wrapped app.log
        c, _ = self.post_json("/gov/api/erasure/user_402", {"trigger": "on_demand", "verified_by": "demo_pin"})
        self.assertEqual(c, 200)
        app_mod = self.httpd.consentmesh["app_module"]
        # Direct call into wrapped app.log for an erased user must scrub phone/email even after DB tombstoning
        app_mod.log("app.log", "INFO manual_note user=user_402 name=Ananya Kulkarni phone=9999912402 email=ananya.kulkarni402@example.com")
        tail = (self.runtime_root / "logs" / "app.log").read_text(encoding="utf-8").splitlines()[-1]
        self.assertIn("user=user_402", tail)
        self.assertNotIn("9999912402", tail)
        self.assertNotIn("ananya.kulkarni402@example.com", tail)
        self.assertIn("[phone-erased]", tail)
        self.assertIn("[email-erased]", tail)
        # Because shop.db users row has phone=NULL, let's verify non-erased user_401 is written verbatim
        app_mod.log("app.log", "INFO test_active user=user_401 phone=9999910401")
        tail2 = (self.runtime_root / "logs" / "app.log").read_text(encoding="utf-8").splitlines()[-1]
        self.assertIn("9999910401", tail2)

    def test_alt_b_endpoints_and_error_paths(self):
        # Health, pubkey, minors, at-rest-scan before erasure
        self.assertEqual(self.get_json("/gov/api/health")[0], 200)
        pc, pub = self.get_json("/gov/api/pubkey")
        self.assertEqual((pc, pub["algorithm"]), (200, "Ed25519"))

        mc, minors = self.get_json("/gov/api/minors")
        self.assertEqual(mc, 200)
        self.assertEqual(minors["in_marketing_list"], 32)
        self.assertEqual(minors["unverified_in_marketing_list"], 32)
        self.assertEqual(minors["guidance"], GUIDANCE_NOTICE)
        self.assertNotIn("99999", json.dumps(minors))

        ac, before_scan = self.get_json("/gov/api/at-rest-scan")
        self.assertEqual(ac, 200)
        self.assertEqual(before_scan["total_rows"], 1037)
        self.assertEqual(before_scan["rows_with_pii"], 1037)

        # Erase user_402 (5 orders in export) -> at-rest scan shows 5 fewer rows with PII
        ec, eres = self.post_json("/gov/api/erasure/user_402", {"trigger": "on_demand", "verified_by": "demo_pin"})
        self.assertEqual(ec, 200)
        cert_id = eres["cert_id"]

        _, after_scan = self.get_json("/gov/api/at-rest-scan")
        self.assertEqual(after_scan["rows_with_pii"], 1032)
        self.assertEqual(after_scan["rows_without_pii"], 5)

        # Server-side certificate verify endpoint & pinned fingerprint check
        vc, vres = self.get_json(f"/gov/api/certificates/{cert_id}/verify")
        self.assertEqual(vc, 200)
        self.assertTrue(vres["valid"])
        self.assertTrue(vres["ledger_anchored"])
        self.assertTrue(vres["ledger_ok"])
        self.assertTrue(verify_remote(cert_id, self.base, pinned_fingerprint=pub["fingerprint"]))
        self.assertFalse(verify_remote(cert_id, self.base, pinned_fingerprint="0000000000000000"))

        # Error paths
        self.assertEqual(self.get_json("/gov/api/certificates/missing/verify")[0], 404)
        self.assertEqual(self.get_json("/gov/api/incidents/missing")[0], 404)
        self.assertEqual(self.post_json("/gov/api/consent/user_402", {
            "purpose": "order_fulfilment", "action": "withdraw", "verified_by": "demo_pin",
        })[0], 400)
        self.assertEqual(self.post_json("/gov/api/consent/user_402", {
            "purpose": "marketing_sms", "action": "pause", "verified_by": "demo_pin",
        })[0], 400)
        code, _, _ = _http(self.base + "/gov/api/consent/user_402", method="POST",
                           headers={"Content-Type": "application/json"})
        self.assertEqual(code, 403)


class TestCheckOwnershipScript(unittest.TestCase):
    def test_ownership_workers_and_seed_protection(self):
        script = str(GOV_DIR / "scripts" / "check_ownership.sh")
        ok_p3 = subprocess.run(
            ["bash", script, "--files", "governance/gov/api.py", "governance/dashboard/app.js", "docs/RCA.md"],
            cwd=REPO_ROOT, env={"PATH": "/usr/bin:/bin", "WORKER": "p3"}, capture_output=True, text=True,
        )
        self.assertEqual(ok_p3.returncode, 0, ok_p3.stderr)

        bad_seed = subprocess.run(
            ["bash", script, "--files", "ps6_seed_app/seed_app/app.py"],
            cwd=REPO_ROOT, env={"PATH": "/usr/bin:/bin", "WORKER": "p3"}, capture_output=True, text=True,
        )
        self.assertNotEqual(bad_seed.returncode, 0)


if __name__ == "__main__":
    unittest.main()
