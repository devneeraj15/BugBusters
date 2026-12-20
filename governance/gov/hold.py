"""Rule 8(3) locked store: personal details are sealed for a minimum period, then deleted automatically. Owner: P1 runtime.

DPDP Rule 8(3) (Gazette G.S.R. 846(E), in force 13 May 2027) asks a Data Fiduciary to keep personal data, traffic data and
logs of each processing for at least one year from its date, then erase them unless another law needs longer. When this
applies, an erasure request removes the data from every working system at once and seals the original values here.

Design: one hold per erasure request. Entries are encrypted with AES-256-GCM under a per-hold key that is kept apart from
the encrypted file. Each entry carries its own delete date (processing date + min days). Purging re-encrypts what is left,
and when nothing is left the key and file are destroyed. No API returns the sealed values: retrieval for an authorised
State request is a manual legal workflow.
"""
import json
import os
import sqlite3
from datetime import date, timedelta
from pathlib import Path
from typing import Any, Dict, List

from cryptography.hazmat.primitives.ciphers.aead import AESGCM

from . import erasure

DATE_COLS = ("created_at", "opened_at", "ts", "date")


def _day(value: Any, fallback: date) -> date:
    try:
        return date.fromisoformat(str(value)[:10])
    except (ValueError, TypeError):
        return fallback


def capture(db_path: Path, runtime_root: Path, actions: List[Dict], datamap: Dict, today: date, min_days: int) -> List[Dict]:
    """Original personal values of what an erasure is about to change: database rows and application-log lines.
    Copies in exports, caches and backups are duplicates and are erased, not held. Kept in memory only."""
    entries: List[Dict] = []
    conn = sqlite3.connect(db_path, timeout=10.0)
    conn.row_factory = sqlite3.Row
    try:
        table_cols: Dict[str, List[str]] = {}
        log_lines: Dict[str, List[int]] = {}
        for a in actions:
            if a["op"] == "retain":
                continue
            loc = a["location"]
            e = erasure.entry_for(datamap, loc)
            if loc.startswith("shop.db:"):
                table, pk = erasure._safe(e["table"]), erasure._safe(e["pk"], erasure._PK_OK)
                cols = [erasure._safe(c, e["pii_fields"]) for c in a["fields"]]
                if table not in table_cols:
                    table_cols[table] = [r[1] for r in conn.execute("PRAGMA table_info(%s)" % table)]
                dcol = next((c for c in DATE_COLS if c in table_cols[table]), None)
                sel = ", ".join(dict.fromkeys(cols + ([dcol] if dcol else [])))
                row = conn.execute("SELECT %s FROM %s WHERE %s=?" % (sel, table, pk), (erasure._key_value(a["record_key"]),)).fetchone()
                if row is None:
                    continue
                processed = _day(row[dcol], today) if dcol else today
                entries.append({"kind": "db", "location": loc, "record_key": a["record_key"], "values": {c: row[c] for c in cols},
                                "processed_at": processed.isoformat(), "delete_after": (processed + timedelta(days=min_days)).isoformat()})
            elif e["layer"] == "log" and a["op"] == "redact_text":
                log_lines.setdefault(loc, []).append(erasure._line_no(a["record_key"]))
        for loc, numbers in log_lines.items():
            wanted = set(numbers)
            with open(Path(runtime_root) / loc, encoding="utf-8", newline="") as fh:
                for n, line in enumerate(fh, 1):
                    if n in wanted:
                        processed = _day(line[:10], today)
                        entries.append({"kind": "log", "location": loc, "record_key": "%s:%d" % (loc, n), "line": line.rstrip("\r\n"),
                                        "processed_at": processed.isoformat(), "delete_after": (processed + timedelta(days=min_days)).isoformat()})
    finally:
        conn.close()
    # Anything already a year old is past the minimum: it is erased now, not sealed.
    return [e for e in entries if e["delete_after"] > today.isoformat()]


def _paths(store, hold_dir: Path, hold_id: str):
    return Path(hold_dir) / (hold_id + ".bin"), Path(store.keys_dir) / "hold" / (hold_id + ".key")


def _plain(entries: List[Dict]) -> bytes:
    return json.dumps({"entries": entries}, sort_keys=True, separators=(",", ":")).encode("utf-8")


