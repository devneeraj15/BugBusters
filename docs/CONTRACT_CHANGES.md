# Contract changes

`governance/gov/contracts.py` is owned by P1 (Antigravity) and frozen. To change it, P2 (Claude) adds
a numbered entry here; P1 applies it to `contracts.py` at the next checkpoint. Nobody edits
`contracts.py` in the middle of a phase.

## Applied by the initial seed commit

1. **Added purpose `security_logging`.** The blueprint list had six purposes, but `logs/access.log`
   (user ID and staff ID, kept as traffic data) did not fit any of them honestly. It is not in
   `USER_TOGGLEABLE`.
2. **Added `CONSENT_STATES` and `NOT_COVERED`.** `NOT_COVERED` is the fixed list printed in every
   erasure certificate and on the dashboard.

## Extensions P1 should know about (no change to existing names)

- `Incident` objects built by `breach_rules.build_incident` also carry `table` and `fields`
  (extra keys; existing keys are unchanged).
- `lineage.scan` returns `possible_matches` and `possible_total` next to `findings`.
- `erasure.apply_db` and `erasure.rewrite_file` take the data map as an argument:
  `apply_db(conn, actions, datamap, cert_id)` and `rewrite_file(src, dst, actions, ids, datamap)`.
  Pass only the actions for that one file to `rewrite_file`.
- `certificate.build(result, datamap, ids)` takes a result dict (see its docstring) and refuses to
  build if the body would contain the person's identifiers.

## Open requests

None.
