"""Persistence layer for governance.db and cryptographic keys. Owner: P1.

All mutations to governance.db go through a single RLock with timeout=10 so concurrent HTTP
threads never collide or fork the hash-chained ledger.
"""
import base64
import json
import os
import sqlite3
import threading
from datetime import datetime, timedelta
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

from . import certificate, ledger

REPO_ROOT = Path(__file__).resolve().parents[2]
GOV_DIR = REPO_ROOT / "governance"

SCHEMA_SQL = """
CREATE TABLE IF NOT EXISTS consent_state(
  user_id TEXT,
  purpose TEXT,
  state TEXT CHECK(state IN('granted','withdrawn','not_recorded')),
  guardian_verified INT DEFAULT 0,
  updated_at TEXT,
  PRIMARY KEY(user_id, purpose)
);
CREATE TABLE IF NOT EXISTS ledger(
  seq INTEGER PRIMARY KEY,
  ts TEXT,
  sim_ts TEXT,
  type TEXT,
  subject_ref TEXT,
  actor TEXT,
  payload_json TEXT,
  prev_hash TEXT,
  hash TEXT UNIQUE
);
CREATE TRIGGER IF NOT EXISTS ledger_no_update
  BEFORE UPDATE ON ledger BEGIN SELECT RAISE(ABORT, 'append-only'); END;
CREATE TRIGGER IF NOT EXISTS ledger_no_delete
  BEFORE DELETE ON ledger BEGIN SELECT RAISE(ABORT, 'append-only'); END;
CREATE TABLE IF NOT EXISTS erasure_requests(
  request_id TEXT PRIMARY KEY,
  subject_ref TEXT,
  trigger TEXT,
  status TEXT,
  requested_at TEXT,
  completed_at TEXT,
  cert_id TEXT
);
CREATE TABLE IF NOT EXISTS erasure_tombstones(
  subject_ref TEXT,
  identifiers_hmac_json TEXT,
  erased_at TEXT,
  cert_id TEXT
);
CREATE TABLE IF NOT EXISTS certificates(
  cert_id TEXT PRIMARY KEY,
  request_id TEXT,
  body_json TEXT,
  signature_b64 TEXT,
  created_at TEXT
);
CREATE TABLE IF NOT EXISTS retention_schedule(
  user_id TEXT PRIMARY KEY,
  last_activity TEXT,
  notice_at TEXT,
  erase_at TEXT,
  notice_sent_at TEXT,
  status TEXT
);
CREATE TABLE IF NOT EXISTS access_events(
  id INTEGER PRIMARY KEY,
  ts TEXT,
  actor TEXT,
  endpoint TEXT,
  tbl TEXT,
  rows INT,
  user_ids_json TEXT,
  fields_json TEXT
);
CREATE TABLE IF NOT EXISTS incidents(
  id TEXT PRIMARY KEY,
  detected_at TEXT,
  body_json TEXT,
  status TEXT
);
CREATE TABLE IF NOT EXISTS outbox(
  id INTEGER PRIMARY KEY,
  kind TEXT,
  subject_ref TEXT,
  lang TEXT,
  body TEXT,
  created_at TEXT
);
CREATE TABLE IF NOT EXISTS holds(
    hold_id TEXT PRIMARY KEY, subject_ref TEXT NOT NULL, request_id TEXT NOT NULL, sealed_at TEXT NOT NULL,
    items_total INTEGER NOT NULL, items_remaining INTEGER NOT NULL, categories_json TEXT NOT NULL, locations_json TEXT NOT NULL,
    next_delete_after TEXT, last_delete_after TEXT, digest TEXT NOT NULL, status TEXT NOT NULL, purged_at TEXT);
CREATE INDEX IF NOT EXISTS idx_holds_subject ON holds(subject_ref);
CREATE TABLE IF NOT EXISTS vendor_acks(
  subject_ref TEXT PRIMARY KEY,
  request_id TEXT,
  status TEXT NOT NULL,          -- none | pending | acknowledged
  attempts INT DEFAULT 0,
  last_error TEXT,
  next_retry_at TEXT,
  updated_at TEXT
);
CREATE TABLE IF NOT EXISTS sim_clock(
  id INTEGER PRIMARY KEY CHECK(id=1),
  offset_seconds INT DEFAULT 0
);
INSERT OR IGNORE INTO sim_clock(id, offset_seconds) VALUES (1, 0);
CREATE TABLE IF NOT EXISTS live_receipts(
  receipt_id TEXT PRIMARY KEY,
  cert_id TEXT,
  prev_receipt_hash TEXT,
  receipt_hash TEXT UNIQUE,
  body_json TEXT,
  signature_b64 TEXT,
  created_at TEXT
);
"""


