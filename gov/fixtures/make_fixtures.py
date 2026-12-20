"""Regenerates the sample API responses in this folder from the real engine modules.
Run from the repo root:  python governance/fixtures/make_fixtures.py
Reads a temporary copy of the seed app; writes only JSON files next to this script."""
import json
import sqlite3
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tests" / "unit"))
import _helpers as h  # noqa: E402
from gov import breach_rules, certificate, erasure, ledger, lineage, notices  # noqa: E402
from gov.contracts import GUIDANCE_NOTICE  # noqa: E402

OUT = Path(__file__).resolve().parent
dm, pol = h.datamap(), h.policy()
root = h.temp_seed()
try:
    ids = h.ids_for(root)
    dump = lambda name, obj: (OUT / (name + ".json")).write_text(json.dumps(obj, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")

    dump("datamap", {"fields": dm["fields"]})
    fields_by_purpose = {}
    for f in dm["fields"]:
        for p in f["purposes"]:
            fields_by_purpose.setdefault(p, []).append(f["location"])
    toggle = ["marketing_sms", "marketing_email", "analytics"]
    dump("consent_user_402", {"user_id": "user_402", "is_minor": False, "guardian_verified": False, "purposes": [
        {"purpose": p, "fields": fields_by_purpose.get(p, []),
         "state": "granted" if p == "marketing_sms" else "not_recorded", "updated_at": "2026-12-20T10:00:00+05:30",
         "enforced_action": "POST /api/marketing/send" if p == "marketing_sms" else None}
        for p in toggle]})

    secret, prev, rows = b"demo-secret", ledger.GENESIS, []
    ref = ledger.subject_ref(secret, "user_402")
    for i, (t, d) in enumerate([("consent.granted", {}), ("action.blocked", {"reason": "not_recorded"}),
                                ("consent.withdrawn", {})], 1):
        ev = ledger.make_event(prev, i, "2026-12-20T10:0%d:00+05:30" % i, "2026-12-20T10:0%d:00" % i, t,
                               "data_principal", ref, "marketing_sms", d)
        rows.append(ev); prev = ev["hash"]
    dump("ledger", {"events": rows})
    dump("ledger_verify", ledger.verify(rows))

    scan = lineage.scan(root, ids, dm)
    dump("lineage_user_402", {"subject_ref": ref, "findings": scan["findings"], "summary": lineage.summarise(scan["findings"], dm),
                              "possible_matches": scan["possible_matches"], "searched_locations": scan["searched_locations"]})

    keys = certificate.generate_keypair()
    body = certificate.build({"request_id": "req_demo", "subject_ref": ref, "trigger": "on_demand",
        "requested_at": "2026-12-20T11:00:00+05:30", "completed_at": "2026-12-20T11:00:02+05:30",
        "findings_before": scan["findings"], "remaining_after": {}, "file_hashes": {},
        "integrity_checks": {"orphans": 0, "sums_unchanged": True}, "ledger_head_hash": prev}, dm, ids)
    sig = certificate.sign(body, keys["private"])
    dump("certificate", {"body": body, "signature_b64": sig, "public_key_b64": __import__("base64").b64encode(keys["public"]).decode(),
                         "fingerprint": certificate.fingerprint(keys["public"])})
    dump("erasure", {"requests": [{"request_id": "req_demo", "subject_ref": ref, "trigger": "on_demand",
        "status": "completed", "requested_at": body["requested_at"], "completed_at": body["completed_at"], "cert_id": body["cert_id"]}]})

    with open(root / "logs/access.log", encoding="utf-8") as fh:
        base = breach_rules.baseline(fh)
    c = sqlite3.connect(root / "shop.db"); c.row_factory = sqlite3.Row
    urows = [dict(r) for r in c.execute("select * from users")]; c.close()
    ev = {"ts": "2026-11-20T18:00:00", "actor": "staff_9", "endpoint": "/api/admin/export?table=users",
          "table": "users", "rows": len(urows), "user_ids": [u["id"] for u in urows], "fields": []}
    res = breach_rules.evaluate(ev, base, [], pol["breach"])
    inc = breach_rules.build_incident(ev, urows, "users", res, ev["ts"], pol["breach"]["report_due_hours"])
    dump("incidents", {"incidents": [{**inc, "people": inc["people"][:3], "people_truncated_for_fixture": True}]})
    person = {**next(p for p in inc["people"] if p["user_id"] == "user_402"), "first_name": "Ananya"}
    dump("alerts_user_402", {l: notices.render_alert(person, inc, l, pol["privacy_contact"]) for l in ("en", "hi", "kn")})
    dump("regulator_draft", notices.render_regulator_draft(inc, pol["privacy_contact"]))
    dump("outbox", [{"kind": "retention_notice", "subject_ref": ref, "lang": "en", "created_at": "2027-11-04T09:00:00",
        "body": notices.render_retention_notice({"first_name": "Ananya"}, "2026-11-06", "2027-11-06", 48, "en", pol["privacy_contact"])}])
    print("fixtures written:", len(list(OUT.glob("*.json"))))
finally:
    h.cleanup(root)
