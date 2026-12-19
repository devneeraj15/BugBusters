"""Data lineage: find one person's data across the app's storage. Read-only. Owner: P2.

scan(root, ids, datamap) walks every location in config/data_map.json (10 locations: 4 SQLite
tables, 2 flat logs, 4 JSON file families) and returns Findings. Matching uses the user ID,
normalised email and normalised phone. A name alone is never enough: those records go to
"possible_matches" for human review and are never erased automatically.
"""
import fnmatch
import json
import os
import re
import sqlite3
from pathlib import Path
from typing import Dict, List

from .identity import STRONG_KINDS, best_kind, has_value, text_matches

PII_LOG_FIELDS = ("name", "phone", "email", "address")
MAX_POSSIBLE = 20


def entry_for(datamap: Dict, location: str) -> Dict:
    """Find the datamap entry for a (possibly expanded) location."""
    for e in datamap["locations"]:
        if e["location"] == location or fnmatch.fnmatch(location, e["location"]):
            return e
    raise KeyError(location)


def _files(root: Path, entry: Dict) -> List[str]:
    pattern = entry["location"]
    base = pattern.split("/")[0]
    out = []
    for dirpath, _dirs, names in os.walk(root / base):
        for n in names:
            rel = os.path.relpath(os.path.join(dirpath, n), root).replace("\\", "/")
            if fnmatch.fnmatch(rel, pattern):
                out.append(rel)
    return sorted(out)


def _finding(entry, location, key, fields, kind):
    return {"layer": entry["layer"], "location": location, "record_key": str(key),
            "fields": fields, "match_kind": kind, "count": 1}


def _scan_sqlite(root: Path, entry: Dict, ids: Dict, found: List, possible: List):
    db_path = root / "shop.db"
    conn = sqlite3.connect(db_path.as_uri() + "?mode=ro", uri=True)
    conn.row_factory = sqlite3.Row
    try:
        for row in conn.execute("SELECT %s AS _pk, * FROM %s" % (entry["pk"], entry["table"])):
            rec = dict(row)
            kinds = set()
            if entry.get("user_col") and rec.get(entry["user_col"]) == ids["user_id"]:
                kinds.add("user_id")
            for f in entry["pii_fields"]:
                if isinstance(rec.get(f), str):
                    kinds |= text_matches(rec[f], ids)
            strong = kinds & set(STRONG_KINDS)
            if strong:
                fields = [f for f in entry["pii_fields"] if has_value(rec.get(f))]
                if fields:
                    found.append(_finding(entry, entry["location"], rec["_pk"], fields, best_kind(strong)))
            elif "name" in kinds:
                possible.append({"location": entry["location"], "record_key": str(rec["_pk"]), "match_kind": "name"})
    finally:
        conn.close()


def _scan_log(root: Path, entry: Dict, location: str, ids: Dict, found: List, possible: List):
    retain = entry["action"] == "retain"
    with open(root / location, encoding="utf-8", newline="") as fh:
        for n, line in enumerate(fh, 1):
            kinds = text_matches(line, ids)
            strong = kinds & set(STRONG_KINDS)
            if strong:
                if retain:
                    fields = ["user_id"] if "user_id" in strong else []
                else:
                    fields = [f for f in PII_LOG_FIELDS if f in kinds]
                    if re.search(r'msg="(?!\[erased)', line):
                        fields.append("msg")
                if fields:
                    found.append(_finding(entry, location, "line:%d" % n, fields, best_kind(strong)))
            elif "name" in kinds:
                possible.append({"location": location, "record_key": "line:%d" % n, "match_kind": "name"})


def _record_kinds(rec: Dict, user_col: str, key, ids: Dict, pii_fields) -> set:
    kinds = set()
    owner = key if user_col == "__key__" else rec.get(user_col)
    if owner == ids["user_id"]:
        kinds.add("user_id")
    for f in pii_fields:
        if isinstance(rec.get(f), str):
            kinds |= text_matches(rec[f], ids)
    return kinds


def _scan_json(root: Path, entry: Dict, location: str, ids: Dict, found: List, possible: List):
    with open(root / location, encoding="utf-8") as fh:
        data = json.load(fh)
    if entry["json_shape"] == "dict":
        items = [(k, v) for k, v in data.items()]
    else:
        items = [("index:%d" % i, v) for i, v in enumerate(data)]
    for key, rec in items:
        # session_cache keys are user IDs; match on the key and on emails inside the value.
        owner_key = key if entry["json_shape"] == "dict" else None
        kinds = _record_kinds(rec, entry["user_col"], owner_key, ids, entry["pii_fields"])
        strong = kinds & set(STRONG_KINDS)
        if strong:
            fields = [f for f in entry["pii_fields"] if has_value(rec.get(f))]
            if fields:
                found.append(_finding(entry, location, key, fields, best_kind(strong)))
        elif "name" in kinds:
            possible.append({"location": location, "record_key": str(key), "match_kind": "name"})


def scan(root, ids: Dict, datamap: Dict) -> Dict:
    """Return {"findings": [...], "possible_matches": [...], "searched_locations": 10}."""
    root = Path(root)
    found: List[Dict] = []
    possible: List[Dict] = []
    for entry in datamap["locations"]:
        if entry["layer"] == "sqlite":
            _scan_sqlite(root, entry, ids, found, possible)
        else:
            for location in _files(root, entry):
                (_scan_log if entry["layer"] == "log" else _scan_json)(root, entry, location, ids, found, possible)
    return {"findings": found, "possible_matches": possible[:MAX_POSSIBLE],
            "possible_total": len(possible), "searched_locations": len(datamap["locations"])}


def summarise(findings: List[Dict], datamap: Dict) -> List[Dict]:
    """One row per datamap location: how many records were found (0 counts as 'searched, none found')."""
    rows = []
    for e in datamap["locations"]:
        n = sum(f["count"] for f in findings if fnmatch.fnmatch(f["location"], e["location"]))
        rows.append({"layer": e["layer"], "location": e["location"], "found": n, "action": e["action"]})
    return rows
