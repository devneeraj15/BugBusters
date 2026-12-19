# Brief for P1 (Google Antigravity): runtime and integration

Read [AGENTS.md](../AGENTS.md) first (hard rules, ownership, git workflow). Plan and timeline:
[PLAN.md](PLAN.md). This file is everything you need to build your half.

> Guidance only. This tool helps with privacy tasks; it does not make any organisation
> legally compliant and is not legal advice.

## Your role in one line

You own every **side effect**: the server, hooks, `governance.db`, transactions, file swaps,
scheduler, scripts and live tests. P2 (Claude) already wrote the **pure logic** you call. P2 modules
never write to live files; you do.

## State of the repo when you start

Done by P2 and merged in this PR (37 passing unit tests, run `python -m unittest discover governance/tests/unit`):

| Module | What you call |
|---|---|
| `gov/contracts.py` | Constants and TypedDicts. **You own this file**; it is already seeded. |
| `gov/ledger.py` | `make_event(prev_hash, seq, ts, sim_ts, type_, actor, subject, purpose, details)` returns a row dict with `payload_json`, `prev_hash`, `hash`. `verify(rows)` returns `{ok,length,head,broken_at}`. `subject_ref(secret, user_id)`. `GENESIS`. |
| `gov/policy.py` | `decide(user, purpose, state, now)` returns `{allow, reason, purpose}`. `user` needs `dob` and optional `guardian_verified`. |
| `gov/identity.py` | `identifier_set(user_row)`, `normalise_phone`, `text_matches`, `redact_text`, `contains_pii`. |
| `gov/lineage.py` | `scan(root, ids, datamap)` returns `{findings, possible_matches, searched_locations}`. `summarise(findings, datamap)`. Read-only. `root` = the runtime copy of `seed_app`. |
| `gov/erasure.py` | `plan(findings, datamap)`, `apply_db(conn, actions, datamap, cert_id)` (you own commit/rollback), `rewrite_file(src, dst, actions_for_that_file, ids, datamap)` (writes a copy to `dst`; you `os.replace`), `residual(findings, datamap)`, `file_sha256(path)`. |
| `gov/breach_rules.py` | `baseline(access_log_lines)`, `evaluate(event, base, window, cfg)`, `build_incident(event, rows, table, result, detected_at, report_due_hours)`. `cfg` = `policy.json["breach"]`. |
| `gov/notices.py` | `render_alert(person, incident, lang, contact)`, `render_retention_notice(person, last_activity, erase_at, hours, lang, contact)`, `render_regulator_draft(incident, contact)`. `lang` is `en`, `hi` or `kn`. `person` may carry `first_name` (read it from the DB at send time; never store it). |
| `gov/certificate.py` | `generate_keypair()`, `build(result, datamap, ids)`, `sign(body, private)`, `verify(body, sig, public)`, `to_html(body, sig, public)`, `fingerprint(public)`. |
| `config/data_map.json`, `config/policy.json` | Field-by-purpose map for 10 locations; thresholds and retention values. |
| `dashboard/` | Vanilla JS 3-tab UI. It already calls the endpoints below. Serve `dashboard/` at `/gov/`. |
| `fixtures/*.json` | Sample responses in the exact shapes the dashboard expects. Compare your API output to these. |

## Your files (create these)

```
governance/run_governed.py        entrypoint
governance/gov/store.py           governance.db schema + small DAO
governance/gov/hooks.py           GovernedH, q/log wrappers, request context
governance/gov/api.py             /gov/api/* router and static /gov/
governance/gov/orchestrator.py    erasure pipeline with rollback
governance/gov/scheduler.py       simulated clock + retention job
governance/tests/e2e/             live tests against the running server
governance/scripts/               reset_demo.sh, check_ownership.sh, demo.sh, restore_backup.py, verify_cert.py
```

## Step by step

