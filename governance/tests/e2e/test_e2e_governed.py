"""Live end-to-end tests for ConsentMesh P1 runtime on a real HTTP server. Owner: P1."""
import base64
import importlib.util
import json
import os
import shutil
import sqlite3
import sys
import tempfile
import threading
import unittest
from http.server import HTTPServer
from pathlib import Path
from urllib.error import HTTPError
from urllib.request import Request, urlopen

REPO_ROOT = Path(__file__).resolve().parents[3]
GOV_DIR = REPO_ROOT / "governance"
SEED_SRC = REPO_ROOT / "ps6_seed_app" / "seed_app"
if str(GOV_DIR) not in sys.path:
    sys.path.insert(0, str(GOV_DIR))

from gov import certificate, ledger  # noqa: E402
from gov.contracts import GUIDANCE_NOTICE  # noqa: E402
from gov.hooks import EXPECTED_APP_SHA256, file_sha256  # noqa: E402
from run_governed import create_server  # noqa: E402
from scripts.restore_backup import restore_with_guard  # noqa: E402
from scripts.verify_cert import verify_remote  # noqa: E402


def _http(url: str, method: str = "GET", data=None, headers=None):
    hdrs = dict(headers or {})
    raw = None
    if data is not None:
        raw = json.dumps(data).encode("utf-8")
        hdrs.setdefault("Content-Type", "application/json")
    req = Request(url, data=raw, method=method, headers=hdrs)
    try:
        with urlopen(req, timeout=15) as resp:
            return resp.status, resp.read(), resp.headers.get("Content-Type", "")
    except HTTPError as err:
        return err.code, err.read(), err.headers.get("Content-Type", "")


class GovernedServerTestBase(unittest.TestCase):
    def setUp(self):
        self.tmp = Path(tempfile.mkdtemp(prefix="cm_e2e_"))
        self.runtime_root = self.tmp / "runtime" / "seed_app"
        self.gov_db = self.tmp / "governance.db"
        self.keys_dir = self.tmp / "keys"
        self.httpd = create_server(
            host="127.0.0.1",
            port=0,
            runtime_root=self.runtime_root,
            gov_db=self.gov_db,
            keys_dir=self.keys_dir,
        )
        self.port = self.httpd.server_port
        self.base = f"http://127.0.0.1:{self.port}"
        self.thread = threading.Thread(target=self.httpd.serve_forever, daemon=True)
        self.thread.start()

    def tearDown(self):
        self.httpd.shutdown()
        self.httpd.server_close()
        self.thread.join(timeout=5)
        shutil.rmtree(self.tmp, ignore_errors=True)

    def get_json(self, path: str, headers=None):
        code, body, _ = _http(self.base + path, headers=headers)
        return code, json.loads(body.decode("utf-8"))

    def post_json(self, path: str, payload=None, headers=None):
        code, body, _ = _http(self.base + path, method="POST", data=payload, headers=headers)
        return code, json.loads(body.decode("utf-8"))


class TestGoldenPassThroughAndHash(GovernedServerTestBase):
    def test_app_py_hash_unchanged_and_golden_bytes_identical(self):
        self.assertEqual(file_sha256(SEED_SRC / "app.py"), EXPECTED_APP_SHA256)
        self.assertEqual(file_sha256(self.runtime_root / "app.py"), EXPECTED_APP_SHA256)

        # Start an unmodified seed server on a temp copy to capture golden responses
        raw_tmp = Path(tempfile.mkdtemp(prefix="cm_raw_"))
        try:
            raw_seed = raw_tmp / "seed_app"
            shutil.copytree(SEED_SRC, raw_seed)
            spec = importlib.util.spec_from_file_location("raw_seed_app", str(raw_seed / "app.py"))
            raw_mod = importlib.util.module_from_spec(spec)
            spec.loader.exec_module(raw_mod)
            raw_srv = HTTPServer(("127.0.0.1", 0), raw_mod.H)
            raw_thread = threading.Thread(target=raw_srv.serve_forever, daemon=True)
            raw_thread.start()
            raw_base = f"http://127.0.0.1:{raw_srv.server_port}"
            try:
                for path in ("/api/users/user_402", "/api/orders/user_402", "/api/admin/export?table=tickets"):
                    c1, b1, _ = _http(raw_base + path)
                    c2, b2, _ = _http(self.base + path, headers={"X-Actor": "staff_1"})
                    self.assertEqual(c1, c2)
                    self.assertEqual(b1, b2, f"Body mismatch on {path}")

                # Grant marketing_sms, then verify POST /api/marketing/send/user_402 matches seed
                gc, _ = self.post_json("/gov/api/consent/user_402", {
                    "purpose": "marketing_sms", "action": "grant",
                    "actor": "data_principal", "verified_by": "demo_pin",
                })
                self.assertEqual(gc, 200)
                c1, b1, _ = _http(raw_base + "/api/marketing/send/user_402", method="POST")
                c2, b2, _ = _http(self.base + "/api/marketing/send/user_402", method="POST")
                self.assertEqual(c1, 200)
                self.assertEqual(c2, 200)
                self.assertEqual(b1, b2)
            finally:
                raw_srv.shutdown()
                raw_srv.server_close()
                raw_thread.join(timeout=5)
        finally:
            shutil.rmtree(raw_tmp, ignore_errors=True)


