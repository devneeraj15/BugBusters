# Division of Work: Antigravity (P1) and Claude (P2)

Two workers, strictly separate files, so nobody edits the same file. Both commit to one branch and one pull request; commit messages start with `p1:` or `p2:`. See [PLAN.md](PLAN.md) for the timeline.

## Status

| Owner | Done | Next |
|---|---|---|
| P2 (Claude) | `identity`, `ledger`, `policy`, `lineage`, `erasure`, `breach_rules`, `notices`, `certificate`, data map, policy config, EN/HI/KN templates, 3-tab dashboard, fixtures, `LIMITATIONS.md`, `RCA.md`, `MODULES.md`, 37 unit tests | Hand off to P3 (Claude) for Phase 3/4 polish |
| P1 (Antigravity) | `contracts.py`, `run_governed.py`, `store.py`, `hooks.py`, `api.py` (incl. Alt B `/certificates/<id>/verify`, `/minors`, `/at-rest-scan`), `orchestrator.py`, `scheduler.py`, all 6 scripts (`reset_demo.sh`, `check_ownership.sh`, `demo.sh`, `restore_backup.py`, `verify_cert.py`, `verify_submission.sh`), P1 unit + E2E suites, PPT | Done |
| P3 (Claude) | Phase 3/4 integration & polish (`WORKER=p3` on `main`) | Wire Alt B dashboard UI (`/minors`, `/at-rest-scan`, cert verify button), expand P2 unit tests, complete `docs/DESIGN.md` Mermaid + trade-offs, fluent-speaker review of HI/KN templates, `docs/JUDGE_QA.md`, final submission |

| | P1: Google Antigravity user | P2: Claude user |
|---|---|---|
| Role | **Runtime and integration**: server, hooks, database, orchestration, tests against the live app, releases | **Engine and content**: pure logic modules, certificates, notices, dashboard, docs |
| Briefing | [ANTIGRAVITY_BRIEF.md](ANTIGRAVITY_BRIEF.md) + [AGENTS.md](../AGENTS.md) | [.claude/skills/consentmesh-p2/SKILL.md](../.claude/skills/consentmesh-p2/SKILL.md) + [AGENTS.md](../AGENTS.md) |
| Branch | `feat/phase2-consentmesh` (one shared branch, one PR) | same branch |
| Rule | Owns every side effect (writes, `os.replace`, commits) | Pure functions; takes paths/connections as arguments; never touches live files |
| Backup for | P2's modules if they fail tests twice | P1's SHOULD items if P1 is blocked |

## File ownership

| Path | Owner | Notes |
|---|---|---|
| `ps6_seed_app/seed_app/` | nobody | Untouched. `app.py` sha256 must not change |
| `governance/run_governed.py` | P1 | Entrypoint, port 8000 |
| `governance/gov/contracts.py` | P1 (locked at H0.75) | Changes only at checkpoints, both approve |
| `governance/gov/store.py` | P1 | `governance.db` schema, DAO |
| `governance/gov/hooks.py` | P1 | `GovernedH`, `q`/`log` wrappers |
| `governance/gov/api.py` | P1 | `/gov/api/*` router, static `/gov/` |
| `governance/gov/orchestrator.py` | P1 | Snapshot, transaction, atomic swap, rollback, ledger writes |
| `governance/gov/scheduler.py` | P1 | Simulated clock, retention job |
| `governance/gov/policy.py` | P2 | `decide(user, purpose, state, now)` |
| `governance/gov/ledger.py` | P2 | Canonical JSON, chain hash, verify |
| `governance/gov/identity.py` | P2 | Phone/email normalisation, identifier set |
| `governance/gov/lineage.py` | P2 | Read-only scan of the 10 locations |
| `governance/gov/erasure.py` | P2 | Plan, apply to DB connection, rewrite file copy |
| `governance/gov/breach_rules.py` | P2 | Baseline, rule engine, scoring |
| `governance/gov/notices.py` | P2 | Alerts, retention notice, regulator draft |
| `governance/gov/certificate.py` | P2 | Build, Ed25519 sign/verify, HTML |
| `governance/config/*.json` | P2 | `data_map.json`, `policy.json` |
| `AGENTS.md`, `docs/ANTIGRAVITY_BRIEF.md` | P1 content, shared rules | Agent briefs |
| `CLAUDE.md`, `.claude/skills/consentmesh-p2/` | P2 | Claude brief |
| `governance/templates/` | P2 | EN / HI / KN notices, certificate HTML |
| `governance/dashboard/`, `fixtures/` | P2 | Vanilla JS, built against fixtures first |
| `governance/tests/unit/` | P2 | `python -m unittest discover tests/unit` |
| `governance/tests/e2e/` | P1 | Live tests on :8000 plus sqlite assertions |
| `governance/scripts/` | P1 | `check_ownership.sh`, `reset_demo.sh`, `demo.sh`, `restore_backup.py`, `verify_cert.py` |
| `runtime/` | P1 (gitignored) | Working copy of the seed app made by `reset_demo.sh` |
| `docs/LIMITATIONS.md`, `DESIGN.md`, `CONTRACT_CHANGES.md` | P2 | |
| `docs/PLAN.md`, `docs/WORK_SPLIT.md`, `README.md` | shared | Plan files are updated by whoever changes the plan |

