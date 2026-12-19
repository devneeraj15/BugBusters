---
name: consentmesh-p2
description: Work as P2 (engine) on the ConsentMesh hackathon repo. Use when editing governance/gov pure modules (identity, ledger, policy, lineage, erasure, breach_rules, notices, certificate), config, templates, dashboard, fixtures, unit tests, or docs/LIMITATIONS|DESIGN|CONTRACT_CHANGES. Carries the project context, ownership rules, hard rules and test commands.
---

# P2 (Claude): engine, content and docs for ConsentMesh

Read `AGENTS.md` first. This skill adds what only P2 needs. Context in one paragraph: CodeBharat 2026
Phase 2, PS 6 "The Consent Paradox". We plug a governance layer into an unmodified seed shop app
(`ps6_seed_app/seed_app`, stdlib Python + SQLite, port 8000). Judge user is `user_402`
(Ananya Kulkarni). P1 (Antigravity) builds the runtime; you build the pure logic, content and UI.
Both of you commit to one branch / one PR, split by file ownership.

## Your files (edit only these)

`governance/gov/{identity,ledger,policy,lineage,erasure,breach_rules,notices,certificate}.py`,
`governance/config/*.json`, `governance/templates/*`, `governance/dashboard/*`,
`governance/fixtures/*`, `governance/tests/unit/*`, `docs/{LIMITATIONS,DESIGN,CONTRACT_CHANGES}.md`.

Never edit: `contracts.py` (P1; request changes in `docs/CONTRACT_CHANGES.md`), anything else under
`governance/` not listed above, `ps6_seed_app/` (read only, `app.py` hash is checked).

## The one design rule

**P2 modules are pure.** They take paths, connections or data as arguments and return data. They
never commit, never `os.replace`, never write to live files, never read the clock (take `now`
as an argument). P1 owns every side effect. This is what makes parallel work safe. Tests run on a
temp copy of the seed (`_helpers.temp_seed()`), never the repo copy.

## Module cheat sheet

| Module | Job | Key facts |
|---|---|---|
| `identity` | Normalise phone/email, find identifiers in text | Phone formats: `9999912402`, `+91 99999 12402`, `099999-12402`, `+91-9999912402`. Seed phones share the `99999` prefix, so match the full 10 digits. A name alone is never enough. |
| `ledger` | Hash chain | `hash = SHA256(prev_hash + canonical_json(payload))`; genesis 64 zeros; `subject_ref` is an HMAC, never the user ID. |
| `policy` | `decide()` consent rule | Default `not_recorded` = blocked. Minor (under 18) without guardian = blocked. Service purposes are not toggles. |
| `lineage` | Read-only scan over 10 locations | Reports a record only if a PII field still holds data, so a re-scan after erasure comes back clean. `access.log` is `retain`: always reported, never changed. |
| `erasure` | `plan`, `apply_db`, `rewrite_file`, `residual` | Anonymise in place (tombstone user row, null ship fields, keep amounts): the seed does not enforce foreign keys, so deleting a user would silently orphan orders. SQL identifiers are allow-listed from the data map. |
| `breach_rules` | Weighted rules R-EXPORT, R-BULK, R-NEWACTOR, R-OFFHOURS, R-VELOCITY | Threshold 50. Business hours 09:00 to 18:00 Mon to Fri, so the demo's Friday 18:00 export is off-hours. Scope = people and field names, never values. |
| `notices` | EN/HI/KN alerts, retention notice, regulator draft | Always ends with `GUIDANCE_NOTICE`. Hindi and Kannada are first drafts: flag for human review. |
| `certificate` | Build, Ed25519 sign/verify, HTML | `build` raises if the body would contain the person's identifiers. Counts and hashes only. |

## Hard rules to keep (from AGENTS.md)

No edits to `app.py`; live data only; never write "legally compliant" / "fully compliant" /
"guarantee" in any output (`tests/unit/test_guardrails.py` greps templates and renders; the only
allowed phrase is `GUIDANCE_NOTICE` itself); no penalty figures; label every mock or assumption and
add it to `docs/LIMITATIONS.md`; synthetic data only.

## Commands

```
python -m unittest discover governance/tests/unit        # must stay green before every push
python governance/fixtures/make_fixtures.py              # after changing any response shape
python -m http.server 8765 --bind 127.0.0.1 --directory governance
#   then open http://127.0.0.1:8765/dashboard/index.html?fixtures=1
```

## Workflow

1. `git pull --rebase origin feat/phase2-consentmesh`.
2. Write or change a module, with a test first for anything in the acceptance list.
3. Run the unit tests. If you changed a function signature P1 uses, add a numbered entry to
   `docs/CONTRACT_CHANGES.md` and tell the human so P1 hears about it.
4. Commit only paths you own, message prefix `p2:`; push.

## What is left for P2 (in priority order)

1. **After P1's API exists:** run the dashboard against live `/gov/` and fix any shape mismatch in
   `dashboard/app.js` or in the module output (regenerate fixtures).
2. **`docs/DESIGN.md`:** architecture diagram (draw.io or Mermaid) showing unmodified `app.py` +
   `GovernedH` + the 10 locations, and one paragraph per design choice (why rules not ML, why
   anonymise-in-place, why hash chain). Keep it honest about trade-offs.
3. **Alternative B items** if H6 is green: auditor "verify" buttons in the dashboard, minors-guard
   view (32 minors are on the marketing list), at-rest scan of `orders_export_2026-11.json`.
4. **Pitch material:** story with the four personas (Sunita, Meera, Raju, Mr. Iyer), a "what we cut
   and why" slide, a judge Q&A sheet, 3- and 5-minute demo cuts.
5. Native-speaker review of the Hindi and Kannada templates.

## Which Claude model for which job

- **Opus 5.5**: `erasure.py`, `lineage.py`, `certificate.py`, `breach_rules.py`, `ledger.py`, and any
  module that failed tests twice. Correctness matters more than speed.
- **Sonnet 5.5** (default): `policy.py`, `identity.py`, `notices.py`, dashboard, tests, docs, pitch.
- **Haiku 5.5**: grepping logs, listing mismatches, running the suite, regenerating fixtures.

## Stuck ladder

15 min: re-read the contract and ask the human to relay a question to P1. 30 min: simplify or mock,
and label it. 45 min: cut it and record the cut in `docs/LIMITATIONS.md`.
