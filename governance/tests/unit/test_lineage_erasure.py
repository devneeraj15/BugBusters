import json
import shutil
import sqlite3
import unittest
from collections import Counter
import _helpers as h
from gov import erasure, lineage


class LineageErasureTests(unittest.TestCase):
    def setUp(self):
        self.root = h.temp_seed()
        self.dm = h.datamap()
        self.ids = h.ids_for(self.root)

    def tearDown(self):
        h.cleanup(self.root)

    def counts(self, scan):
        c = Counter()
        for f in scan["findings"]:
            c[f["location"]] += f["count"]
        return c

    def test_lineage_finds_user_402_in_three_layer_types(self):
        scan = lineage.scan(self.root, self.ids, self.dm)
        c = self.counts(scan)
        self.assertEqual(scan["searched_locations"], 10)
        self.assertEqual({f["layer"] for f in scan["findings"]}, {"sqlite", "log", "json"})
        expected = {"shop.db:users": 1, "shop.db:orders": 5, "shop.db:tickets": 2, "shop.db:marketing_list": 1,
                    "logs/app.log": 8, "logs/access.log": 1,
                    "data/exports/orders_export_2026-11.json": 5, "data/cache/session_cache.json": 1,
                    "data/backups/users_backup_2026-10-31.json": 1}
        self.assertEqual(dict(c), expected)
        rows = {r["location"]: r["found"] for r in lineage.summarise(scan["findings"], self.dm)}
        self.assertEqual(rows["data/analytics/events_*.json"], 0)   # searched, none found

    def test_same_name_alone_is_only_a_possible_match(self):
        scan = lineage.scan(self.root, self.ids, self.dm)
        keys = {(f["location"], f["record_key"]) for f in scan["findings"]}
        for p in scan["possible_matches"]:
            self.assertNotIn((p["location"], p["record_key"]), keys)
            self.assertEqual(p["match_kind"], "name")

    def test_scan_does_not_modify_anything(self):
        before = {p: erasure.file_sha256(p) for p in self.root.rglob("*") if p.is_file()}
        lineage.scan(self.root, self.ids, self.dm)
        after = {p: erasure.file_sha256(p) for p in self.root.rglob("*") if p.is_file()}
        self.assertEqual(before, after)

    def _db_totals(self):
        c = sqlite3.connect(self.root / "shop.db")
        try:
            return (c.execute("select count(*),sum(amount) from orders").fetchone(),
                    c.execute("select count(*),sum(amount) from orders where created_at like '2026-11%' and status!='cancelled'").fetchone(),
                    c.execute("select count(*) from tickets").fetchone()[0],
                    c.execute("select count(*) from users").fetchone()[0])
        finally:
            c.close()

    def test_full_erasure_on_a_temp_copy(self):
        totals_before = self._db_totals()
        self.assertEqual(totals_before[0], (1037, 848713))
        self.assertEqual(totals_before[1], (80, 70470))
        scan = lineage.scan(self.root, self.ids, self.dm)
        actions = erasure.plan(scan["findings"], self.dm)

        conn = sqlite3.connect(self.root / "shop.db")
        erasure.apply_db(conn, actions, self.dm, cert_id="cert_test")
        conn.commit()
        conn.close()
        for loc in {a["location"] for a in actions if not a["location"].startswith("shop.db:")}:
            mine = [a for a in actions if a["location"] == loc]
            src = self.root / loc
            dst = self.root / (loc + ".tmp")
            erasure.rewrite_file(src, dst, mine, self.ids, self.dm)
            shutil.move(dst, src)

        after = lineage.scan(self.root, self.ids, self.dm)
        left = erasure.residual(after["findings"], self.dm)
        self.assertEqual(left, [], left)
        # only the retained access.log line is still found
        self.assertEqual({f["location"] for f in after["findings"]}, {"logs/access.log"})
        self.assertEqual(self._db_totals(), totals_before)            # nothing else changed
        c = sqlite3.connect(self.root / "shop.db")
        self.assertEqual(c.execute("select name,email,phone from users where id='user_402'").fetchone(),
                         ("[erased]", None, None))
        orphans = c.execute("select count(*) from orders o left join users u on u.id=o.user_id where u.id is null").fetchone()[0]
        self.assertEqual(orphans, 0)
        self.assertEqual(c.execute("pragma foreign_key_check").fetchall(), [])
        self.assertEqual(c.execute("select count(*) from orders where user_id='user_402'").fetchone()[0], 5)
        c.close()
        # other people's lines in app.log are untouched
        text = (self.root / "logs/app.log").read_text(encoding="utf-8")
        self.assertIn("order_created", text)
        self.assertNotIn("12402", text)

    def test_rewrite_is_done_on_a_copy_not_in_place(self):
        scan = lineage.scan(self.root, self.ids, self.dm)
        actions = [a for a in erasure.plan(scan["findings"], self.dm) if a["location"] == "logs/app.log"]
        src, dst = self.root / "logs/app.log", self.root / "out.log"
        before = erasure.file_sha256(src)
        res = erasure.rewrite_file(src, dst, actions, self.ids, self.dm)
        self.assertEqual(erasure.file_sha256(src), before)
        self.assertEqual(res["changed"], 8)
        self.assertNotEqual(res["sha256_before"], res["sha256_after"])

    def test_apply_db_rejects_unsafe_column_names(self):
        bad = [{"location": "shop.db:orders", "record_key": "853", "op": "null_fields",
                "fields": ["ship_phone; DROP TABLE orders"], "reason": ""}]
        conn = sqlite3.connect(self.root / "shop.db")
        with self.assertRaises(ValueError):
            erasure.apply_db(conn, bad, self.dm)
        conn.close()


if __name__ == "__main__":
    unittest.main()
