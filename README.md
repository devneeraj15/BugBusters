# ConsentMesh (Team Bug Busters, CB26080)

CodeBharat 2026 · Phase 2 · Problem Statement 6: **The Consent Paradox: When Every Click Says Yes**

> Guidance only. This tool helps with privacy tasks; it does not make any organisation
> legally compliant and is not legal advice. All data is synthetic.

## Problem

Consent is one click, but withdrawing it, erasing a person's data from every place it was copied,
and telling people when it leaks are manual, slow and unproven. The provided seed shop app has no
consent checks, no erasure logic and no breach detection.

## Solution

A drop-in governance layer for the **unmodified** seed app (`app.py` is not edited; its sha256 is
checked in the demo). It runs in the same process on port 8000 and adds `/gov/*`:

1. **Consent**: per-purpose grant and withdraw, same control and same click count. Withdrawal really blocks `POST /api/marketing/send/<id>` (403). Every event goes into a hash-chained, tamper-evident ledger.
2. **Erasure**: finds one person across the SQLite tables, flat logs and JSON files (10 locations), erases on demand or at retention expiry (simulated 48 h advance notice), keeps non-personal records intact (no orphans, totals unchanged), and issues a signed certificate.
3. **Breach**: flags bulk export or unusual access, lists exactly which people and fields were exposed, writes a plain-language alert (English, Hindi, Kannada) and a regulator incident report draft.
4. **Dashboard** at `/gov/`: consent states, erasure history and incidents on live data.

Full design and decisions: [docs/PLAN.md](docs/PLAN.md). Test-by-test requirement map is in section 3.

## How we work: two workers, strict ownership

| | P1: Google Antigravity | P2: Claude |
|---|---|---|
| Focus | Runtime: server hooks, database, orchestration, e2e tests, releases | Engine: ledger, policy, lineage, erasure, breach rules, certificates, notices, dashboard, docs |
| Branch | `p1/runtime` (merges into `main`) | `p2/engine` |
| Models | Strongest Gemini model available in Antigravity | Sonnet 5.5 by default, Opus 5.5 for erasure/lineage/certificate/ledger, Haiku 5.5 for scouting |

File-by-file split, per-requirement split and model guidance: [docs/WORK_SPLIT.md](docs/WORK_SPLIT.md).

Timeline (9 h): contract lock (H0 to 0.75), core engine (to H3.5), erasure, retention and breach
(to H6), dashboard integration and hardening (to H7.75), freeze and submit (to H9).

## Planned layout

```
ps6_seed_app/seed_app/    provided seed app (untouched)
governance/
  run_governed.py         entrypoint: python governance/run_governed.py
  gov/                    engine and runtime modules (see WORK_SPLIT.md)
  config/  templates/  dashboard/  fixtures/  tests/  scripts/
pristine/                 snapshot of seed data for reset
docs/                     PLAN.md, WORK_SPLIT.md, LIMITATIONS.md, DESIGN.md
```

## Run (once built)

Needs Python 3 and the `cryptography` package only. No internet, no database server.

```
scripts/reset_demo.sh                    # restore seed data from pristine/
python governance/run_governed.py        # app + governance on http://localhost:8000
# dashboard: http://localhost:8000/gov/
python -m unittest discover governance/tests/unit
python -m unittest discover governance/tests/e2e
```

## What this tool cannot cover

Copies held by third parties (for example the SMS provider), emailed or offline exports, other
backup media, host-level tampering with the ledger, the header-asserted actor (`X-Actor`), the demo
PIN used instead of real OTP, untested legal wording, and name variants below the match threshold.
Retention values and the tax-retention basis are assumptions. See `docs/LIMITATIONS.md`.

## Scope note

Phase 1 planned a FastAPI, React, Postgres and Redis stack with 12 hours and 4 people. Phase 2 is
re-scoped to 9 hours and two workers, and to the stack the seed app already uses (Python standard
library, SQLite, `cryptography`), so the seed app is plugged into rather than rewritten.
Crypto-shredding of existing plaintext and third-party deletion are future work.

## Team

Shubham, Neeraj, Rizwaan, Tejas (IIT Madras). Humans run, review and present; P1 and P2 write code.
