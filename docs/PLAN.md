# ConsentMesh: Phase 2 Plan of Action (PS 6, "The Consent Paradox")

Team Bug Busters (CB26080). Build window: **9 hours**, two workers:
**P1 = Google Antigravity user**, **P2 = Claude user**. Humans run, review and present.
Ownership of every file is in [WORK_SPLIT.md](WORK_SPLIT.md).

> Guidance only. This tool helps with privacy tasks; it does not make any organisation
> legally compliant and is not legal advice.

## 1. Goal

Plug a governance layer into the provided seed app (`app.py` stays byte-identical) so that:

1. A person can give and withdraw consent purpose by purpose, and withdrawal really blocks `POST /api/marketing/send/<id>`.
2. One person's data can be found and erased across the app's storage (SQLite, flat logs, JSON files), on demand and at scheduled retention expiry, with a signed certificate.
3. Unauthorised bulk access or export is flagged, scoped to exact people and fields, with a plain-language alert and a regulator report draft.
4. One dashboard shows consent states, erasure history and incidents, on live data.

## 2. Decisions locked

| # | Decision | Reason |
|---|---|---|
| D1 | Stack: stdlib Python + `sqlite3` + `cryptography` + vanilla-JS dashboard. No FastAPI, Postgres, Redis. | The seed is stdlib + SQLite; moving `shop.db` would count as rewriting it. |
| D2 | Integration: in-process subclass `GovernedH(app.H)` plus hooks on `app.q` and `app.log`, same port 8000. | No bypass path; zero edits to `app.py`. |
| D3 | Ledger lives in a separate `governance.db`. | Proof survives demo data resets. |
| D4 | Erasure = anonymise in place (tombstone user row, null shipping PII, keep amounts). | Foreign keys are not enforced in the seed; deleting would orphan orders and tickets. |
| D5 | Legacy users start as `not_recorded`, which blocks marketing. | Privacy by default. |
| D6 | Breach detection = deterministic rules (R-EXPORT, R-BULK, R-NEWACTOR, then R-OFFHOURS, R-VELOCITY). | Explainable to an auditor; no labels for ML. |
| D7 | No chatbot, no LLM at run time, no penalty figures, no "legally compliant" wording. | Hard rules H1, H2, H6. |
| D8 | Phase 1 crypto-shredding of existing plaintext is not applicable; it moves to future work. Reinvest in Ed25519-signed certificates. | Existing data is already plaintext. |

## 3. Requirement map (acceptance tests)

| ID | Requirement | Binary test |
|---|---|---|
| R1 | Each field listed with its purpose, no bundled consent | `GET /gov/api/datamap` and dashboard matrix |
| R2 | Give and withdraw with equal ease | Same control, same screen, 1 click each |
| R3 | Withdrawal blocks a related action | `POST /api/marketing/send/user_402` is 403 after withdraw, 200 after grant |
| R4 | Tamper-evident grant/withdraw log | `/gov/api/ledger/verify` ok; a manual edit gives `broken_at` |
| R5 | Map one person across 2+ storage layers | Lineage for `user_402` covers SQLite, logs, JSON (10 locations) |
| R6 | Erase on demand | `POST /gov/api/erasure/user_402` changes `shop.db` and files |
| R7 | Erase at retention expiry with advance notice | Clock advance gives notice at T-48h, then erasure with `trigger=retention_expiry` |
| R8 | Non-personal records intact | 0 orphans; 1037 orders; total Rs 848,713; Nov-2026 Rs 70,470 over 80 orders |
| R9 | Erasure certificate | Signed JSON + HTML, per-location counts, no raw PII |
| R10 | Flag unauthorised bulk export | `GET /api/admin/export?table=users` creates an incident |
| R11 | Exactly which people and fields | Incident lists user IDs and per-person fields (incl. ticket free text) |
| R12 | Plain-language alert | Per-person notice (EN plus at least one Indian language) |
| R13 | Regulator report draft | JSON + rendered draft, 72 h countdown, DRAFT / GUIDANCE stamp |
| R14 | One dashboard | `/gov/` with Consent, Erasure, Incidents tabs |

Hard rules: H1 live data only, H2 guidance wording, H3 disclose limits, H4 seed data only,
H5 `app.py` sha256 `4d2e138f3db7a4ce809eb064cdaac0192f4f7a3db9578056157f48f5e7430a18`
unchanged, H6 no penalty figures.

## 4. Timeline (H0 to H9)

| Phase | Hours | P1 (Antigravity) | P2 (Claude) | Checkpoint |
|---|---|---|---|---|
| 0 Contract lock | 0 to 0.75 | Branches, ownership hook, `pristine/` snapshot, golden responses, `contracts.py`, `store.py` schema, pass-through `run_governed.py` | `data_map.json`, `policy.json`, `identity.py` + tests (4 phone formats) | Golden endpoints byte-identical; contracts frozen |
| 1 Core engine | 0.75 to 3.5 | `hooks.py`, `api.py` (consent, ledger, datamap, clock), marketing guard, `scheduler.py` clock, `reset_demo.sh`, consent e2e | `ledger.py` + tamper test, `policy.py` (by H2), `lineage.py`, `erasure.py` plan/apply (by H3.5) | Vertical slice live on :8000 |
| 2 Erasure, retention, breach | 3.5 to 6 | `orchestrator.py` (snapshot, txn, atomic swap, rollback), retention job, breach wiring, e2e tests | `certificate.py`, `breach_rules.py`, `notices.py` (EN), dashboard on fixtures | Full flow proved on real DB |
| 3 Integrate and harden | 6 to 7.75 | Serve `/gov/`, switch dashboard to live, browser e2e, write lock, restore guard | Dashboard polish, `LIMITATIONS.md`, `DESIGN.md`, Kannada/Hindi templates, `test_guardrails.py` | Feature freeze, demo passes twice |
| 4 Freeze and submit | 7.75 to 9 | Run checklist, backup video, `git bundle` | Pitch narrative, "what we cut" slide, Q&A sheet, README | Submit before deadline |

