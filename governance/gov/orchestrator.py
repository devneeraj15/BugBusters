"""Erasure orchestrator: snapshots, SQLite transaction, atomic file swaps, rollback. Owner: P1."""
import hashlib
import os
import shutil
import sqlite3
import uuid
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

from . import certificate, erasure, identity, lineage
from .contracts import GUIDANCE_NOTICE
from .store import Store


def safe_identifier_set(user_row: Dict[str, Any]) -> Dict[str, str]:
    """Build identifier_set while ignoring placeholder '[erased]' markers."""
    cleaned = dict(user_row)
    if not identity.has_value(cleaned.get("name")):
        cleaned["name"] = None
    if not identity.has_value(cleaned.get("address")):
        cleaned["address"] = None
    return identity.identifier_set(cleaned)


def _db_totals(conn: sqlite3.Connection) -> Tuple[Tuple[int, int], Tuple[int, int], int]:
    orders = tuple(conn.execute("SELECT COUNT(*), COALESCE(SUM(amount), 0) FROM orders").fetchone())
    nov = tuple(conn.execute(
        "SELECT COUNT(*), COALESCE(SUM(amount), 0) FROM orders "
        "WHERE created_at LIKE '2026-11%' AND status != 'cancelled'"
    ).fetchone())
    tickets = conn.execute("SELECT COUNT(*) FROM tickets").fetchone()[0]
    return orders, nov, int(tickets)


def _check_integrity(conn: sqlite3.Connection, before_totals) -> Dict[str, Any]:
    orphan_orders = conn.execute(
        "SELECT COUNT(*) FROM orders o LEFT JOIN users u ON u.id=o.user_id WHERE u.id IS NULL"
    ).fetchone()[0]
    orphan_tickets = conn.execute(
        "SELECT COUNT(*) FROM tickets t LEFT JOIN users u ON u.id=t.user_id WHERE u.id IS NULL"
    ).fetchone()[0]
    fk_bad = conn.execute("PRAGMA foreign_key_check").fetchall()
    after_totals = _db_totals(conn)
    if orphan_orders or orphan_tickets or fk_bad:
        raise RuntimeError(f"integrity check failed: orphans=({orphan_orders},{orphan_tickets}) fk={fk_bad}")
    if after_totals != before_totals:
        raise RuntimeError(f"business totals changed: before={before_totals} after={after_totals}")
    return {"orphans": 0, "sums_unchanged": True}


class AlreadyErasedError(RuntimeError):
    """The person already has a completed erasure; a second run would only add noise."""