class TestConsentAndLedgerE2E(GovernedServerTestBase):
    def test_consent_lifecycle_minor_and_tamper_detection(self):
        # Dashboard & datamap served
        code, dm = self.get_json("/gov/api/datamap")
        self.assertEqual(code, 200)
        self.assertTrue(len(dm["fields"]) > 0)
        dash_code, dash_html, _ = _http(self.base + "/gov/")
        self.assertEqual(dash_code, 200)
        self.assertIn(b"ConsentMesh", dash_html)
        root_html_code, root_html_body, _ = _http(self.base + "/", headers={"Accept": "text/html"})
        self.assertEqual(root_html_code, 200)
        self.assertIn(b"ConsentMesh", root_html_body)
        root_api_code, root_api_body, _ = _http(self.base + "/")
        self.assertEqual(root_api_code, 404)
        self.assertEqual(json.loads(root_api_body.decode("utf-8")), {"error": "not found"})
        # The React build: index.html names a hashed script; that bundle must be served and call the consent API.
        import re as _re
        src = _re.search(rb'src="(/gov/assets/[^"]+\.js)"', dash_html)
        self.assertIsNotNone(src, "index.html does not reference a built script")
        js_code, js_body, _ = _http(self.base + src.group(1).decode())
        self.assertEqual(js_code, 200)
        self.assertIn(b"/gov/api/consent/", js_body)

        # 1. Default not_recorded blocks marketing send with 403
        code, res = self.post_json("/api/marketing/send/user_402")
        self.assertEqual(code, 403)
        self.assertEqual(res["reason"], "not_recorded")
        self.assertIn(GUIDANCE_NOTICE, res["guidance"])

        # Missing PIN rejected
        bad_pin, _ = self.post_json("/gov/api/consent/user_402", {
            "purpose": "marketing_sms", "action": "grant", "actor": "data_principal",
        })
        self.assertEqual(bad_pin, 403)

        # 2. Grant -> 200 on marketing send
        code, g_res = self.post_json("/gov/api/consent/user_402", {
            "purpose": "marketing_sms", "action": "grant",
            "actor": "data_principal", "verified_by": "demo_pin",
        })
        self.assertEqual(code, 200)
        self.assertEqual(g_res["state"], "granted")
        code, send_res = self.post_json("/api/marketing/send/user_402")
        self.assertEqual(code, 200)
        self.assertEqual(send_res["sent_to"], "9999912402")

        # 3. Withdraw -> 403 consent_withdrawn
        code, w_res = self.post_json("/gov/api/consent/user_402", {
            "purpose": "marketing_sms", "action": "withdraw",
            "actor": "data_principal", "verified_by": "demo_pin",
        })
        self.assertEqual(code, 200)
        self.assertEqual(w_res["state"], "withdrawn")
        code, blocked = self.post_json("/api/marketing/send/user_402")
        self.assertEqual(code, 403)
        self.assertEqual(blocked["reason"], "consent_withdrawn")

        # 4. Minor without guardian blocked even when granted
        c = sqlite3.connect(self.runtime_root / "shop.db")
        minor_id = c.execute("SELECT id FROM users WHERE dob > '2009-01-01' LIMIT 1").fetchone()[0]
        c.close()
        self.post_json(f"/gov/api/consent/{minor_id}", {
            "purpose": "marketing_sms", "action": "grant",
            "actor": "data_principal", "verified_by": "demo_pin",
        })
        mc, mres = self.post_json(f"/api/marketing/send/{minor_id}")
        self.assertEqual(mc, 403)
        self.assertEqual(mres["reason"], "minor_no_guardian")

        # 5. Ledger verify ok, SQLite trigger blocks direct mutation, tamper on copy reports broken_at
        lc, lver = self.get_json("/gov/api/ledger/verify")
        self.assertEqual(lc, 200)
        self.assertTrue(lver["ok"])
        self.assertGreaterEqual(lver["length"], 5)

        gconn = sqlite3.connect(self.gov_db)
        with self.assertRaises(sqlite3.DatabaseError):
            gconn.execute("UPDATE ledger SET actor='attacker' WHERE seq=2")
        with self.assertRaises(sqlite3.DatabaseError):
            gconn.execute("DELETE FROM ledger WHERE seq=2")
        gconn.close()

        copy_db = self.tmp / "tamper_copy.db"
        shutil.copy2(self.gov_db, copy_db)
        tconn = sqlite3.connect(copy_db)
        tconn.row_factory = sqlite3.Row
        tconn.execute("DROP TRIGGER ledger_no_update")
        tconn.execute("UPDATE ledger SET payload_json='{}' WHERE seq=2")
        tconn.commit()
        rows = [dict(r) for r in tconn.execute("SELECT * FROM ledger ORDER BY seq ASC").fetchall()]
        tconn.close()
        tampered = ledger.verify(rows)
        self.assertFalse(tampered["ok"])
        self.assertEqual(tampered["broken_at"], 2)