### Checkpoint H3.5 (vertical slice)
1. Send to `user_402` returns 403 `not_recorded`.
2. Grant `marketing_sms`, send returns 200; withdraw, send returns 403 and an `action.blocked` event.
3. `/gov/api/ledger/verify` is ok; a tamper on a scratch copy gives `broken_at`.
4. `/gov/api/lineage/user_402` returns the 10-location table.

If this is not green by H4, switch to Alternative A below.

### Checkpoint H6 (proved on the real DB)
Erase `user_402`: tombstone row, orphans 0, order counts and sums unchanged, no phone/email variants left in logs or data (the `access.log` line is retained on purpose and listed in the certificate). Certificate verifies. Export as `staff_9` creates an incident covering all 500 people and 7 fields, with her alert and the regulator draft. Retention: notice 2027-11-04, erasure 2027-11-06.

## 5. Storage map for `user_402` (found by lineage)

| Layer | Location | Records |
|---|---|---|
| SQLite | `shop.db` users | 1 |
| SQLite | `shop.db` orders (mixed phone formats) | 5 |
| SQLite | `shop.db` tickets (email in free text) | 2 |
| SQLite | `shop.db` marketing_list (no user_id; match by email/phone) | 1 |
| Log | `logs/app.log` | 8 |
| Log | `logs/access.log` (user ID + staff ID only, retained as traffic data) | 5 |
| JSON | `data/exports/orders_export_2026-11.json` | 5 |
| JSON | `data/cache/session_cache.json` | 1 |
| JSON | `data/backups/users_backup_2026-10-31.json` | 1 (plus restore guard) |
| JSON | `data/analytics/events_*.json` | searched, 0 found |

## 6. Alternatives and risk pivots

**Alternative A, ultra-fast MVP (about 5 h).** Keep: hook plus marketing 403, ledger plus verify, lineage over 3 layers, tombstone erasure plus integrity checks, CLI retention (`scheduler.py --now`), JSON certificate with SHA-256, rules R-EXPORT and R-BULK, EN alert plus regulator draft, one server-rendered dashboard page. Cut: Ed25519, Kannada/Hindi, off-hours/velocity rules, restore guard, at-rest scan.

**Alternative B, polish (only if H6 is green by H5.5).** Auditor "Verify chain/certificate" buttons, at-rest scan of the orders export, minors guard demo (32 minors on the marketing list), Kannada plus Hindi notices, write-path log redaction, R-VELOCITY.

| Risk | Trigger | Pivot |
|---|---|---|
| Hook breaks seed behaviour | Golden diff fails for 30 min | Reverse proxy on :8080 in front of untouched :8000 |
| Identity matching noisy | 45 min | Full normalised phone + exact email + user ID only; names go to "review" |
| Atomic rewrite or rollback flaky | 45 min | DB first, then files, per-file status; certificate marked partial |
| Scheduler complexity | 30 min | No background thread; `POST /gov/api/retention/run` or CLI |
| Ed25519 issues | 20 min | SHA-256 digest plus ledger-head anchor |
| Dashboard JS lagging | Not live by H7 | Server-rendered HTML tables |
| `database is locked` | Any | Global write lock, timeout 10, or single-threaded server |
| P2 module fails tests twice at merge | At merge | P1 writes a minimal version from the contract; P2 moves on |

Stuck ladder: 15 min ask the other worker, 30 min simplify or mock (and label it), 45 min cut.

## 7. Demo script (about 4 min)

1. Drop-in proof: `sha256sum app.py` matches; run `python governance/run_governed.py`.
2. Before: send to `user_402` is 403 `not_recorded`.
3. Consent: Allow SMS offers gives 200; the same button withdraws and gives 403; Ledger tab, Verify chain.
4. Breach: export as `staff_9`; incident with rules fired, 500 people, 7 fields; alert in Kannada and English; regulator draft with 72 h countdown.
5. Erasure: lineage (10 locations), Erase my data, then `sqlite3` before and after, orphan query 0, grep 0, certificate, `verify_cert.py`.
6. Retention: advance clock to 2027-11-04 (notice), then two days later (erasure).
7. Honesty close: limitations panel; say what is not built.

## 8. Limits we state openly

Copies at the SMS vendor, emailed or offline exports, other backup media, host-level tampering
with the ledger, header-asserted actor (`X-Actor`), demo PIN instead of real OTP, untested
legal wording, name variants below the match threshold, and retention values and the tax-retention
basis being assumptions. Details go in `docs/LIMITATIONS.md` (P2).

## 9. Open items to confirm at the help desk (H0)

Judging rubric and weights, demo slot length, internet / AI-assistant rule, submission format
(repo URL, zip or bundle; video limits).
