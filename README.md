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
| Brief | [docs/ANTIGRAVITY_BRIEF.md](docs/ANTIGRAVITY_BRIEF.md) | [.claude/skills/consentmesh-p2/SKILL.md](.claude/skills/consentmesh-p2/SKILL.md) |
| Branch | one shared branch, `feat/phase2-consentmesh`, one pull request | same |
| Models | Strongest Gemini model available in Antigravity | Sonnet 5.5 by default, Opus 5.5 for erasure/lineage/certificate/ledger, Haiku 5.5 for scouting |

Shared rules for any AI agent: [AGENTS.md](AGENTS.md). File-by-file split, per-requirement split, status and
model guidance: [docs/WORK_SPLIT.md](docs/WORK_SPLIT.md).

**Status:** P2 engine modules (`37` unit tests) and P1 runtime (`run_governed.py`, `store.py`,
`hooks.py`, `api.py`, `orchestrator.py`, `scheduler.py`, scripts, and E2E/component tests) are
complete on `main`, including QA fixes ([docs/RCA.md](docs/RCA.md)) and Alternative B backend
endpoints (`/gov/api/minors`, `/gov/api/at-rest-scan`, `/gov/api/certificates/<id>/verify`).
Next: **P3 (Claude)** dashboard wiring for Alternative B, `DESIGN.md`, and final polish.

Timeline (9 h): contract lock (H0 to 0.75), core engine (to H3.5), erasure, retention and breach
(to H6), dashboard integration and hardening (to H7.75), freeze and submit (to H9).

## Layout

```
ps6_seed_app/seed_app/    provided seed app (untouched; the server runs from a copy in runtime/)
governance/
  run_governed.py         [P1, done] entrypoint
  gov/                    contracts, identity, ledger, policy, lineage, erasure, breach_rules,
                          notices, certificate  (P2, done)  + store, hooks, api, orchestrator,
                          scheduler  (P1, done)
  config/  templates/  dashboard/  fixtures/   P2, done
  tests/unit/             P2, done      tests/e2e/ scripts/   P1, done
docs/                     PLAN, WORK_SPLIT, ANTIGRAVITY_BRIEF, LIMITATIONS, DESIGN, CONTRACT_CHANGES, RCA, MODULES
AGENTS.md  CLAUDE.md  .claude/skills/consentmesh-p2/
```

## Try it now (engine only)

```
python3 -m unittest discover governance/tests/unit
python3 -m http.server 8765 --bind 127.0.0.1 --directory governance
# open http://127.0.0.1:8765/dashboard/index.html?fixtures=1   (sample data, no server needed)
```

## Run the full app

Needs Python 3 and the `cryptography` package only. No internet, no database server.

```
bash governance/scripts/reset_demo.sh    # restore seed data from pristine/
python3 governance/run_governed.py       # app + governance on http://127.0.0.1:8000
# dashboard: http://127.0.0.1:8000/gov/
python3 -m unittest discover governance/tests/unit
python3 -m unittest discover governance/tests/e2e
bash governance/scripts/verify_submission.sh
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
