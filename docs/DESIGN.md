# Design notes (P2)

> Guidance only. This tool helps with privacy tasks; it does not make any organisation
> legally compliant and is not legal advice.

The full architecture picture and per-choice reasoning are still to be written once P1's runtime
exists (see the P2 checklist in `.claude/skills/consentmesh-p2/SKILL.md`). The decisions already made
are in [PLAN.md](PLAN.md) section 2 and the table below.

| Choice | Why | Trade-off we accept |
|---|---|---|
| Rules, not ML, for breach detection | 500 users, no labels, 9 hours; a rule can be explained to an auditor and repeated in a demo | Misses slow, clever scraping that stays under every threshold |
| Anonymise in place, not delete | The seed does not enforce foreign keys, so deleting a user would silently orphan orders and tickets | The user row stays as an ID-only tombstone |
| Hash-chained ledger in a separate `governance.db` | Tamper evidence with a few dozen lines of standard library code; survives data resets | Someone with host access can rewrite the whole chain; the head hash in each certificate narrows this |
| Name-only matches are never erased | Shared names exist in the seed; wrong erasure is worse than a human review | Initial or misspelt names need a person to review |
| Pure engine modules, side effects in P1 code | Two agents can work in parallel without touching the same files | Slightly more wiring in P1's orchestrator |