class TestErasureBackupGuardAndRollback(GovernedServerTestBase):
    def test_lineage_erasure_certificate_backup_guard_and_rollback(self):
        # Lineage check before erasure
        code, lin = self.get_json("/gov/api/lineage/user_402")
        self.assertEqual(code, 200)
        self.assertEqual(lin["searched_locations"], 10)
        counts = {r["location"]: r["found"] for r in lin["summary"]}
        self.assertEqual(counts["shop.db:users"], 1)
        self.assertEqual(counts["shop.db:orders"], 5)
        self.assertEqual(counts["shop.db:tickets"], 2)
        self.assertEqual(counts["shop.db:marketing_list"], 1)
        self.assertEqual(counts["logs/app.log"], 8)
        self.assertEqual(counts["logs/access.log"], 1)
        self.assertEqual(counts["data/exports/orders_export_2026-11.json"], 5)
        self.assertEqual(counts["data/cache/session_cache.json"], 1)
        self.assertEqual(counts["data/backups/users_backup_2026-10-31.json"], 1)
        self.assertEqual(counts["data/analytics/events_*.json"], 0)

        # Dry run leaves data intact
        dc, dry = self.post_json("/gov/api/erasure/user_402", {
            "trigger": "on_demand", "dry_run": True, "verified_by": "demo_pin",
        })
        self.assertEqual(dc, 200)
        self.assertTrue(dry["dry_run"])

        # Real erasure
        ec, eres = self.post_json("/gov/api/erasure/user_402", {
            "trigger": "on_demand", "dry_run": False, "verified_by": "demo_pin",
        })
        self.assertEqual(ec, 200)
        cert_id = eres["cert_id"]

        # DB integrity and totals preserved
        sconn = sqlite3.connect(self.runtime_root / "shop.db")
        orphans = sconn.execute(
            "SELECT COUNT(*) FROM orders o LEFT JOIN users u ON u.id=o.user_id WHERE u.id IS NULL"
        ).fetchone()[0]
        self.assertEqual(orphans, 0)
        self.assertEqual(sconn.execute("PRAGMA foreign_key_check").fetchall(), [])
        self.assertEqual(sconn.execute("SELECT COUNT(*), SUM(amount) FROM orders").fetchone(), (1037, 848713))
        self.assertEqual(
            sconn.execute(
                "SELECT COUNT(*), SUM(amount) FROM orders WHERE created_at LIKE '2026-11%' AND status!='cancelled'"
            ).fetchone(),
            (80, 70470),
        )
        self.assertEqual(
            sconn.execute("SELECT name, email, phone FROM users WHERE id='user_402'").fetchone(),
            ("[erased]", None, None),
        )
        sconn.close()

        # Seed orders endpoint still returns 5 orders (business records intact, shipping PII null)
        oc, orders_402 = self.get_json("/api/orders/user_402", headers={"X-Actor": "staff_1"})
        self.assertEqual(oc, 200)
        self.assertEqual(len(orders_402), 5)
        self.assertTrue(all(o["ship_phone"] is None and o["ship_address"] is None for o in orders_402))

        # Phone & email absent from logs/app.log and data files; access.log retained
        app_log = (self.runtime_root / "logs" / "app.log").read_text(encoding="utf-8")
        self.assertNotIn("9999912402", app_log)
        self.assertNotIn("12402", app_log)
        self.assertNotIn("ananya.kulkarni402@example.com", app_log)
        access_log = (self.runtime_root / "logs" / "access.log").read_text(encoding="utf-8")
        self.assertIn("user_402", access_log)

        # Post-erasure lineage only sees retained access.log and zero possible_matches
        _, lin_after = self.get_json("/gov/api/lineage/user_402")
        self.assertEqual({f["location"] for f in lin_after["findings"]}, {"logs/access.log"})
        self.assertEqual(lin_after["possible_matches"], [])

        # Tombstone present without raw PII
        tombstones = self.httpd.consentmesh["store"].list_tombstones()
        self.assertEqual(len(tombstones), 1)
        self.assertNotIn("user_402", json.dumps(tombstones))

        # Certificate verifies via API and verify_cert.py, contains no PII, HTML has disclaimers
        cc, cert = self.get_json(f"/gov/api/certificates/{cert_id}")
        self.assertEqual(cc, 200)
        _, pub = self.get_json("/gov/api/pubkey")
        self.assertTrue(certificate.verify(cert["body"], cert["signature_b64"], base64.b64decode(pub["public_key_b64"])))
        self.assertNotIn("9999912402", json.dumps(cert))
        self.assertNotIn("ananya.kulkarni402@example.com", json.dumps(cert))
        self.assertTrue(verify_remote(cert_id, self.base))
        hcode, html_bytes, _ = _http(f"{self.base}/gov/api/certificates/{cert_id}.html")
        self.assertEqual(hcode, 200)
        self.assertIn(b"Guidance only", html_bytes)
        self.assertIn(b"Not covered", html_bytes)

        # Backup restore guard keeps user_402 erased even when restoring pristine backup
        pristine_backup = SEED_SRC / "data" / "backups" / "users_backup_2026-10-31.json"
        guard_summary = restore_with_guard(self.runtime_root, self.gov_db, self.keys_dir, pristine_backup)
        self.assertEqual(guard_summary["re_erased_from_tombstones"], 1)
        sconn = sqlite3.connect(self.runtime_root / "shop.db")
        self.assertEqual(
            sconn.execute("SELECT name, email, phone FROM users WHERE id='user_402'").fetchone(),
            ("[erased]", None, None),
        )
        sconn.close()

        # Rollback test on user_403 when fault occurs mid-erasure
        orch = self.httpd.consentmesh["orchestrator"]
        before_log = (self.runtime_root / "logs" / "app.log").read_text(encoding="utf-8")
        with self.assertRaises(RuntimeError):
            orch.erase("user_403", fault_injector=lambda: (_ for _ in ()).throw(RuntimeError("boom")))
        self.assertEqual((self.runtime_root / "logs" / "app.log").read_text(encoding="utf-8"), before_log)
        sconn = sqlite3.connect(self.runtime_root / "shop.db")
        self.assertNotEqual(sconn.execute("SELECT name FROM users WHERE id='user_403'").fetchone()[0], "[erased]")
        sconn.close()
        _, evs = self.get_json("/gov/api/ledger?subject=user_403")
        self.assertTrue(any(e["type"] == "erasure.failed" for e in evs["events"]))


