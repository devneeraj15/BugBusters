# Module guide: what every file does and why

> Guidance only. This tool helps with privacy tasks; it does not make any organisation
> legally compliant and is not legal advice.

This is the reference for anyone who has to explain, extend or debug ConsentMesh. Start with
section 1 for the big picture, then jump to the file you care about. Owners are P1 (Antigravity) and
P2 (Claude); see [WORK_SPLIT.md](WORK_SPLIT.md). Test coverage is listed per module so you can see
what is proven and what is not. [VERIFICATION.md](VERIFICATION.md) holds the latest test-run report.

## 1. Big picture

### 1.1 The one idea

The seed shop app has no consent checks, no erasure and no breach detection, and we may not edit it
(`app.py` hash is checked). So ConsentMesh runs **in the same process**: `run_governed.py` imports the
unmodified `app.py`, wraps two of its functions (`q` for database reads, `log` for log writes) and
subclasses its request handler. Everything the seed already does keeps working; our code sits in front
of the one action that consent must block, watches reads for breaches, and adds `/gov/*`.

```mermaid
flowchart LR
  C[curl / browser / judge] -->|:8000| H[GovernedH<br/>subclass of seed H]
  H -->|/gov/ and /gov/api/*| API[api.py router]
  H -->|marketing send| POL{policy.decide}
  POL -->|deny| B[403 + ledger action.blocked]
  POL -->|allow| SEED[seed handlers<br/>app.py unchanged]
  SEED -->|app.q wrapped| Q[hooks: AccessEvent]
  Q --> BR[breach_rules.evaluate]
  BR -->|incident| ST[(governance.db)]
  API --> ST
  API --> ORC[orchestrator]
  ORC --> LIN[lineage + erasure<br/>pure modules]
  ORC -->|transaction + atomic file swap| DATA[(shop.db, logs, data/*.json)]
  ORC --> CERT[certificate.py]
  CERT --> ST
```

### 1.2 Pure engine versus side effects

| Layer | Files | Rule |
|---|---|---|
| **Pure engine (P2)** | `identity`, `ledger`, `policy`, `lineage`, `erasure`, `breach_rules`, `notices`, `certificate` | Take data and paths as arguments, return data. Never commit, never replace live files, never read the clock. Easy to test on a temp copy. |
| **Runtime (P1)** | `run_governed`, `store`, `hooks`, `api`, `orchestrator`, `scheduler`, scripts | Own every write: database transactions, file swaps, ledger appends, keys, the clock. |

Why split it this way: two agents could work in parallel without touching the same file, and the
risky logic (matching people, rewriting files, signing) can be tested without a running server.

### 1.3 The three promises and where they live

| Promise | Entry point | Pure logic | Side effects |
|---|---|---|---|
| Consent per purpose, withdrawal blocks an action | `POST /gov/api/consent/<uid>`, `POST /api/marketing/send/<uid>` | `policy.decide`, `ledger` | `store.set_consent`, `hooks.GovernedH.do_POST` |
| Erasure with proof | `POST /gov/api/erasure/<uid>`, `POST /gov/api/retention/run` | `lineage`, `erasure`, `certificate` | `orchestrator.erase`, `scheduler.run` |
| Breach detected, scoped, reported | any read of `users`/`orders`/`tickets` | `breach_rules`, `notices` | `hooks.wrapped_q`, `store.persist_incident` |

### 1.4 Seed data you need to know

`shop.db` (users 500, orders 1037, tickets 191, marketing_list 361), `logs/app.log` (names, phones,
emails in free text), `logs/access.log` (staff reads, user IDs only), and four JSON families under
`data/` (analytics, exports, cache, backups). The same person appears in different formats in different
places: the phone `9999912402` also shows up as `+91 99999 12402`, `099999-12402` and `+91-9999912402`.
The judge user is `user_402` (Ananya Kulkarni): 1 user row, 5 orders, 2 tickets, 1 marketing row, 8
`app.log` lines, 1 `access.log` line, 5 export rows, 1 cache entry, 1 backup record, 0 analytics events.

## 2. P2 engine modules (`governance/gov/`)

### 2.1 `identity.py`: who is this record about?