### 1. Runtime copy and drop-in (do this first, about 45 min)
- `scripts/reset_demo.sh`: delete `runtime/`, copy `ps6_seed_app/seed_app` to `runtime/seed_app`, delete `governance.db`. Never run the seed's `seed.py`. (`runtime/` is gitignored.)
- `run_governed.py`: add `runtime/seed_app` to `sys.path`, `import app`. Safe, because the server start in `app.py` is behind `if __name__ == "__main__"`. `app.HERE` then points at the runtime copy.
- Wrap the module-level `app.q` and `app.log` (the handlers look them up at call time). Define `class GovernedH(app.H)` overriding `do_GET` and `do_POST`, serve with `ThreadingHTTPServer(("0.0.0.0", 8000), GovernedH)`.
- **Golden test:** before wrapping, record the JSON for `GET /api/users/user_402`, `GET /api/orders/user_402`, `GET /api/admin/export?table=tickets` and `POST /api/marketing/send/user_402` (the last needs consent, so compare the seed handler directly). The pass-through server must return byte-identical bodies. Also assert `sha256sum runtime/seed_app/app.py` equals the hash in AGENTS.md.
- If the subclass approach breaks the seed for more than 30 minutes, fall back to a stdlib reverse proxy on :8080 in front of the untouched :8000 (see PLAN.md risk table) and say so in the README.
- SQLite threads: one global write lock plus `timeout=10`, or fall back to the single-threaded `HTTPServer`.

### 2. `governance.db` schema (`store.py`)
Create these tables on startup (do not change seed tables):

```sql
CREATE TABLE consent_state(user_id TEXT, purpose TEXT,
  state TEXT CHECK(state IN('granted','withdrawn','not_recorded')),
  guardian_verified INT DEFAULT 0, updated_at TEXT, PRIMARY KEY(user_id,purpose));
CREATE TABLE ledger(seq INTEGER PRIMARY KEY, ts TEXT, sim_ts TEXT, type TEXT, subject_ref TEXT, actor TEXT,
  payload_json TEXT, prev_hash TEXT, hash TEXT UNIQUE);
CREATE TRIGGER ledger_no_update BEFORE UPDATE ON ledger BEGIN SELECT RAISE(ABORT,'append-only'); END;
CREATE TRIGGER ledger_no_delete BEFORE DELETE ON ledger BEGIN SELECT RAISE(ABORT,'append-only'); END;
CREATE TABLE erasure_requests(request_id TEXT PRIMARY KEY, subject_ref TEXT, trigger TEXT, status TEXT,
  requested_at TEXT, completed_at TEXT, cert_id TEXT);
CREATE TABLE erasure_tombstones(subject_ref TEXT, identifiers_hmac_json TEXT, erased_at TEXT, cert_id TEXT);
CREATE TABLE certificates(cert_id TEXT PRIMARY KEY, request_id TEXT, body_json TEXT, signature_b64 TEXT, created_at TEXT);
CREATE TABLE retention_schedule(user_id TEXT PRIMARY KEY, last_activity TEXT, notice_at TEXT, erase_at TEXT,
  notice_sent_at TEXT, status TEXT);
CREATE TABLE access_events(id INTEGER PRIMARY KEY, ts TEXT, actor TEXT, endpoint TEXT, tbl TEXT, rows INT,
  user_ids_json TEXT, fields_json TEXT);
CREATE TABLE incidents(id TEXT PRIMARY KEY, detected_at TEXT, body_json TEXT, status TEXT);
CREATE TABLE outbox(id INTEGER PRIMARY KEY, kind TEXT, subject_ref TEXT, lang TEXT, body TEXT, created_at TEXT);
CREATE TABLE sim_clock(id INTEGER PRIMARY KEY CHECK(id=1), offset_seconds INT DEFAULT 0);
```

Key material: a server secret for `subject_ref` and an Ed25519 key pair from `certificate.generate_keypair()`, saved under `governance/keys/` (gitignored), created on first start.

