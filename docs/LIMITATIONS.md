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
| Demo PIN for the data-principal check (`verified_by: "demo_pin"`). It is a constant: **anyone who can reach the server can send it**, for consent, erasure, the clock and retention runs | Real sign-in or OTP, and per-request tokens |
| Separate demo guardian PIN (`guardian_pin`) for a minor's guardian check. The person using the page cannot declare a guardian in the request body, but the PIN is also a constant | A real guardian verification flow |
| Consent and erasure events are always recorded with the actor `data_principal`. For staff reads, the actor comes from the `X-Actor` request header, which any caller can set | Real staff identity |
| Server binds to `127.0.0.1` by default. Use `--host 0.0.0.0` only on a trusted network | Authentication, TLS, network controls |
| Live-demo bridge endpoints (`/api/demo/reset`, `/api/consent/<id>`, `/api/erase/<id>`, `/api/demo/simulate-leak`) accept unauthenticated loopback/CORS demo calls for judge walkthroughs; outbound SMS is mocked (`sms_provider: "mocked"`) | Per-user SSO/MFA, RBAC, signed webhooks, and real SMS gateway |
| Simulated clock for retention | Real time and a background job |
| Privacy contact is a demo address | A monitored mailbox |

## Known gaps we chose to disclose rather than hide

- The seed app writes the name and phone of the person on every marketing send into `app.log`. We redact new lines only for people who are already erased, because the lineage demo counts those lines. We did not edit the seed.
- The seed writes `admin=staff_1` for user reads and `admin=staff_9` for every export in `access.log`, whatever `X-Actor` says. The breach baseline reads that file at start, so after a restart the actor `staff_9` may look "known" and R-NEWACTOR stops firing for it.
- Any later read of an erased person's ID re-adds one `access.log` line (user ID and staff ID only), so "one retained line" holds until someone reads that ID again.
- If an erasure fails and the rollback itself fails (for example a locked or read-only file), the request is marked `rolled_back` with an `ROLLBACK INCOMPLETE` note in the ledger, and the snapshot folder under `runtime/snapshots/` is **kept** so a person can restore by hand. That folder contains personal data until they do.
- Someone with host access can rewrite the whole ledger from row 1 and recompute every hash. The head hash printed on each certificate narrows this; an external anchor would remove it.
- Signing-key files are created with mode 0600, which has no effect on Windows.
- A retention run needs `user_id` or an explicit `all: true`. Because the seed has users with 2025 activity, "all" after advancing the clock far enough erases hundreds of people; the demo only ever runs it for one person.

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

## Demo-flow additions: what is a stand-in

- **The SMS provider is a mock** (`gov/vendor.py`, a JSON file under `data/vendor/`). It holds a contact only after a marketing text is allowed. Its 503 is a demo switch, and the retry queue is simulated: the next automatic try is shown, but a person presses Retry. A real provider's deletion API, authentication and delivery guarantees were not checked.
- **The one-time code is a demo stand-in.** The server shows the code on screen because no SMS is sent. The demo PIN still works for scripts, so this is not real verification.
- **Keep period for orders** is the longer of 72 months after the due date of the annual return for the order's financial year (CGST Act s.36, read from secondary sources, not the Act itself) and 8 years from the order date (a business floor). Income-tax and company-law periods were not checked, and a pending appeal or investigation extends the GST period. Confirm with a chartered accountant.
- **The plain-words summaries are drafts.** The Hindi and Kannada text needs a fluent reviewer.
- **Not built, on purpose:** tokenization and per-user key destruction. The seed data is already plaintext, so destroying a key would not make it unreadable.

## DPDP alignment (built around 13 May 2027)

- **Not a compliance certificate.** The readiness tab compares the build with the Rules; it does not make a shop compliant. The rule text was read from the Gazette PDF (G.S.R. 846(E), 13 Nov 2025) supplied by the project owner. Counting "eighteen months after" 13 Nov 2025 as 13 May 2027 is a reading to confirm with counsel.
- **Rule 8(3) locked store, what it is and is not:** it seals database rows and application-log lines for a year after each transaction, then deletes them automatically. The key is a file next to the store (a real shop needs a key vault); no service can read sealed data, so a State request is handled by hand; exports, caches and backups are copies and are erased, not held; whether holding order personal data is the right reading for a given shop is for counsel. It switches on by itself on 13 May 2027, or with the demo switch (`POST /gov/api/demo/rule-8-3`, PIN).
- **Children:** the guardian check is a demo PIN. Rule 10 asks for checks against reliable identity and age details or a virtual token. Analytics is always blocked for under-18s (Act s.9(3)); whether guardian-approved SMS marketing counts as "targeted advertising directed at children" is a legal question, so that rule is unchanged.
- **Notice:** the draft privacy notice is English only. Access to a copy, correction and nominating someone (Rule 14) are not built.
- **Security (Rule 6):** no encryption, masking or tokens, because the seed app stores plain text; the demo PIN is not access control.
- **Third Schedule:** the 3-year inactivity rule applies only to e-commerce or social media with 2 crore or more registered users, or gaming with 50 lakh or more. A small shop is below that; the 12-month period is its own choice.