class Orchestrator:
    """Coordinates cross-storage erasure; snapshots are taken first and restored if anything fails."""

    def __init__(self, store: Store, runtime_root: Path, datamap: Dict[str, Any]):
        self.store = store
        self.runtime_root = Path(runtime_root)
        self.datamap = datamap

    def _load_user(self, user_id: str) -> Dict[str, Any]:
        conn = sqlite3.connect(self.runtime_root / "shop.db", timeout=10.0)
        conn.row_factory = sqlite3.Row
        try:
            row = conn.execute("SELECT * FROM users WHERE id=?", (user_id,)).fetchone()
            if not row:
                raise KeyError(user_id)
            return dict(row)
        finally:
            conn.close()

    def dry_run(self, user_id: str) -> Dict[str, Any]:
        row = self._load_user(user_id)
        ids = safe_identifier_set(row)
        scan = lineage.scan(self.runtime_root, ids, self.datamap)
        actions = erasure.plan(scan["findings"], self.datamap)
        return {
            "dry_run": True,
            "user_id": user_id,
            "subject_ref": self.store.subject_ref(user_id),
            "summary": lineage.summarise(scan["findings"], self.datamap),
            "actions": actions,
            "possible_matches": scan["possible_matches"],
            "guidance": GUIDANCE_NOTICE,
        }

    def erase(
        self,
        user_id: str,
        trigger: str = "on_demand",
        actor: str = "data_principal",
        fault_injector=None,
    ) -> Dict[str, Any]:
        """Execute end-to-end erasure for user_id. Rolls back DB and files on any error."""
        with self.store.write_lock:
            user_row = self._load_user(user_id)
            if self.store.completed_erasure(user_id):
                raise AlreadyErasedError(user_id)
            ids = safe_identifier_set(user_row)
            sub_ref = self.store.subject_ref(user_id)
            request_id = "req_" + uuid.uuid4().hex[:10]
            cert_id = "cert_" + hashlib.sha256(request_id.encode("utf-8")).hexdigest()[:12]
            requested_at = self.store.sim_now().isoformat(timespec="seconds")

            self.store.start_erasure_request(request_id, sub_ref, trigger, requested_at, actor)

            snap_dir = self.runtime_root.parent / "snapshots" / request_id
            snapshots: List[Tuple[Path, Path]] = []
            tmp_files: List[Tuple[Path, Path]] = []
            db_conn: Optional[sqlite3.Connection] = None
            keep_snapshots = False

            try:
                scan_before = lineage.scan(self.runtime_root, ids, self.datamap)
                actions = erasure.plan(scan_before["findings"], self.datamap)
                file_locs = sorted({
                    a["location"] for a in actions
                    if a["op"] != "retain" and not a["location"].startswith("shop.db:")
                })

                snap_dir.mkdir(parents=True, exist_ok=True)
                db_src = self.runtime_root / "shop.db"
                db_snap = snap_dir / "shop.db"
                shutil.copy2(db_src, db_snap)
                snapshots.append((db_snap, db_src))

                for loc in file_locs:
                    src = self.runtime_root / loc
                    snap = snap_dir / loc.replace("/", "__")
                    shutil.copy2(src, snap)
                    snapshots.append((snap, src))

                db_conn = sqlite3.connect(db_src, timeout=10.0)
                db_conn.execute("PRAGMA foreign_keys=ON")
                before_totals = _db_totals(db_conn)
                erasure.apply_db(db_conn, actions, self.datamap, cert_id=cert_id)

                file_hashes: Dict[str, Dict[str, str]] = {}
                for loc in file_locs:
                    mine = [a for a in actions if a["location"] == loc]
                    src = self.runtime_root / loc
                    tmp = self.runtime_root / (loc + ".tmp")
                    res = erasure.rewrite_file(src, tmp, mine, ids, self.datamap)
                    tmp_files.append((tmp, src))
                    file_hashes[loc] = {"before": res["sha256_before"], "after": res["sha256_after"]}

                if fault_injector is not None:
                    fault_injector()

                db_conn.commit()
                db_conn.close()
                db_conn = None

                for tmp, src in tmp_files:
                    os.replace(tmp, src)
                tmp_files.clear()

                scan_after = lineage.scan(self.runtime_root, ids, self.datamap)
                left = erasure.residual(scan_after["findings"], self.datamap)
                if left:
                    raise RuntimeError(f"residual PII detected after erasure: {left}")

                verify_conn = sqlite3.connect(db_src, timeout=10.0)
                verify_conn.execute("PRAGMA foreign_keys=ON")
                try:
                    integrity_checks = _check_integrity(verify_conn, before_totals)
                finally:
                    verify_conn.close()

                self.store.withdraw_granted_consents(user_id, actor, trigger)

                identifiers_hmac = {
                    k: self.store.hmac_value(v)
                    for k, v in ids.items()
                    if k in ("user_id", "email", "phone")
                }
                remaining_after = {
                    r["location"]: r["found"]
                    for r in lineage.summarise(scan_after["findings"], self.datamap)
                }
                completed_at = self.store.sim_now().isoformat(timespec="seconds")

                def build_cert_fn(ledger_head_hash: str) -> Dict[str, Any]:
                    return certificate.build(
                        {
                            "request_id": request_id,
                            "subject_ref": sub_ref,
                            "trigger": trigger,
                            "requested_at": requested_at,
                            "completed_at": completed_at,
                            "findings_before": scan_before["findings"],
                            "remaining_after": remaining_after,
                            "file_hashes": file_hashes,
                            "integrity_checks": integrity_checks,
                            "ledger_head_hash": ledger_head_hash,
                        },
                        self.datamap,
                        ids,
                    )

                cert = self.store.complete_erasure_tx(
                    request_id=request_id,
                    subject_ref=sub_ref,
                    identifiers_hmac=identifiers_hmac,
                    completed_at=completed_at,
                    cert_id=cert_id,
                    build_cert_fn=build_cert_fn,
                    actor=actor,
                    trigger=trigger,
                    user_id=user_id,
                )
                return {
                    "request_id": request_id,
                    "status": "completed",
                    "cert_id": cert_id,
                    "subject_ref": sub_ref,
                    "certificate": cert,
                    "guidance": GUIDANCE_NOTICE,
                }
            except Exception as exc:
                if db_conn is not None:
                    try:
                        db_conn.rollback()
                    except Exception:
                        pass
                    db_conn.close()
                # Rollback must never stop half way: each step is tried on its own, the
                # failure is always recorded, and no copy of the data is left behind.
                problems: List[str] = []
                for tmp, _ in tmp_files:
                    try:
                        tmp.unlink(missing_ok=True)
                    except OSError as e:
                        problems.append(f"remove {tmp.name}: {e}")
                for snap, orig in snapshots:
                    restore_tmp = orig.parent / (orig.name + ".restore.tmp")
                    try:
                        if snap.exists():
                            shutil.copy2(snap, restore_tmp)
                            os.replace(restore_tmp, orig)
                    except OSError as e:
                        problems.append(f"restore {orig.name}: {e}")
                    finally:
                        try:
                            restore_tmp.unlink(missing_ok=True)
                        except OSError:
                            pass
                failed_at = self.store.sim_now().isoformat(timespec="seconds")
                message = str(exc)
                if problems:
                    keep_snapshots = True  # the only good copy of the data: keep it for a manual restore
                    message += " | ROLLBACK INCOMPLETE, check manually: " + "; ".join(problems)
                self.store.fail_erasure_request(request_id, sub_ref, failed_at, actor, message)
                raise
            finally:
                if not keep_snapshots:
                    shutil.rmtree(snap_dir, ignore_errors=True)