Ledger append: read the last row's `hash` (or `GENESIS`), call `ledger.make_event(...)`, insert. Do it inside one transaction under the write lock so the chain cannot fork.

### 3. Consent enforcement (the checkpoint H3.5 slice)
- In `GovernedH.do_POST`, for `/api/marketing/send/<id>`: load the user row, read `consent_state` for `(user, "marketing_sms")` (missing means `not_recorded`), call `policy.decide(...)`. If denied, return **403** with
  `{"blocked": true, "purpose": "marketing_sms", "reason": "<consent_withdrawn|not_recorded|minor_no_guardian>", "ledger_seq": n, "guidance": GUIDANCE_NOTICE}` and append an `action.blocked` event. If allowed, call the seed handler unchanged.
- `POST /gov/api/consent/<uid>` body `{"purpose","action":"grant|withdraw","actor","verified_by":"demo_pin"}`: reject a missing or wrong demo PIN with 403; only `USER_TOGGLEABLE` purposes; upsert `consent_state`; append `consent.granted` or `consent.withdrawn`; reply `{"purpose","state","ledger_seq","hash"}`. Grant and withdraw are the same call with a different `action` (same ease, 1 click).
- `GET /gov/api/consent/<uid>` shape: see `fixtures/consent_user_402.json`. `fields` per purpose come from `data_map.json` `fields[].purposes`.

### 4. Access capture and breach (H3.5 to H6)
- Request context (thread-local): `actor` from header `X-Actor` (default `unknown`), endpoint, sim time.
- In the `q` wrapper, after the real query returns rows for `users`, `orders` or `tickets` on a **read endpoint**, create an `AccessEvent` with row count, `user_ids` and the table. Do not log row values.
- Load `breach_rules.baseline` once from `runtime/seed_app/logs/access.log`; keep a short in-memory window of recent events for `R-VELOCITY`.
- If `evaluate(...)["is_incident"]`: `build_incident(...)`, store in `incidents`, append `incident.detected`, render alerts for every person and the regulator draft (append `incident.alerts_drafted`, `incident.regulator_draft`), store alert bodies in `outbox` (kind `breach_alert`).
- **Alert, do not block** the export by default; an env var `ENFORCE_EXPORT_BLOCK=1` may return 403.
- Endpoints: `GET /gov/api/incidents`, `/incidents/<id>`, `/incidents/<id>/alerts?lang=en|hi|kn&user=<uid>`, `/incidents/<id>/regulator-draft` (and `.md`), `GET /gov/api/outbox`. `first_name` for an alert is looked up from `shop.db` at render time.

### 5. Erasure orchestrator (H3.5 to H6)
`orchestrator.erase(user_id, trigger)`:
1. Insert `erasure_requests` row; append `erasure.requested`.
2. `ids = identity.identifier_set(row)`; `scan = lineage.scan(runtime_root, ids, datamap)`; `actions = erasure.plan(scan["findings"], datamap)`.
3. Snapshot every file that will change (copy next to it); record `file_sha256` before.
4. Open a SQLite transaction on `shop.db` (set `PRAGMA foreign_keys=ON` on this connection), `erasure.apply_db(conn, actions, datamap, cert_id)`.
5. For each file: `erasure.rewrite_file(src, tmp, actions_for_file, ids, datamap)`; after everything succeeds commit the DB and `os.replace(tmp, src)` per file.
6. Re-scan; `erasure.residual(...)` must be `[]`. Integrity checks: orphan join count 0, `PRAGMA foreign_key_check` empty, order count and sums equal to before (store `{"orphans":0,"sums_unchanged":true}`).
7. Insert `erasure_tombstones` (HMAC of each identifier) so `scripts/restore_backup.py` can re-apply erasures after a restore.
8. Build, sign and store the certificate; append `erasure.completed` and `certificate.issued`; the ledger head goes into the certificate (`ledger_head_hash`).
9. On any failure: roll back the DB, restore file snapshots, set status `rolled_back`, append `erasure.failed`.
- `POST /gov/api/erasure/<uid>` body `{"trigger":"on_demand","dry_run":false,"verified_by":"demo_pin"}`; `dry_run` returns the plan only. `GET /gov/api/erasure`, `GET /gov/api/certificates/<cert_id>[.html]`, `GET /gov/api/pubkey`, `GET /gov/api/lineage/<uid>` (use `lineage.summarise` for the `summary` the dashboard shows; fixture shows the shape).

