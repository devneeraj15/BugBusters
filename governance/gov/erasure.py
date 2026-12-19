"""Erasure planning and application. Owner: P2.

plan()         pure: findings + datamap -> ordered list of Actions
apply_db()     runs the DB actions on a connection the CALLER owns (P1 wraps it in a transaction)
rewrite_file() writes a changed COPY of a log/JSON file to dst (P1 does the atomic os.replace)
residual()     findings that should be gone after erasure (everything except retained items)

Erasing never deletes rows other tables point at: users become tombstones, orders keep their
business columns, so there are no broken links.
"""
import hashlib
import json
import re
from typing import Dict, List, Optional

from .identity import redact_text
from .lineage import entry_for

_IDENT = re.compile(r"^[A-Za-z_][A-Za-z0-9_]*$")
_PK_OK = {"id", "rowid"}
ORDER = {"anonymise": 0, "null_fields": 1, "redact_text": 2, "delete_row": 3, "delete_key": 4, "retain": 5}


def plan(findings: List[Dict], datamap: Dict) -> List[Dict]:
    actions = []
    for f in findings:
        e = entry_for(datamap, f["location"])
        op = e["action"]
        fields = [x for x in f["fields"] if x in e["pii_fields"]] or list(f["fields"])
        actions.append({"location": f["location"], "record_key": f["record_key"], "op": op,
                        "fields": fields, "reason": e["reason"]})
    return sorted(actions, key=lambda a: (ORDER[a["op"]], a["location"], a["record_key"]))


def residual(findings: List[Dict], datamap: Dict) -> List[Dict]:
    return [f for f in findings if entry_for(datamap, f["location"])["action"] != "retain"]


def _safe(name: str, allowed=None) -> str:
    if not _IDENT.match(name) or (allowed is not None and name not in allowed):
        raise ValueError("unsafe identifier: %r" % name)
    return name


def _key_value(raw: str):
    return int(raw) if raw.lstrip("-").isdigit() else raw


def apply_db(conn, actions: List[Dict], datamap: Dict, cert_id: str = "pending") -> Dict[str, int]:
    """Apply sqlite actions. Does not commit or roll back; the caller owns the transaction."""
    counts: Dict[str, int] = {}
    for a in actions:
        if not a["location"].startswith("shop.db:"):
            continue
        e = entry_for(datamap, a["location"])
        table, pk = _safe(e["table"]), _safe(e["pk"], _PK_OK)
        key = _key_value(a["record_key"])
        if a["op"] == "retain":
            continue
        if a["op"] == "delete_row":
            sql, args = "DELETE FROM %s WHERE %s=?" % (table, pk), (key,)
        else:
            cols = [_safe(c, e["pii_fields"]) for c in a["fields"]]
            if a["op"] == "anonymise":
                sets = ["%s=%s" % (c, "'[erased]'" if c == "name" else "NULL") for c in cols]
                args = (key,)
            elif a["op"] == "null_fields":
                sets, args = ["%s=NULL" % c for c in cols], (key,)
            elif a["op"] == "redact_text":
                sets, args = ["%s=?" % c for c in cols], tuple(["[erased: %s]" % cert_id] * len(cols)) + (key,)
            else:
                raise ValueError("op not valid for sqlite: %s" % a["op"])
            sql = "UPDATE %s SET %s WHERE %s=?" % (table, ", ".join(sets), pk)
        cur = conn.execute(sql, args)
        counts[a["location"]] = counts.get(a["location"], 0) + cur.rowcount
    return counts


def file_sha256(path) -> str:
    h = hashlib.sha256()
    with open(path, "rb") as fh:
        for chunk in iter(lambda: fh.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def _line_no(key: str) -> int:
    return int(key.split(":")[1])


def rewrite_file(src, dst, actions: List[Dict], ids: Dict, datamap: Dict) -> Dict:
    """Write a copy of src to dst with this file's actions applied. Returns counts and hashes."""
    mine = [a for a in actions if not a["location"].startswith("shop.db:")]
    location = mine[0]["location"] if mine else None
    changed = 0
    if location is None:
        data = open(src, "rb").read()
        open(dst, "wb").write(data)
    elif entry_for(datamap, location)["layer"] == "log":
        lines = {_line_no(a["record_key"]) for a in mine if a["op"] == "redact_text"}
        out = []
        with open(src, encoding="utf-8", newline="") as fh:
            for n, line in enumerate(fh, 1):
                if n in lines:
                    new = redact_text(line, ids)
                    if "ticket_opened" in new:
                        new = re.sub(r'msg="[^"]*"', 'msg="[erased]"', new)
                    changed += new != line
                    line = new
                out.append(line)
        with open(dst, "w", encoding="utf-8", newline="") as fh:
            fh.writelines(out)
    else:
        with open(src, encoding="utf-8") as fh:
            data = json.load(fh)
        deletes = []
        for a in mine:
            if a["op"] == "delete_key":
                changed += data.pop(a["record_key"], None) is not None
                continue
            idx = int(a["record_key"].split(":")[1])
            if a["op"] == "delete_row":
                deletes.append(idx)
            elif a["op"] in ("null_fields", "anonymise"):
                for f in a["fields"]:
                    data[idx][f] = "[erased]" if (a["op"] == "anonymise" and f == "name") else None
                changed += 1
        for idx in sorted(set(deletes), reverse=True):
            del data[idx]
            changed += 1
        with open(dst, "w", encoding="utf-8", newline="\n") as fh:
            json.dump(data, fh, indent=1)
    return {"location": location, "changed": changed,
            "sha256_before": file_sha256(src), "sha256_after": file_sha256(dst)}