Contract changes: P2 commits only `docs/CONTRACT_CHANGES.md`; P1 applies it to `contracts.py` at the next checkpoint.

## Work by requirement

| Requirement | P1 (Antigravity) | P2 (Claude) |
|---|---|---|
| R1 datamap | `GET /gov/api/datamap` | `config/data_map.json` (10 locations) |
| R2, R3 consent and blocking | Consent API, marketing guard in `GovernedH` | `policy.py` rules (granted / withdrawn / not_recorded / minor) |
| R4 ledger | Write path, `/ledger/verify` endpoint | `ledger.py` hash chain, tamper test |
| R5 lineage | `/lineage/<uid>` endpoint | `identity.py`, `lineage.py` |
| R6 erasure | `orchestrator.py` run, rollback, integrity checks | `erasure.py` plan and file rewrite |
| R7 retention | Simulated clock, job, outbox | Retention notice template |
| R8 intact records | Integrity checks, e2e assertions | Anonymise-in-place rules in `erasure.py` |
| R9 certificate | Persist, serve, `verify_cert.py` | `certificate.py` build, sign, HTML |
| R10, R11 breach | `q` hook creates AccessEvents, persists incidents | `breach_rules.py` rules and per-person scoping |
| R12, R13 alerts | Serve alerts and draft endpoints | `notices.py`, EN/HI/KN templates |
| R14 dashboard | Serve `/gov/`, switch fixtures to live, browser e2e | Dashboard UI (3 tabs), guidance banner, limitations panel |
| H2, H3 | Run guardrail test in CI step | `test_guardrails.py`, `LIMITATIONS.md` |

## Which model to use

**Antigravity (P1):** use the strongest Gemini model your Antigravity plan offers for the agent, in planning mode for `orchestrator.py` and `hooks.py`, fast mode for scripts and e2e tests.

**Claude (P2):** suggested split, picked for the kind of work. Model IDs as of this session.

| Task | Model | Why |
|---|---|---|
| `erasure.py`, `lineage.py`, `certificate.py`, `breach_rules.py`, `ledger.py`, plan review | **Claude Opus 5.5** (`claude-opus-5-5`) | Correctness-critical: identity matching, atomic rewrites, signing, hash chain. Worth the slower, deeper reasoning. |
| `policy.py`, `identity.py`, `notices.py`, dashboard, unit tests, `DESIGN.md`, pitch | **Claude Sonnet 5.5** (`claude-sonnet-5-5`) | Best default for volume work: fast, strong at code and prose. **Use this as the main model.** |
| Log/grep digging, fixtures, listing mismatches, running the test suite | **Claude Haiku 5.5** (`claude-haiku-5-5`) | Cheap and fast for simple, verbose jobs. |

Tip: start every session on Sonnet 5.5, escalate to Opus 5.5 when a module fails tests twice, drop to Haiku 5.5 for scouting.

## Sync rules

- Active integration branch is `main` (and feature PRs from forks merge into `main`). Run `git pull --rebase origin main` before every push.
- The server runs from `runtime/seed_app`, a copy made by `governance/scripts/reset_demo.sh`; the committed `ps6_seed_app/` stays pristine. Unit tests use a temp copy.
- `governance/scripts/check_ownership.sh` is a pre-commit hook that reads `WORKER=p1|p2|p3` and protects `ps6_seed_app/` (with `p1`/`p2` strictly separated and `p3` allowed across governance, dashboard, tests, scripts, and docs for Phase 3/4 polish).