| Function | What it does |
|---|---|
| `normalise_phone(v)` | Strips non-digits; removes a leading `91` (12 digits) or `0` (11 digits); returns the 10-digit number or `None`. |
| `identifier_set(user_row)` | The identifiers of one person: user ID, lower-cased email, normalised phone, exact name, exact address. |
| `text_matches(text, ids)` | Which identifier kinds appear in free text. User ID needs a whole token (`user_4021` is not `user_402`); phones are found with `PHONE_RE` and compared after normalising; IP addresses are not phones. |
| `has_value(v)` | True if a field still holds data (not empty, not starting with `[erased`). This is how a re-scan knows an erased field is clean. |
| `redact_text(text, ids)` | Replaces email, phone, address, name with `[email-erased]`, `[phone-erased]`, `[address-erased]`, `[name-erased]`. Other people's phones in the same text stay. |
| `contains_pii(obj, ids)` | Which of the person's identifiers appear anywhere inside an object. Used to prove certificates are clean. |

Design choices: **strong** kinds are `user_id`, `email`, `phone`. A name on its own is never enough
because the seed has several people with the same name; name-only hits are reported for human review.
Seed phones share the `99999` prefix, so only the full 10 digits match (`9999910402` is not
`9999912402`). Tests: `test_identity.py` (6).

### 2.2 `ledger.py`: tamper-evident consent log

- `hash = SHA-256(prev_hash + canonical_json(payload))`, genesis `prev_hash` is 64 zeros.
- `payload` = `ts, sim_ts, type, subject_ref, actor, purpose, details`; JSON with sorted keys and compact separators so the same event always hashes the same.
- `subject_ref = HMAC-SHA256(server_secret, user_id)`: the log proves who acted on whose record without storing the identity.
- `make_event(...)` builds the next row; `verify(rows)` recomputes the whole chain and returns `{ok, length, head, broken_at}`. `broken_at` is the first bad sequence number (edited payload, wrong link, or a gap from a deleted row).
- The database adds `BEFORE UPDATE/DELETE` triggers that abort, so casual edits fail before they are even detectable.

Limit (stated in `LIMITATIONS.md`): someone with host access can rewrite the chain from row 1; the head
hash printed in every certificate narrows that but does not remove it. Tests: `test_ledger_policy.py` (4).

### 2.3 `policy.py`: may this action happen?

`decide(user, purpose, state, now)` returns `{allow, reason, purpose}`:

| Case | Result |
|---|---|
| Unknown purpose | deny `unknown_purpose` |
| Purpose not user-toggleable (order fulfilment, support, age check, security logging) | allow `needed_for_service` (withdrawing these means erasure, not a toggle) |
| State `withdrawn` | deny `consent_withdrawn` |
| State not `granted` (default `not_recorded`) | deny `not_recorded` (privacy by default) |
| Granted, but under 18 and no guardian verified | deny `minor_no_guardian` |
| Otherwise | allow `ok` |

`now` is passed in so the simulated clock drives age checks. Tests: 5.

### 2.4 `lineage.py`: where does this person's data live?

`scan(root, ids, datamap)` walks the 10 locations declared in `config/data_map.json` (4 SQLite tables,
2 logs, 4 JSON families) **read-only** (SQLite opened with `mode=ro`) and returns
`{findings, possible_matches, possible_total, searched_locations}`.

- SQLite: owner column (`id` or `user_id`) plus PII columns; `marketing_list` has no user ID, so it matches on email or phone.
- Logs: line by line; a line is the person's if it contains their user ID, email or phone. `access.log` is `retain`: reported (user ID only) but never changed.
- JSON: lists of records or the dict keyed by user ID (session cache); analytics events match on `user` or on the plain phone stored in `phone_hash_hint`.
- A record is reported only if a PII field **still holds data**, so after erasure a re-scan returns nothing except the retained line.
- Name-only matches go to `possible_matches` (capped at 20, counted in `possible_total`) and are never erased automatically.

`summarise(findings, datamap)` gives one row per location, with `0` shown as "searched, none found".
Tests: `test_lineage_erasure.py` (counts, name-only, read-only check).

### 2.5 `erasure.py`: plan and apply

