# AGENTS.md: shared rules for every AI agent working in this repo

Project: **ConsentMesh**, CodeBharat 2026 Phase 2, PS 6 "The Consent Paradox". Two AI workers share
one branch and one pull request. Read this file first, then your own brief.

| Worker | Tool | Brief |
|---|---|---|
| **P1 runtime** | Google Antigravity | [docs/ANTIGRAVITY_BRIEF.md](docs/ANTIGRAVITY_BRIEF.md) |
| **P2 engine** | Claude Code | [.claude/skills/consentmesh-p2/SKILL.md](.claude/skills/consentmesh-p2/SKILL.md) |

Full plan: [docs/PLAN.md](docs/PLAN.md). File ownership: [docs/WORK_SPLIT.md](docs/WORK_SPLIT.md).

## What we are building (30 seconds)

A governance layer that plugs into the provided seed shop app (`ps6_seed_app/seed_app/app.py`,
Python standard library plus SQLite on port 8000) without editing it. It adds: per-purpose
consent that really blocks `POST /api/marketing/send/<id>`, a hash-chained consent ledger,
cross-storage lineage and erasure for one person (10 locations) with a signed certificate,
retention-expiry erasure with advance notice, bulk-export breach detection with plain-language
alerts and a regulator report draft, and one dashboard at `/gov/`. Judge user: `user_402`.

## Hard rules (a break here can disqualify us)

1. **Never edit `ps6_seed_app/seed_app/app.py` or `seed.py`.** `sha256sum app.py` must stay
   `4d2e138f3db7a4ce809eb064cdaac0192f4f7a3db9578056157f48f5e7430a18`.
2. **Live data only.** Every feature must change a real database or file. No chatbot, no LLM at run
   time, no static generator.
3. **Guidance wording.** Never write that anything is "legally compliant", "fully compliant" or
   "guaranteed". Every output that renders text carries `GUIDANCE_NOTICE` from `contracts.py`.
4. **No penalty figures** anywhere (code, docs, slides).
5. **Be open about limits.** If you add a mock or an assumption, label it and add it to
   `docs/LIMITATIONS.md`.
6. **Synthetic data only.** Use the seed data. Do not add Faker data or real personal data.
7. **Never run `seed.py`** and never touch the committed seed files at runtime: the server runs
   from `runtime/seed_app` (a copy made by `scripts/reset_demo.sh`).

## Ownership & branch access

Both workers (`P1` and `P2`, plus `P3` for Phase 3/4 integration & polish) work on `main` (or feature PRs). To avoid conflicts when working in parallel, use [docs/WORK_SPLIT.md](docs/WORK_SPLIT.md):

- **P1 owns:** `governance/run_governed.py`, `governance/gov/{contracts,store,hooks,api,orchestrator,scheduler}.py`,
  `governance/tests/e2e/`, `governance/scripts/`, `.gitignore`.
- **P2 owns:** `governance/gov/{identity,ledger,policy,lineage,erasure,breach_rules,notices,certificate}.py`,
  `governance/config/`, `governance/templates/`, `governance/dashboard/`, `governance/fixtures/`,
  `governance/tests/unit/`, `docs/{LIMITATIONS,DESIGN,CONTRACT_CHANGES,RCA,MODULES}.md`.
- **P3 (Phase 3/4 integration & polish):** may update any governance, dashboard, test, script, or doc file (`WORKER=p3`), while keeping `ps6_seed_app/` strictly read-only.
- **Shared plan files** (`README.md`, `docs/PLAN.md`, `docs/WORK_SPLIT.md`, `docs/CONTRACT_CHANGES.md`): edit only your own section
  or table rows.

Never edit `ps6_seed_app/`. When working in `P1` or `P2` mode, never edit a file you do not own without logging it in `docs/CONTRACT_CHANGES.md` or asking the human.

## Git workflow

```
git pull --rebase origin main                       # before every push
git add <paths you own>
WORKER=p1 bash governance/scripts/check_ownership.sh  # or WORKER=p2 / WORKER=p3
git commit -m "p1: <what>"      # or "p2: <what>" / "p3: <what>"
git push origin main
```

Prefix every commit message with `p1:`, `p2:`, or `p3:`. Small commits, push at each green test run.

## Commands

```
python3 -m unittest discover governance/tests/unit     # P2 unit tests (37)
python3 -m unittest discover governance/tests/e2e      # P1 E2E & component tests
python3 governance/fixtures/make_fixtures.py           # regenerate sample API JSON
bash governance/scripts/verify_submission.sh           # full Phase 4 checklist + git bundle check
```

Needs Python 3 and `cryptography` only. No internet, no database server.

## Stuck ladder

15 min: ask the other worker (through the human) or re-read the contract. 30 min: simplify or mock and
label it. 45 min: cut it and note what was cut in `docs/LIMITATIONS.md`.