def _encrypt(key: bytes, hold_id: str, entries: List[Dict]) -> bytes:
    nonce = os.urandom(12)
    return nonce + AESGCM(key).encrypt(nonce, _plain(entries), hold_id.encode("utf-8"))


def _write(path: Path, data: bytes) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_name(path.name + ".tmp")
    tmp.write_bytes(data)
    try:
        os.chmod(tmp, 0o600)
    except OSError:
        pass
    os.replace(tmp, path)


def _destroy(path: Path) -> None:
    try:
        if path.exists():
            path.write_bytes(b"\x00" * path.stat().st_size)
            path.unlink()
    except OSError:
        path.unlink(missing_ok=True)


def summarise(entries: List[Dict]) -> Dict[str, Any]:
    cats: Dict[str, int] = {}
    locs: Dict[str, int] = {}
    for e in entries:
        cats[e["kind"]] = cats.get(e["kind"], 0) + 1
        locs[e["location"]] = locs.get(e["location"], 0) + 1
    dates = sorted(e["delete_after"] for e in entries)
    return {"items": len(entries), "categories": cats, "locations": locs,
            "first_delete_after": dates[0] if dates else None, "last_delete_after": dates[-1] if dates else None}


def seal(store, hold_dir: Path, hold_id: str, request_id: str, subject_ref: str, entries: List[Dict], sealed_at: str) -> Dict[str, Any]:
    bpath, kpath = _paths(store, hold_dir, hold_id)
    key = AESGCM.generate_key(256)
    _write(kpath, key)
    _write(bpath, _encrypt(key, hold_id, entries))
    s = summarise(entries)
    store.hold_put({"hold_id": hold_id, "subject_ref": subject_ref, "request_id": request_id, "sealed_at": sealed_at,
                    "items_total": s["items"], "items_remaining": s["items"], "categories_json": json.dumps(s["categories"]),
                    "locations_json": json.dumps(s["locations"]), "next_delete_after": s["first_delete_after"],
                    "last_delete_after": s["last_delete_after"], "digest": store.hmac_value(_plain(entries).decode("utf-8")),
                    "status": "held", "purged_at": None})
    return {"hold_id": hold_id, "sealed_at": sealed_at, **s}


def open_entries(store, hold_dir: Path, hold_id: str) -> List[Dict]:
    bpath, kpath = _paths(store, hold_dir, hold_id)
    blob, key = bpath.read_bytes(), kpath.read_bytes()
    return json.loads(AESGCM(key).decrypt(blob[:12], blob[12:], hold_id.encode("utf-8")))["entries"]


def verify(store, hold_dir: Path, row: Dict) -> bool:
    """Decrypts in memory and checks the count and digest. Never returns or logs the values."""
    try:
        entries = open_entries(store, hold_dir, row["hold_id"])
        return len(entries) == row["items_remaining"] and store.hmac_value(_plain(entries).decode("utf-8")) == row["digest"]
    except Exception:
        return False


def purge_due(store, hold_dir: Path, row: Dict, today: date) -> Dict[str, int]:
    entries = open_entries(store, hold_dir, row["hold_id"])
    keep = [e for e in entries if e["delete_after"] > today.isoformat()]
    purged = len(entries) - len(keep)
    if not purged:
        return {"purged": 0, "remaining": len(keep)}
    bpath, kpath = _paths(store, hold_dir, row["hold_id"])
    if keep:
        _write(bpath, _encrypt(kpath.read_bytes(), row["hold_id"], keep))
        store.hold_update(row["hold_id"], items_remaining=len(keep), digest=store.hmac_value(_plain(keep).decode("utf-8")),
                          next_delete_after=min(e["delete_after"] for e in keep))
    else:
        _destroy(kpath)      # destroying the key makes any stray copy of the file unreadable
        _destroy(bpath)
        store.hold_update(row["hold_id"], items_remaining=0, status="purged", next_delete_after=None,
                          purged_at=today.isoformat())
    return {"purged": purged, "remaining": len(keep)}


def discard(store, hold_dir: Path, hold_id: str) -> None:
    """Used when an erasure fails after sealing: nothing may be left behind."""
    bpath, kpath = _paths(store, hold_dir, hold_id)
    _destroy(kpath)
    _destroy(bpath)
    store.hold_delete(hold_id)