| Function | Purpose |
|---|---|
| `plan(findings, datamap)` | Turns findings into ordered actions: `anonymise`, `null_fields`, `redact_text`, `delete_row`, `delete_key`, `retain`, each with a reason from the data map. |
| `apply_db(conn, actions, datamap, cert_id)` | Runs the SQLite actions on a connection the **caller** owns (no commit or rollback here). Table and column names come from the data map and are checked against an allow-list, so a crafted field name cannot inject SQL. |
| `rewrite_file(src, dst, actions, ids, datamap)` | Writes a **changed copy** of one log or JSON file; never touches `src`. Log lines are redacted; `ticket_opened` messages become `msg="[erased]"`. JSON records are nulled, anonymised or deleted. Returns counts and before/after SHA-256. |
| `residual(findings, datamap)` | Findings that should be gone (everything except `retain`). The orchestrator requires this to be empty after erasure. |

Why **anonymise in place** instead of deleting: the seed never turns on foreign keys, so deleting
`user_402` would silently orphan 5 orders and 2 tickets ("broken links"). Instead the user row becomes a
tombstone (`name='[erased]'`, other PII `NULL`, ID kept), orders keep item, amount and status (sales totals
are unchanged: 1037 orders, 848,713; November 80 orders, 70,470), ticket text is replaced, the marketing
row is deleted. Tests: full erasure on a temp copy, copy-not-in-place, SQL-injection guard.

### 2.6 `breach_rules.py`: is this read a breach?

| Rule | Weight | Fires when |
|---|---|---|
| R-EXPORT | 50 | The export endpoint is used by an actor not on the (empty) allowlist |
| R-BULK | 40 | 50 or more rows in one response |
| R-NEWACTOR | 30 | The actor never appears in the `access.log` baseline (staff_1 to staff_4) |
| R-OFFHOURS | 20 | Outside 09:00 to 18:00 Monday to Friday (simulated time; Friday 18:00 counts as off-hours) |
| R-VELOCITY | 40 | More than 30 different people read by one actor within 10 minutes (slow scraping) |

