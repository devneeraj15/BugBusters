# What ConsentMesh cannot do

> Guidance only. This tool helps with privacy tasks; it does not make any organisation
> legally compliant and is not legal advice.

This list is also shown in the dashboard and printed (as `not_covered`) in every erasure certificate.

## Not covered

| Gap | Why it matters |
|---|---|
| Copies held by third parties, for example the SMS provider that received marketing messages | We cannot reach into another company's systems. We can only note that a deletion request would need to go to them. |
| Exports, screenshots or files copied outside the app folders | The tool only sees the 10 mapped locations. |
| Backup media other than `data/backups/users_backup_2026-10-31.json` | Other backups are unknown to the tool. A restore guard (P1) stops the mapped backup from bringing a person back. |
| Someone with file access to the host | They can rewrite `governance.db` from the first row. Printing the ledger head hash in each certificate reduces this but does not remove it. |
| Name variants below the match threshold (such as "A. Kulkarni") | Only user ID, normalised email and normalised phone trigger erasure. Name-only matches are listed for human review and never erased automatically. |
| Records the app writes after a person is erased | Only new log lines are scrubbed if P1 enables write-path redaction (optional). |

## Demo-grade stand-ins (labelled, not production)

| Stand-in | What a real system would do |
|---|---|
| Demo PIN for the data-principal check (`verified_by: "demo_pin"`) | Real sign-in or OTP |
| Actor taken from the `X-Actor` request header | Real staff identity |
| Simulated clock for retention | Real time and a background job |
| Privacy contact is a demo address | A monitored mailbox |

## Assumptions (not legal advice)

- Legacy users start as `not_recorded`, which blocks marketing until a person grants consent. The seed app has no consent baseline, so this is a choice, and membership of `marketing_list` is shown as "legacy list, no consent evidence".
- Order amounts, item and status are kept after erasure so sales totals do not change. The reason given in the certificate is a business-records reason, and whether a specific tax rule requires it has not been checked.
- The `access.log` line (user ID and staff ID only) is kept as security traffic data. The retention period is an assumption.
- Retention values (inactive 12 months, notice 48 hours before) are business settings in `config/policy.json`.
- Breach thresholds and the 72-hour report timer are configurable and were not checked against any official text.
- Hindi and Kannada notices are first drafts and need review by a fluent speaker before use.
- Alerts and the regulator draft are drafts. A person reviews them before anything is sent.

## Deliberately not built in 9 hours

- Encrypting existing plaintext with per-user keys and destroying the key on erasure (crypto-shredding). The existing data is already plaintext, so it would not help; it is future work for new data and backups.
- Calling third-party deletion endpoints (the SMS provider is listed as not covered).
- Real authentication, Postgres or Redis, and machine-learning anomaly detection.