def load_datamap(config_dir: Optional[Path] = None) -> Dict[str, Any]:
    base = config_dir or (GOV_DIR / "config")
    return json.loads((base / "data_map.json").read_text(encoding="utf-8"))


def load_policy(config_dir: Optional[Path] = None) -> Dict[str, Any]:
    base = config_dir or (GOV_DIR / "config")
    return json.loads((base / "policy.json").read_text(encoding="utf-8"))


def _read_or_create_bytes(path: Path, generator, mode: int = 0o600) -> bytes:
    if path.exists():
        return path.read_bytes()
    data = generator()
    tmp = path.with_suffix(path.suffix + ".tmp")
    tmp.write_bytes(data)
    os.chmod(tmp, mode)
    os.replace(tmp, path)
    return data


class Store:
    """Thread-safe DAO for governance.db and signing/HMAC keys."""

    def __init__(self, db_path: Optional[Path] = None, keys_dir: Optional[Path] = None):
        env_db = os.environ.get("CONSENTMESH_GOV_DB")
        env_keys = os.environ.get("CONSENTMESH_KEYS_DIR")
        self.db_path = Path(db_path or env_db or (REPO_ROOT / "governance.db"))
        self.keys_dir = Path(keys_dir or env_keys or (GOV_DIR / "keys"))
        self.write_lock = threading.RLock()
        self.db_path.parent.mkdir(parents=True, exist_ok=True)
        self.keys_dir.mkdir(parents=True, exist_ok=True)
        self._init_keys()
        self._init_db()

    def _init_keys(self) -> None:
        self.secret = _read_or_create_bytes(
            self.keys_dir / "server_secret.bin", lambda: os.urandom(32), mode=0o600
        )
        priv_path = self.keys_dir / "ed25519_private.bin"
        pub_path = self.keys_dir / "ed25519_public.bin"
        if priv_path.exists() and pub_path.exists():
            self.private_key = priv_path.read_bytes()
            self.public_key = pub_path.read_bytes()
        else:
            kp = certificate.generate_keypair()
            self.private_key = _read_or_create_bytes(priv_path, lambda: kp["private"], mode=0o600)
            self.public_key = _read_or_create_bytes(pub_path, lambda: kp["public"], mode=0o644)
        self.public_key_b64 = base64.b64encode(self.public_key).decode("ascii")
        self.key_fingerprint = certificate.fingerprint(self.public_key)

    def _connect(self) -> sqlite3.Connection:
        conn = sqlite3.connect(self.db_path, timeout=10.0, check_same_thread=False)
        conn.row_factory = sqlite3.Row
        return conn

    def _init_db(self) -> None:
        with self.write_lock:
            conn = self._connect()
            try:
                conn.executescript(SCHEMA_SQL)
                conn.commit()
            finally:
                conn.close()

    def subject_ref(self, user_id: str) -> str:
        return ledger.subject_ref(self.secret, user_id)

    def hmac_value(self, value: str) -> str:
        return ledger.subject_ref(self.secret, value)

    # --- Simulated clock ---

    @staticmethod
    def real_now() -> datetime:
        return datetime.now().replace(microsecond=0)

    def get_clock_offset(self) -> int:
        conn = self._connect()
        try:
            row = conn.execute("SELECT offset_seconds FROM sim_clock WHERE id=1").fetchone()
            return int(row["offset_seconds"]) if row else 0
        finally:
            conn.close()

    def set_clock_offset(self, offset_seconds: int) -> int:
        with self.write_lock:
            conn = self._connect()
            try:
                conn.execute("UPDATE sim_clock SET offset_seconds=? WHERE id=1", (int(offset_seconds),))
                conn.commit()
                return int(offset_seconds)
            finally:
                conn.close()

    def sim_now(self) -> datetime:
        return self.real_now() + timedelta(seconds=self.get_clock_offset())

    def _timestamps(self, conn: sqlite3.Connection) -> Tuple[str, str]:
        real = self.real_now()
        row = conn.execute("SELECT offset_seconds FROM sim_clock WHERE id=1").fetchone()
        offset = int(row["offset_seconds"]) if row else 0
        sim = real + timedelta(seconds=offset)
        return real.isoformat(), sim.isoformat()

    # --- Ledger ---

    def _append_ledger_tx(
        self,
        conn: sqlite3.Connection,
        type_: str,
        actor: str,
        subject_uid: Optional[str] = None,
        purpose: Optional[str] = None,
        details: Optional[Dict[str, Any]] = None,
        subject_ref_raw: Optional[str] = None,
        ts: Optional[str] = None,
        sim_ts: Optional[str] = None,
    ) -> Dict[str, Any]:
        last = conn.execute("SELECT seq, hash FROM ledger ORDER BY seq DESC LIMIT 1").fetchone()
        seq = (int(last["seq"]) + 1) if last else 1
        prev_hash = last["hash"] if last else ledger.GENESIS
        real_iso, sim_iso = self._timestamps(conn)
        ref = subject_ref_raw if subject_ref_raw is not None else (
            self.subject_ref(subject_uid) if subject_uid else None
        )
        ev = ledger.make_event(
            prev_hash=prev_hash,
            seq=seq,
            ts=ts or real_iso,
            sim_ts=sim_ts or sim_iso,
            type_=type_,
            actor=actor,
            subject=ref,
            purpose=purpose,
            details=details or {},
        )
        conn.execute(
            "INSERT INTO ledger(seq, ts, sim_ts, type, subject_ref, actor, payload_json, prev_hash, hash) "
            "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
            (ev["seq"], ev["ts"], ev["sim_ts"], ev["type"], ev["subject_ref"],
             ev["actor"], ev["payload_json"], ev["prev_hash"], ev["hash"]),
        )
        return ev

    def append_ledger(
        self,
        type_: str,
        actor: str,
        subject_uid: Optional[str] = None,
        purpose: Optional[str] = None,
        details: Optional[Dict[str, Any]] = None,
        subject_ref_raw: Optional[str] = None,
        ts: Optional[str] = None,
        sim_ts: Optional[str] = None,
    ) -> Dict[str, Any]:
        with self.write_lock:
            conn = self._connect()
            try:
                conn.execute("BEGIN IMMEDIATE")
                ev = self._append_ledger_tx(
                    conn, type_, actor, subject_uid=subject_uid, purpose=purpose,
                    details=details, subject_ref_raw=subject_ref_raw, ts=ts, sim_ts=sim_ts,
                )
                conn.commit()
                return ev
            except Exception:
                conn.rollback()
                raise
            finally:
                conn.close()

    def ledger_head(self) -> str:
        conn = self._connect()
        try:
            row = conn.execute("SELECT hash FROM ledger ORDER BY seq DESC LIMIT 1").fetchone()
            return row["hash"] if row else ledger.GENESIS
        finally:
            conn.close()

    def hash_in_ledger(self, digest: str) -> bool:
        conn = self._connect()
        try:
            row = conn.execute("SELECT 1 FROM ledger WHERE hash=? LIMIT 1", (digest,)).fetchone()
            return row is not None
        finally:
            conn.close()

    def get_ledger(self, subject_uid: Optional[str] = None, limit: Optional[int] = None) -> List[Dict[str, Any]]:
        conn = self._connect()
        try:
            params: List[Any] = []
            where = ""
            if subject_uid:
                ref = self.subject_ref(subject_uid)
                where = "WHERE subject_ref=? OR subject_ref=?"
                params.extend([ref, subject_uid])
            sql = f"SELECT seq, ts, sim_ts, type, subject_ref, actor, payload_json, prev_hash, hash FROM ledger {where} "
            if limit is not None:
                sql += "ORDER BY seq DESC LIMIT ?"
                params.append(int(limit))
                rows = list(reversed(conn.execute(sql, params).fetchall()))
            else:
                sql += "ORDER BY seq ASC"
                rows = conn.execute(sql, params).fetchall()
            out = []
            for r in rows:
                payload = json.loads(r["payload_json"])
                out.append({
                    "seq": r["seq"],
                    "ts": r["ts"],
                    "sim_ts": r["sim_ts"],
                    "type": r["type"],
                    "subject_ref": r["subject_ref"],
                    "actor": r["actor"],
                    "purpose": payload.get("purpose"),
                    "details": payload.get("details", {}),
                    "payload_json": r["payload_json"],
                    "prev_hash": r["prev_hash"],
                    "hash": r["hash"],
                })
            return out
        finally:
            conn.close()

    def verify_ledger(self) -> Dict[str, Any]:
        conn = self._connect()
        try:
            rows = [dict(r) for r in conn.execute(
                "SELECT seq, ts, sim_ts, type, subject_ref, actor, payload_json, prev_hash, hash "
                "FROM ledger ORDER BY seq ASC"
            ).fetchall()]
            return ledger.verify(rows)
        finally:
            conn.close()

    # --- Consent state ---

    def get_consent(self, user_id: str, purpose: str) -> Tuple[str, bool, Optional[str]]:
        conn = self._connect()
        try:
            row = conn.execute(
                "SELECT state, guardian_verified, updated_at FROM consent_state WHERE user_id=? AND purpose=?",
                (user_id, purpose),
            ).fetchone()
            if not row:
                return "not_recorded", False, None
            return row["state"], bool(row["guardian_verified"]), row["updated_at"]
        finally:
            conn.close()

    def get_user_consents(self, user_id: str) -> Dict[str, Dict[str, Any]]:
        conn = self._connect()
        try:
            rows = conn.execute(
                "SELECT purpose, state, guardian_verified, updated_at FROM consent_state WHERE user_id=?",
                (user_id,),
            ).fetchall()
            return {
                r["purpose"]: {
                    "state": r["state"],
                    "guardian_verified": bool(r["guardian_verified"]),
                    "updated_at": r["updated_at"],
                }
                for r in rows
            }
        finally:
            conn.close()

    def set_consent(
        self,
        user_id: str,
        purpose: str,
        action: str,
        actor: str,
        guardian_verified: Optional[bool] = None,
        details: Optional[Dict[str, Any]] = None,
    ) -> Dict[str, Any]:
        state = "granted" if action == "grant" else "withdrawn"
        ev_type = "consent.granted" if action == "grant" else "consent.withdrawn"
        with self.write_lock:
            conn = self._connect()
            try:
                conn.execute("BEGIN IMMEDIATE")
                _, sim_iso = self._timestamps(conn)
                existing = conn.execute(
                    "SELECT guardian_verified FROM consent_state WHERE user_id=? AND purpose=?",
                    (user_id, purpose),
                ).fetchone()
                gv = int(guardian_verified) if guardian_verified is not None else (
                    int(existing["guardian_verified"]) if existing else 0
                )
                conn.execute(
                    "INSERT INTO consent_state(user_id, purpose, state, guardian_verified, updated_at) "
                    "VALUES (?, ?, ?, ?, ?) "
                    "ON CONFLICT(user_id, purpose) DO UPDATE SET "
                    "state=excluded.state, guardian_verified=excluded.guardian_verified, updated_at=excluded.updated_at",
                    (user_id, purpose, state, gv, sim_iso),
                )
                ev = self._append_ledger_tx(
                    conn, ev_type, actor, subject_uid=user_id, purpose=purpose, details=details or {}
                )
                conn.commit()
                return {"purpose": purpose, "state": state, "ledger_seq": ev["seq"], "hash": ev["hash"]}
            except Exception:
                conn.rollback()
                raise
            finally:
                conn.close()

    def withdraw_granted_consents(self, user_id: str, actor: str, trigger: str) -> None:
        with self.write_lock:
            conn = self._connect()
            try:
                conn.execute("BEGIN IMMEDIATE")
                _, sim_iso = self._timestamps(conn)
                rows = conn.execute(
                    "SELECT purpose FROM consent_state WHERE user_id=? AND state='granted'",
                    (user_id,),
                ).fetchall()
                for r in rows:
                    conn.execute(
                        "UPDATE consent_state SET state='withdrawn', updated_at=? WHERE user_id=? AND purpose=?",
                        (sim_iso, user_id, r["purpose"]),
                    )
                    self._append_ledger_tx(
                        conn, "consent.withdrawn", actor, subject_uid=user_id,
                        purpose=r["purpose"], details={"reason": trigger},
                    )
                conn.commit()
            except Exception:
                conn.rollback()
                raise
            finally:
                conn.close()

    # --- Erasure requests, tombstones, certificates ---

    def start_erasure_request(self, request_id: str, subject_ref: str, trigger: str, requested_at: str, actor: str) -> None:
        with self.write_lock:
            conn = self._connect()
            try:
                conn.execute("BEGIN IMMEDIATE")
                conn.execute(
                    "INSERT INTO erasure_requests(request_id, subject_ref, trigger, status, requested_at, completed_at, cert_id) "
                    "VALUES (?, ?, ?, 'in_progress', ?, NULL, NULL)",
                    (request_id, subject_ref, trigger, requested_at),
                )
                self._append_ledger_tx(
                    conn, "erasure.requested", actor, subject_ref_raw=subject_ref,
                    details={"request_id": request_id, "trigger": trigger},
                )
                conn.commit()
            except Exception:
                conn.rollback()
                raise
            finally:
                conn.close()

    def complete_erasure_tx(
        self,
        request_id: str,
        subject_ref: str,
        identifiers_hmac: Dict[str, str],
        completed_at: str,
        cert_id: str,
        build_cert_fn,
        actor: str,
        trigger: str,
        user_id: Optional[str] = None,
    ) -> Dict[str, Any]:
        """Atomically append erasure.completed, build/sign cert anchored to ledger head, store tombstone/cert, append certificate.issued."""
        with self.write_lock:
            conn = self._connect()
            try:
                conn.execute("BEGIN IMMEDIATE")
                ev_done = self._append_ledger_tx(
                    conn, "erasure.completed", actor, subject_ref_raw=subject_ref,
                    details={"request_id": request_id, "trigger": trigger, "cert_id": cert_id},
                )
                body = build_cert_fn(ev_done["hash"])
                sig_b64 = certificate.sign(body, self.private_key)
                conn.execute(
                    "INSERT INTO certificates(cert_id, request_id, body_json, signature_b64, created_at) "
                    "VALUES (?, ?, ?, ?, ?)",
                    (cert_id, request_id, json.dumps(body), sig_b64, completed_at),
                )
                conn.execute(
                    "INSERT INTO erasure_tombstones(subject_ref, identifiers_hmac_json, erased_at, cert_id) "
                    "VALUES (?, ?, ?, ?)",
                    (subject_ref, json.dumps(identifiers_hmac, sort_keys=True), completed_at, cert_id),
                )
                conn.execute(
                    "UPDATE erasure_requests SET status='completed', completed_at=?, cert_id=? WHERE request_id=?",
                    (completed_at, cert_id, request_id),
                )
                if user_id:
                    conn.execute(
                        "UPDATE retention_schedule SET status='erased' WHERE user_id=?", (user_id,)
                    )
                # Drafted alerts and notices begin "Hello <first name>", so they are
                # personal data too. They go with the person; the ledger keeps the facts.
                conn.execute("DELETE FROM outbox WHERE subject_ref=?", (subject_ref,))
                self._append_ledger_tx(
                    conn, "certificate.issued", actor, subject_ref_raw=subject_ref,
                    details={"cert_id": cert_id, "request_id": request_id, "fingerprint": self.key_fingerprint},
                )
                conn.commit()
                return {
                    "body": body,
                    "signature_b64": sig_b64,
                    "public_key_b64": self.public_key_b64,
                    "fingerprint": self.key_fingerprint,
                }
            except Exception:
                conn.rollback()
                raise
            finally:
                conn.close()

    def fail_erasure_request(self, request_id: str, subject_ref: str, completed_at: str, actor: str, error: str) -> None:
        with self.write_lock:
            conn = self._connect()
            try:
                conn.execute("BEGIN IMMEDIATE")
                conn.execute(
                    "UPDATE erasure_requests SET status='rolled_back', completed_at=? WHERE request_id=?",
                    (completed_at, request_id),
                )
                self._append_ledger_tx(
                    conn, "erasure.failed", actor, subject_ref_raw=subject_ref,
                    details={"request_id": request_id, "error": error[:300]},
                )
                conn.commit()
            except Exception:
                conn.rollback()
                raise
            finally:
                conn.close()

    def list_erasure_requests(self) -> List[Dict[str, Any]]:
        conn = self._connect()
        try:
            rows = conn.execute(
                "SELECT request_id, subject_ref, trigger, status, requested_at, completed_at, cert_id "
                "FROM erasure_requests ORDER BY rowid DESC"
            ).fetchall()
            return [dict(r) for r in rows]
        finally:
            conn.close()

    def get_certificate(self, cert_id: str) -> Optional[Dict[str, Any]]:
        conn = self._connect()
        try:
            row = conn.execute(
                "SELECT cert_id, request_id, body_json, signature_b64, created_at FROM certificates WHERE cert_id=?",
                (cert_id,),
            ).fetchone()
            if not row:
                return None
            return {
                "body": json.loads(row["body_json"]),
                "signature_b64": row["signature_b64"],
                "public_key_b64": self.public_key_b64,
                "fingerprint": self.key_fingerprint,
            }
        finally:
            conn.close()

    def list_tombstones(self) -> List[Dict[str, Any]]:
        conn = self._connect()
        try:
            rows = conn.execute(
                "SELECT subject_ref, identifiers_hmac_json, erased_at, cert_id FROM erasure_tombstones"
            ).fetchall()
            return [
                {
                    "subject_ref": r["subject_ref"],
                    "identifiers_hmac": json.loads(r["identifiers_hmac_json"]),
                    "erased_at": r["erased_at"],
                    "cert_id": r["cert_id"],
                }
                for r in rows
            ]
        finally:
            conn.close()

    def completed_erasure(self, user_id: str) -> Optional[Dict[str, Any]]:
        """The tombstone of an already completed erasure for this person, or None."""
        ref = self.subject_ref(user_id)
        conn = self._connect()
        try:
            row = conn.execute(
                "SELECT cert_id, erased_at FROM erasure_tombstones WHERE subject_ref=? LIMIT 1", (ref,)
            ).fetchone()
            return dict(row) if row else None
        finally:
            conn.close()

    def is_erased_subject(self, user_id: str) -> bool:
        ref = self.subject_ref(user_id)
        conn = self._connect()
        try:
            row = conn.execute(
                "SELECT 1 FROM erasure_tombstones WHERE subject_ref=? LIMIT 1", (ref,)
            ).fetchone()
            return row is not None
        finally:
            conn.close()

    # --- Access events, incidents, outbox ---

    _HOLD_COLS = ("hold_id", "subject_ref", "request_id", "sealed_at", "items_total", "items_remaining", "categories_json",
                  "locations_json", "next_delete_after", "last_delete_after", "digest", "status", "purged_at")

    def hold_put(self, row: Dict[str, Any]) -> None:
        with self.write_lock:
            conn = self._connect()
            try:
                conn.execute("INSERT OR REPLACE INTO holds(%s) VALUES (%s)" % (", ".join(self._HOLD_COLS), ", ".join("?" * len(self._HOLD_COLS))),
                             tuple(row[c] for c in self._HOLD_COLS))
                conn.commit()
            finally:
                conn.close()

    def hold_list(self, subject_ref: Optional[str] = None, status: Optional[str] = None):
        sql, args = "SELECT * FROM holds WHERE 1=1", []
        if subject_ref:
            sql += " AND subject_ref=?"; args.append(subject_ref)
        if status:
            sql += " AND status=?"; args.append(status)
        conn = self._connect()
        try:
            return [dict(r) for r in conn.execute(sql + " ORDER BY sealed_at, hold_id", args).fetchall()]
        finally:
            conn.close()

    def hold_update(self, hold_id: str, **fields: Any) -> None:
        bad = set(fields) - set(self._HOLD_COLS)
        if bad:
            raise ValueError("unknown hold column: %s" % sorted(bad))
        with self.write_lock:
            conn = self._connect()
            try:
                conn.execute("UPDATE holds SET %s WHERE hold_id=?" % ", ".join("%s=?" % k for k in fields), (*fields.values(), hold_id))
                conn.commit()
            finally:
                conn.close()

    def hold_delete(self, hold_id: str) -> None:
        with self.write_lock:
            conn = self._connect()
            try:
                conn.execute("DELETE FROM holds WHERE hold_id=?", (hold_id,))
                conn.commit()
            finally:
                conn.close()

    def vendor_get(self, subject_ref: str) -> Optional[Dict[str, Any]]:
        conn = self._connect()
        try:
            row = conn.execute("SELECT * FROM vendor_acks WHERE subject_ref=?", (subject_ref,)).fetchone()
            return dict(row) if row else None
        finally:
            conn.close()

    def vendor_put(self, subject_ref: str, request_id: Optional[str], status: str, attempts: int,
                   last_error: Optional[str], next_retry_at: Optional[str], updated_at: str) -> None:
        with self.write_lock:
            conn = self._connect()
            try:
                conn.execute(
                    "INSERT OR REPLACE INTO vendor_acks(subject_ref, request_id, status, attempts, last_error, next_retry_at, updated_at) "
                    "VALUES (?, ?, ?, ?, ?, ?, ?)",
                    (subject_ref, request_id, status, attempts, last_error, next_retry_at, updated_at))
                conn.commit()
            finally:
                conn.close()

    def record_access_event(self, event: Dict[str, Any]) -> None:
        with self.write_lock:
            conn = self._connect()
            try:
                conn.execute(
                    "INSERT INTO access_events(ts, actor, endpoint, tbl, rows, user_ids_json, fields_json) "
                    "VALUES (?, ?, ?, ?, ?, ?, ?)",
                    (event["ts"], event["actor"], event["endpoint"], event["table"],
                     int(event["rows"]), json.dumps(event["user_ids"]), json.dumps(event["fields"])),
                )
                conn.commit()
            finally:
                conn.close()

    def recent_access_events(self, since_iso: str, until_iso: str) -> List[Dict[str, Any]]:
        conn = self._connect()
        try:
            rows = conn.execute(
                "SELECT ts, actor, endpoint, tbl, rows, user_ids_json, fields_json "
                "FROM access_events WHERE ts >= ? AND ts <= ?",
                (since_iso, until_iso),
            ).fetchall()
            return [
                {
                    "ts": r["ts"],
                    "actor": r["actor"],
                    "endpoint": r["endpoint"],
                    "table": r["tbl"],
                    "rows": r["rows"],
                    "user_ids": json.loads(r["user_ids_json"]),
                    "fields": json.loads(r["fields_json"]),
                }
                for r in rows
            ]
        finally:
            conn.close()

    def persist_incident(
        self,
        inc: Dict[str, Any],
        alert_rows: List[Tuple[str, str, str, str]],
        report_due: str,
    ) -> Dict[str, Any]:
        """Store incident, ledger audit events, and outbox breach alerts in one transaction."""
        with self.write_lock:
            conn = self._connect()
            try:
                conn.execute("BEGIN IMMEDIATE")
                inc_id = inc["id"]
                suffix = 1
                while conn.execute("SELECT 1 FROM incidents WHERE id=?", (inc_id,)).fetchone():
                    suffix += 1
                    inc_id = f"{inc['id']}_{suffix}"
                if inc_id != inc["id"]:
                    inc = {**inc, "id": inc_id}
                conn.execute(
                    "INSERT INTO incidents(id, detected_at, body_json, status) VALUES (?, ?, ?, ?)",
                    (inc["id"], inc["detected_at"], json.dumps(inc), inc["status"]),
                )
                self._append_ledger_tx(
                    conn, "incident.detected", inc["actor"],
                    details={
                        "incident_id": inc["id"],
                        "severity": inc["severity"],
                        "people_count": inc["people_count"],
                        "rules": [r["rule"] for r in inc["rules_fired"]],
                    },
                )
                conn.executemany(
                    "INSERT INTO outbox(kind, subject_ref, lang, body, created_at) VALUES ('breach_alert', ?, ?, ?, ?)",
                    alert_rows,
                )
                self._append_ledger_tx(
                    conn, "incident.alerts_drafted", "system",
                    details={"incident_id": inc["id"], "count": len(alert_rows), "stored_langs": ["en"],
                             "render_on_request_langs": ["hi", "kn"]},
                )
                self._append_ledger_tx(
                    conn, "incident.regulator_draft", "system",
                    details={"incident_id": inc["id"], "report_due": report_due},
                )
                conn.commit()
                return inc
            except Exception:
                conn.rollback()
                raise
            finally:
                conn.close()

    def open_incident_since(self, actor: str, table: str, since_iso: str) -> Optional[str]:
        """Id of an incident already raised for this actor and table since the given time."""
        conn = self._connect()
        try:
            for r in conn.execute(
                "SELECT id, body_json FROM incidents WHERE detected_at >= ? ORDER BY rowid DESC", (since_iso,)
            ).fetchall():
                body = json.loads(r["body_json"])
                if body.get("actor") == actor and body.get("table") == table:
                    return r["id"]
            return None
        finally:
            conn.close()

    def list_incidents(self) -> List[Dict[str, Any]]:
        conn = self._connect()
        try:
            rows = conn.execute("SELECT body_json FROM incidents ORDER BY rowid DESC").fetchall()
            return [json.loads(r["body_json"]) for r in rows]
        finally:
            conn.close()

    def get_incident(self, inc_id: str) -> Optional[Dict[str, Any]]:
        conn = self._connect()
        try:
            row = conn.execute("SELECT body_json FROM incidents WHERE id=?", (inc_id,)).fetchone()
            return json.loads(row["body_json"]) if row else None
        finally:
            conn.close()

    def list_outbox(self, kind: Optional[str] = None, limit: Optional[int] = None) -> List[Dict[str, Any]]:
        conn = self._connect()
        try:
            params: List[Any] = []
            where = ""
            if kind:
                where = "WHERE kind=?"
                params.append(kind)
            sql = f"SELECT kind, subject_ref, lang, body, created_at FROM outbox {where} ORDER BY id DESC"
            if limit is not None:
                sql += " LIMIT ?"
                params.append(int(limit))
            rows = conn.execute(sql, params).fetchall()
            return [dict(r) for r in rows]
        finally:
            conn.close()

    # --- Retention schedule ---

    def sync_retention_schedule(self, entries: List[Tuple[str, str, str, str, str]]) -> None:
        """entries: (user_id, last_activity, notice_at, erase_at, default_status)."""
        with self.write_lock:
            conn = self._connect()
            try:
                conn.execute("BEGIN IMMEDIATE")
                existing = {
                    r["user_id"]: dict(r)
                    for r in conn.execute("SELECT * FROM retention_schedule").fetchall()
                }
                for uid, la, notice_at, erase_at, status in entries:
                    cur = existing.get(uid)
                    if cur is None:
                        conn.execute(
                            "INSERT INTO retention_schedule(user_id, last_activity, notice_at, erase_at, notice_sent_at, status) "
                            "VALUES (?, ?, ?, ?, NULL, ?)",
                            (uid, la, notice_at, erase_at, status),
                        )
                    elif status == "erased" and cur["status"] != "erased":
                        conn.execute(
                            "UPDATE retention_schedule SET status='erased' WHERE user_id=?", (uid,)
                        )
                    elif la != cur["last_activity"] and cur["status"] != "erased":
                        conn.execute(
                            "UPDATE retention_schedule SET last_activity=?, notice_at=?, erase_at=?, "
                            "notice_sent_at=NULL, status=? WHERE user_id=?",
                            (la, notice_at, erase_at, status, uid),
                        )
                conn.commit()
            except Exception:
                conn.rollback()
                raise
            finally:
                conn.close()

    def get_retention_schedule(self) -> List[Dict[str, Any]]:
        conn = self._connect()
        try:
            rows = conn.execute(
                "SELECT user_id, last_activity, notice_at, erase_at, notice_sent_at, status "
                "FROM retention_schedule ORDER BY erase_at ASC, user_id ASC"
            ).fetchall()
            return [dict(r) for r in rows]
        finally:
            conn.close()

    def mark_retention_notice_sent(
        self, user_id: str, subject_ref: str, body: str, sent_at: str, erase_at: str
    ) -> None:
        with self.write_lock:
            conn = self._connect()
            try:
                conn.execute("BEGIN IMMEDIATE")
                conn.execute(
                    "UPDATE retention_schedule SET notice_sent_at=?, status='notified' WHERE user_id=?",
                    (sent_at, user_id),
                )
                conn.execute(
                    "INSERT INTO outbox(kind, subject_ref, lang, body, created_at) VALUES ('retention_notice', ?, 'en', ?, ?)",
                    (subject_ref, body, sent_at),
                )
                self._append_ledger_tx(
                    conn, "erasure.notice_sent", "scheduler", subject_ref_raw=subject_ref,
                    details={"erase_at": erase_at},
                )
                conn.commit()
            except Exception:
                conn.rollback()
                raise
            finally:
                conn.close()

    # --- Live demo Ed25519 receipts & repeatable reset ---

    def latest_live_receipt_hash(self) -> str:
        conn = self._connect()
        try:
            row = conn.execute(
                "SELECT receipt_hash FROM live_receipts ORDER BY rowid DESC LIMIT 1"
            ).fetchone()
            return row["receipt_hash"] if row else ("0" * 64)
        finally:
            conn.close()

    def save_live_receipt(
        self,
        receipt_id: str,
        cert_id: str,
        prev_receipt_hash: str,
        receipt_hash: str,
        body: Dict[str, Any],
        signature_b64: str,
        created_at: str,
    ) -> None:
        with self.write_lock:
            conn = self._connect()
            try:
                conn.execute("BEGIN IMMEDIATE")
                conn.execute(
                    "INSERT OR REPLACE INTO live_receipts("
                    "receipt_id, cert_id, prev_receipt_hash, receipt_hash, body_json, signature_b64, created_at"
                    ") VALUES (?, ?, ?, ?, ?, ?, ?)",
                    (
                        receipt_id,
                        cert_id,
                        prev_receipt_hash,
                        receipt_hash,
                        json.dumps(body, sort_keys=True, separators=(",", ":"), ensure_ascii=False),
                        signature_b64,
                        created_at,
                    ),
                )
                conn.commit()
            except Exception:
                conn.rollback()
                raise
            finally:
                conn.close()

    def get_live_receipt(self, receipt_id: str) -> Optional[Dict[str, Any]]:
        conn = self._connect()
        try:
            row = conn.execute(
                "SELECT receipt_id, cert_id, prev_receipt_hash, receipt_hash, body_json, signature_b64, created_at "
                "FROM live_receipts WHERE receipt_id=?",
                (receipt_id,),
            ).fetchone()
            if not row:
                return None
            return {
                **json.loads(row["body_json"]),
                "receipt_hash": row["receipt_hash"],
                "signature_b64": row["signature_b64"],
                "public_key_b64": self.public_key_b64,
                "key_fingerprint": self.key_fingerprint,
                "_stored_prev_hash": row["prev_receipt_hash"],
            }
        finally:
            conn.close()

    def list_live_receipts(self, limit: int = 20) -> List[Dict[str, Any]]:
        conn = self._connect()
        try:
            rows = conn.execute(
                "SELECT receipt_hash, body_json, signature_b64 FROM live_receipts ORDER BY rowid DESC LIMIT ?",
                (max(1, min(int(limit), 100)),),
            ).fetchall()
            return [
                {
                    **json.loads(r["body_json"]),
                    "receipt_hash": r["receipt_hash"],
                    "signature_b64": r["signature_b64"],
                    "public_key_b64": self.public_key_b64,
                    "key_fingerprint": self.key_fingerprint,
                }
                for r in rows
            ]
        finally:
            conn.close()

    def reset_all(self) -> None:
        """Wipe governance DB state and re-create schema while keeping persisted Ed25519 keys."""
        with self.write_lock:
            for suffix in ("", "-wal", "-shm", "-journal"):
                p = Path(str(self.db_path) + suffix)
                if p.exists():
                    p.unlink()
            self._init_db()