Score at or above 50 is an incident; 100 or more is `high`. `scope()` lists exactly which people and which
**field names** were returned (never values), and for tickets also finds emails or phones written inside the
free text (so `user_402`'s ticket 147 exposes her email). `build_incident()` produces the incident with
`board_report_due = detected_at + 72 h`. Why rules, not machine learning: 500 users, no labelled incidents,
and a rule can be explained to an auditor ("fired R-EXPORT and R-NEWACTOR"). Tests: 7.

### 2.7 `notices.py`: words people can read

- `render_alert(person, incident, lang, contact)`: what happened, when, which of your details, likely effect, what you can do, who to contact; in English, Hindi or Kannada from `templates/alert.<lang>.txt`. Field names become plain labels. The first name is looked up at send time and never stored.
- `render_retention_notice(...)`: "your details will be erased in 48 hours unless you use your account".
- `render_regulator_draft(incident, contact)`: structured draft (nature, detection time, categories, number of people, likely consequences, measures, contact, detailed report due) plus Markdown. Stamped **DRAFT - GUIDANCE ONLY**.
- Every text ends with `GUIDANCE_NOTICE`. Hindi and Kannada are first drafts for a fluent reviewer.

### 2.8 `certificate.py`: proof of erasure

`build()` assembles a certificate from per-location found/action/remaining counts, file hashes before and
after, the integrity checks, the ledger head hash, a "kept, and why" list and a fixed "not covered" list. It
**raises** if the body would contain the person's identifiers. `sign()` / `verify()` use Ed25519 over the
canonical JSON; `to_html()` renders the printable page; `fingerprint()` is the short key ID. Anyone with the
public key can verify offline (`scripts/verify_cert.py`).

### 2.9 `contracts.py` (P1-owned, seeded by P2)

`GUIDANCE_NOTICE`, `PURPOSES` (7, including `security_logging`), `USER_TOGGLEABLE` (marketing_sms,
marketing_email, analytics), `CONSENT_STATES`, `EVENT_TYPES`, the fixed `NOT_COVERED` list, and TypedDicts
for `Finding`, `Action`, `LedgerEvent`, `AccessEvent`, `Incident`. Changes go through
[CONTRACT_CHANGES.md](CONTRACT_CHANGES.md).

## 3. P1 runtime modules

### 3.1 `run_governed.py`: the entrypoint

`ensure_runtime_copy` copies `ps6_seed_app/seed_app` to `runtime/seed_app` (once) after checking the
`app.py` hash; `create_server` builds the Store, Orchestrator, Scheduler and ApiRouter, loads the seed
`app.py` by path from the runtime copy (hash checked again), wraps it with `make_governed_handler` and serves on
`ThreadingHTTPServer`. Flags: `--host`, `--port`, `--runtime-root`, `--gov-db`, `--keys-dir`. The committed
seed files stay pristine because the server only ever touches `runtime/`.

### 3.2 `store.py`: `governance.db` and keys

One `Store` object with an `RLock` write lock. It creates the schema (consent_state, ledger with
append-only triggers, erasure_requests, erasure_tombstones, certificates, retention_schedule, access_events,
incidents, outbox, sim_clock), creates a server secret and an Ed25519 key pair under `governance/keys/` on
first start (gitignored), and offers one method per operation. Multi-step operations run in a single
`BEGIN IMMEDIATE` transaction: `set_consent` writes `consent_state` and the ledger event together;
`complete_erasure_tx` appends `erasure.completed`, builds and signs the certificate against that ledger head,
stores the certificate and tombstone, marks the request done and appends `certificate.issued` atomically.
Environment overrides: `CONSENTMESH_GOV_DB`, `CONSENTMESH_KEYS_DIR`.

### 3.3 `hooks.py`: the drop-in

- `verify_seed_app_hash` refuses to start if `app.py` is not byte-identical.
- `wrapped_q` wraps `app.q`. For read endpoints (`/api/users/<id>`, `/api/orders/<id>`, `/api/admin/export`) it builds an `AccessEvent` (actor from `X-Actor`, default `unknown`), loads the recent window, stores the event, runs `breach_rules.evaluate`, and on an incident stores it with one drafted alert per person. By default it **alerts and does not block**; with `ENFORCE_EXPORT_BLOCK=1` the export returns 403.
- `wrapped_log` wraps `app.log`: new `app.log` lines for an already-erased person are redacted, so the log does not grow new personal data after erasure.
- `GovernedH.do_POST` guards `POST /api/marketing/send/<id>`: loads the user, reads consent (erased users count as withdrawn), calls `policy.decide`, and on denial appends `action.blocked` and returns `403 {blocked, purpose, reason, ledger_seq, guidance}`; on allow it calls the seed handler untouched.
- `GovernedH.do_GET` routes `/gov`, `/gov/*` and `/fixtures/*` to the router, sends `/` to `/gov/` for browsers, and tags read endpoints for the breach hook.

### 3.4 `api.py`: `/gov/*`

| Method and path | Purpose |
|---|---|
| `GET /gov/`, `/gov/index.html`, `/gov/app.js`, `/gov/fixtures/*.json` | Dashboard and sample data |
| `GET /gov/api/health`, `/datamap`, `/pubkey`, `/clock`, `/outbox[?kind&limit]` | Status and reference data |
| `GET /gov/api/consent/<uid>` | Purpose states for the three toggleable purposes |
| `POST /gov/api/consent/<uid>` | `{purpose, action: grant or withdraw, verified_by: "demo_pin"}`; 403 without the demo PIN, 400 for non-toggleable purpose or bad action |
| `GET /gov/api/ledger[?subject&limit]`, `/ledger/verify` | The log and the chain check |
| `GET /gov/api/lineage/<uid>` | Findings, per-location summary, possible matches |
| `POST /gov/api/erasure/<uid>` | `{trigger, dry_run, verified_by}`; dry run returns the plan only |
| `GET /gov/api/erasure`, `/certificates/<id>[.html]` | History and certificates |
| `GET /gov/api/incidents[/<id>]`, `/incidents/<id>/alerts?lang&user`, `/regulator-draft[.md]` | Incidents, alerts, report draft |
| `POST /gov/api/clock`, `GET /gov/api/retention/queue`, `POST /gov/api/retention/run` | Simulated time and retention |

Every JSON error is a 4xx with an `error` field. The static server resolves paths inside the dashboard
folder only.

### 3.5 `orchestrator.py`: erasure with rollback

`erase(user_id, trigger, actor)` under the store write lock:

1. Record the request and append `erasure.requested`.
2. Scan, plan, snapshot `shop.db` and every file that will change.
3. Open a SQLite transaction (foreign keys on) and `apply_db`; write all changed files to `.tmp` copies.
4. Optional `fault_injector` (used by tests) can fail here.
5. Commit the DB, then `os.replace` each file (atomic on one filesystem).
6. Re-scan: `residual` must be empty. Integrity checks: no orphan orders or tickets, `PRAGMA foreign_key_check` empty, order counts and sums unchanged.
7. Withdraw any granted consents, store HMACs of the identifiers as a tombstone (so a restored backup can be re-erased), then build, sign and store the certificate.
8. On **any** exception: roll back the DB, delete temp files, restore snapshots, mark the request `rolled_back`, append `erasure.failed`, re-raise. Snapshots are always cleaned up.

### 3.6 `scheduler.py`: simulated clock and retention

`sim_now = real_now + offset`; `POST /gov/api/clock` takes `set`, `advance_days`, `advance_hours` or `reset`.
`last_activity` is the latest of the user's `created_at` and their orders and tickets. `erase_at = last_activity + 12 months`
(month-end safe), `notice_at = erase_at - 48 hours`. `run()` sends one notice per person (stored in the outbox
and ledger, never twice) once `sim_now >= notice_at`, and runs `erase(trigger="retention_expiry")` once
`sim_now >= erase_at`. For `user_402` the last order is 2026-11-06, so the notice is due 2027-11-04 and erasure
on 2027-11-06. No background thread: you run it with `POST /gov/api/retention/run`.

### 3.7 `scripts/`

| Script | Purpose |
|---|---|
| `reset_demo.sh` | Checks the seed hash, rebuilds `runtime/seed_app` from the committed seed, deletes `governance.db` |
| `demo.sh` | The demo script from PLAN.md as commands |
| `check_ownership.sh` | Pre-commit check: `WORKER=p1` or `p2` must not stage the other worker's files |
| `restore_backup.py` | Restores the backup file, then re-applies tombstones so erased people do not come back |
| `verify_cert.py` | Fetches a certificate and the public key, verifies the signature offline |

## 4. Config, templates, dashboard, fixtures

- **`config/data_map.json`**: the declared map of every field: location, PII type, purposes, erasure action, retention, and for each store the kept fields and the reason. `GET /gov/api/datamap` serves its `fields` list (54 rows). Edit this file, not code, to add a location.
- **`config/policy.json`**: retention (12 months, 48 hours), breach weights and thresholds, allowlist, 72-hour report timer, privacy contact (demo address), languages. Values marked as assumptions in `LIMITATIONS.md`.
- **`templates/`**: `alert.<en|hi|kn>.txt`, `retention.<en|hi|kn>.txt` with `$placeholders`.
- **`dashboard/`**: `index.html` + `app.js`, vanilla JS, three tabs (Consent, Erasure history, Incidents), guidance banner and a "What this tool cannot do" panel on every tab. All text is inserted with `textContent`. `?fixtures=1` reads `fixtures/*.json` instead of the live API.
- **`fixtures/`**: sample API responses generated by `make_fixtures.py` from the real modules; they define the response shapes the dashboard expects.

## 5. Tests

| Suite | Where | Count | What it proves |
|---|---|---|---|
| Unit (P2) | `governance/tests/unit/` | 37 | Each pure module on a temp copy of the seed: phone formats, chain tamper detection, consent rules, lineage counts, full erasure with 0 orphans and unchanged totals, rule scoring, alerts in three languages, certificate sign/verify/no-PII, guardrails (no "legally compliant", no penalty figures) |
| End to end (P1) | `governance/tests/e2e/` | 6 | The live server: seed hash and golden bytes, consent lifecycle and tamper, lineage and erasure with rollback and backup guard, breach and enforce block, velocity rule, clock and retention |

Run: `python -m unittest discover governance/tests/unit` and `python -m unittest discover governance/tests/e2e`.

## 6. Reading order for a newcomer

`AGENTS.md` then this file, then `docs/PLAN.md` section 7 (demo script), then `hooks.py`, `orchestrator.py`,
and the pure modules in the order `identity`, `lineage`, `erasure`, `certificate`.