### 6. Retention with a simulated clock (`scheduler.py`)
- `sim_now = real_now + sim_clock.offset_seconds`. `GET/POST /gov/api/clock` with `{"advance_days":n}` or `{"set":"ISO"}`.
- Policy in `policy.json["retention"]`: `inactive_months` 12, `notice_hours` 48. `last_activity = max(users.created_at, orders.created_at, tickets.created_at)`; `erase_at = last_activity + 12 months`; `notice_at = erase_at - 48 h`. For `user_402` the last order is 2026-11-06, so notice is 2027-11-04 and erasure 2027-11-06.
- `POST /gov/api/retention/run`: for people past `notice_at` without a notice, render `notices.render_retention_notice`, insert into `outbox`, append `erasure.notice_sent`. For people past `erase_at` with no newer activity, run `orchestrator.erase(uid, "retention_expiry")`. `GET /gov/api/retention/queue` shows due notices and erasures. No background thread needed.

### 7. Dashboard
Serve `governance/dashboard/` at `/gov/`. The JS is P2's; ask P2 for UI changes, do not edit it. Open `/gov/` and click through all three tabs against live data; open `/gov/?fixtures=1` to compare with the sample data.

### 8. Scripts and tests
- `scripts/check_ownership.sh`: pre-commit hook; read `WORKER=p1|p2` (env) and reject staged paths owned by the other worker (table in AGENTS.md).
- `scripts/demo.sh`: the demo script in PLAN.md section 7 as curl and sqlite3 commands.
- `scripts/restore_backup.py`: restore `data/backups/users_backup_*.json` then re-apply `erasure_tombstones` so an erased person is not brought back.
- `scripts/verify_cert.py <cert_id>`: fetch the certificate and public key, call `certificate.verify`, print valid or invalid.
- `tests/e2e/`: start the server on a temp copy on a free port, then assert with `urllib` and `sqlite3`: 403 then 200 then 403 for `user_402`; ledger verify ok and a tamper on a copy gives `broken_at`; erasure results (tombstone row, 0 orphans, 1037 orders, total 848713, Nov-2026 70470 over 80, phone and email absent from logs and data, `GET /api/orders/user_402` still returns 5); export as `staff_9` creates an incident with 500 people and 7 fields; retention run after clock advance. Also assert `app.py` hash unchanged.

## Checkpoints you must hit

| When | Proof |
|---|---|
| H0.75 | Pass-through server returns byte-identical golden responses; `app.py` hash unchanged |
| H3.5 | Marketing 403, grant gives 200, withdraw gives 403 with a ledger event; ledger verify ok; lineage endpoint returns the 10-location table |
| H6 | Erasure, retention and breach flows work on the real DB (PLAN.md checkpoint H6) |
| H7.75 | Fresh `reset_demo.sh` and `run_governed.py` then the demo passes twice; feature freeze |

## Rules of thumb

- Anything a P2 module cannot do, ask P2; do not edit its file. Contract changes go through `docs/CONTRACT_CHANGES.md`.
- Never put personal values in the ledger, certificates, incidents or `outbox` bodies for the ledger. `subject_ref` only. (Alert bodies in `outbox` are drafts for the person and may hold their first name.)
- Commit as `p1: ...`, pull `--rebase` before each push, push only paths you own.
- Run P2's unit tests before every push; they must stay green.
