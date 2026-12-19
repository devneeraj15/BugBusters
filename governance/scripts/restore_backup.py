#!/usr/bin/env python3
"""Restore a users backup JSON into shop.db, then re-apply erasure_tombstones so erased people stay erased.
Owner: P1.
"""
import argparse
import json
import sqlite3
import sys
from pathlib import Path
from typing import Dict, List, Set

GOV_DIR = Path(__file__).resolve().parents[1]
REPO_ROOT = GOV_DIR.parent
if str(GOV_DIR) not in sys.path:
    sys.path.insert(0, str(GOV_DIR))

from gov import identity  # noqa: E402
from gov.store import Store  # noqa: E402


def _tombstone_hashes(store: Store) -> Set[str]:
    hashes: Set[str] = set()
    for t in store.list_tombstones():
        hashes.add(t["subject_ref"])
        for val in t["identifiers_hmac"].values():
            hashes.add(val)
    return hashes


def _matches_tombstone(store: Store, user_rec: Dict, hashes: Set[str]) -> bool:
    candidates = [user_rec.get("id"), identity.normalise_email(user_rec.get("email")),
                  identity.normalise_phone(user_rec.get("phone"))]
    for c in candidates:
        if c and store.hmac_value(str(c)) in hashes:
            return True
    return False


def restore_with_guard(
    runtime_root: Path,
    gov_db: Path,
    keys_dir: Path,
    backup_file: Path,
) -> Dict[str, int]:
    store = Store(db_path=gov_db, keys_dir=keys_dir)
    hashes = _tombstone_hashes(store)
    records: List[Dict] = json.loads(backup_file.read_text(encoding="utf-8"))

    conn = sqlite3.connect(runtime_root / "shop.db", timeout=10.0)
    conn.execute("PRAGMA foreign_keys=ON")
    restored = 0
    re_erased = 0
    try:
        for rec in records:
            uid = rec["id"]
            if _matches_tombstone(store, rec, hashes):
                conn.execute(
                    "UPDATE users SET name='[erased]', email=NULL, phone=NULL, dob=NULL, "
                    "city=NULL, pincode=NULL, address=NULL WHERE id=?",
                    (uid,),
                )
                re_erased += 1
            else:
                conn.execute(
                    "INSERT INTO users(id, name, email, phone, dob, city, pincode, address, created_at) "
                    "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?) "
                    "ON CONFLICT(id) DO UPDATE SET name=excluded.name, email=excluded.email, "
                    "phone=excluded.phone, dob=excluded.dob, city=excluded.city, "
                    "pincode=excluded.pincode, address=excluded.address, created_at=excluded.created_at",
                    (
                        rec["id"], rec.get("name"), rec.get("email"), rec.get("phone"),
                        rec.get("dob"), rec.get("city"), rec.get("pincode"),
                        rec.get("address"), rec.get("created_at"),
                    ),
                )
                restored += 1
        conn.commit()
    finally:
        conn.close()

    return {"total_records": len(records), "restored": restored, "re_erased_from_tombstones": re_erased}


def main() -> None:
    parser = argparse.ArgumentParser(description="Restore users backup with erasure tombstone guard")
    parser.add_argument("--runtime-root", default=str(REPO_ROOT / "runtime" / "seed_app"))
    parser.add_argument("--gov-db", default=str(REPO_ROOT / "governance.db"))
    parser.add_argument("--keys-dir", default=str(GOV_DIR / "keys"))
    parser.add_argument("--backup-file", default=None)
    args = parser.parse_args()

    rt = Path(args.runtime_root)
    if args.backup_file:
        backup_path = Path(args.backup_file)
    else:
        candidates = sorted((rt / "data" / "backups").glob("users_backup_*.json"))
        if not candidates:
            raise SystemExit("No users_backup_*.json found under runtime/seed_app/data/backups")
        backup_path = candidates[-1]

    summary = restore_with_guard(rt, Path(args.gov_db), Path(args.keys_dir), backup_path)
    print(json.dumps(summary, indent=2))


if __name__ == "__main__":
    main()