class TestBreachDetectionAndRetentionE2E(GovernedServerTestBase):
    def test_breach_detection_alerts_draft_and_enforce_block(self):
        # Normal staff_1 read creates no incident
        code, _ = self.get_json("/api/users/user_402", headers={"X-Actor": "staff_1"})
        self.assertEqual(code, 200)
        _, incs0 = self.get_json("/gov/api/incidents")
        self.assertEqual(incs0["incidents"], [])

        # Set simulated clock to Friday 18:00 and export users as staff_9
        self.post_json("/gov/api/clock", {"verified_by": "demo_pin", "set": "2026-11-20T18:00:00"})
        ecode, exported = self.get_json("/api/admin/export?table=users", headers={"X-Actor": "staff_9"})
        self.assertEqual(ecode, 200)
        self.assertEqual(len(exported), 500)

        _, incs = self.get_json("/gov/api/incidents")
        self.assertEqual(len(incs["incidents"]), 1)
        inc = incs["incidents"][0]
        self.assertEqual(inc["actor"], "staff_9")
        self.assertEqual(inc["people_count"], 500)
        self.assertEqual(len(inc["fields"]), 7)
        self.assertEqual(
            {r["rule"] for r in inc["rules_fired"]},
            {"R-EXPORT", "R-BULK", "R-NEWACTOR", "R-OFFHOURS", "R-VELOCITY"},
        )

        # Multilingual alerts (EN, HI, KN)
        for lang in ("en", "hi", "kn"):
            ac, alert = self.get_json(f"/gov/api/incidents/{inc['id']}/alerts?lang={lang}&user=user_402")
            self.assertEqual(ac, 200)
            self.assertIn("Ananya", alert["text"])
            self.assertIn(GUIDANCE_NOTICE, alert["text"])

        # Regulator draft JSON and Markdown
        rc, draft = self.get_json(f"/gov/api/incidents/{inc['id']}/regulator-draft")
        self.assertEqual(rc, 200)
        self.assertEqual(draft["stamp"], "DRAFT - GUIDANCE ONLY")
        self.assertEqual(draft["number_of_people_affected"], 500)
        mc, md_bytes, _ = _http(f"{self.base}/gov/api/incidents/{inc['id']}/regulator-draft.md")
        self.assertEqual(mc, 200)
        self.assertIn(b"DRAFT - GUIDANCE ONLY", md_bytes)

        # Outbox has 500 breach_alert entries without raw user_id
        oc, outbox = self.get_json("/gov/api/outbox?kind=breach_alert")
        self.assertEqual(oc, 200)
        self.assertEqual(len(outbox), 500)
        self.assertTrue(all("user_" not in item["subject_ref"] for item in outbox))

        # ENFORCE_EXPORT_BLOCK=1 blocks export with 403
        os.environ["ENFORCE_EXPORT_BLOCK"] = "1"
        try:
            bc, blocked = self.get_json("/api/admin/export?table=users", headers={"X-Actor": "staff_9"})
            self.assertEqual(bc, 403)
            self.assertTrue(blocked["blocked"])
        finally:
            os.environ.pop("ENFORCE_EXPORT_BLOCK", None)

    def test_velocity_rule_triggers_across_single_user_reads(self):
        # Known actor staff_2 scraping >30 distinct users off-hours combines R-VELOCITY (40) + R-OFFHOURS (20) = 60 >= 50
        self.post_json("/gov/api/clock", {"verified_by": "demo_pin", "set": "2026-11-20T18:30:00"})
        for i in range(1, 32):
            code, _ = self.get_json(f"/api/users/user_{i:03d}", headers={"X-Actor": "staff_2"})
            self.assertEqual(code, 200)
        _, incs = self.get_json("/gov/api/incidents")
        self.assertEqual(len(incs["incidents"]), 1)
        rules = {r["rule"] for r in incs["incidents"][0]["rules_fired"]}
        self.assertEqual(rules, {"R-VELOCITY", "R-OFFHOURS"})

    def test_simulated_clock_and_retention_notice_then_erasure(self):
        # Advance to T-48h for user_402 (2027-11-04)
        cc, clk = self.post_json("/gov/api/clock", {"verified_by": "demo_pin", "set": "2027-11-04T09:00:00"})
        self.assertEqual(cc, 200)
        self.assertTrue(clk["sim_now"].startswith("2027-11-04"))

        qc, q = self.get_json("/gov/api/retention/queue")
        self.assertEqual(qc, 200)
        self.assertTrue(any(item["user_id"] == "user_402" for item in q["due_notices"]))
        self.assertFalse(any(item["user_id"] == "user_402" for item in q["due_erasures"]))

        rc1, r1 = self.post_json("/gov/api/retention/run", {"verified_by": "demo_pin", "user_id": "user_402"})
        self.assertEqual(rc1, 200)
        self.assertEqual(r1["notices_sent"], 1)
        self.assertEqual(r1["erased"], 0)

        _, outbox = self.get_json("/gov/api/outbox?kind=retention_notice")
        self.assertEqual(len(outbox), 1)
        self.assertIn("2027-11-06", outbox[0]["body"])
        self.assertIn("48 hours", outbox[0]["body"])

        # Advance 2 days to 2027-11-06 -> retention_expiry erasure
        self.post_json("/gov/api/clock", {"verified_by": "demo_pin", "advance_days": 2})
        rc2, r2 = self.post_json("/gov/api/retention/run", {"verified_by": "demo_pin", "user_id": "user_402"})
        self.assertEqual(rc2, 200)
        self.assertEqual(r2["erased"], 1)

        _, er = self.get_json("/gov/api/erasure")
        self.assertEqual(er["requests"][0]["trigger"], "retention_expiry")
        self.assertEqual(er["requests"][0]["status"], "completed")


if __name__ == "__main__":
    unittest.main()
