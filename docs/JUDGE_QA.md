# Judge Q&A sheet

> Guidance only. ConsentMesh helps with privacy tasks; it does not make any organisation legally
> compliant and is not legal advice. Say so before a judge has to ask.

Short answers first, then the proof you can show. Numbers are from the seed data: 500 users, 1,037
orders worth Rs 848,713, 80 orders worth Rs 70,470 in November 2026, judge user `user_402`.

## About the approach

**Q1. Your Phase 1 plan used FastAPI, React, Postgres, Redis and crypto-shredding. Why is the build different?**
The Phase 2 problem gave us a real shop app (standard-library Python and SQLite) and said plug into it, do not rewrite it. Adding a new stack would mean rewriting the app. So ConsentMesh runs in the same process. Crypto-shredding was dropped because the seed data is already plaintext: destroying a key cannot make it unreadable. It would help new data and backups, which is in `DESIGN.md` section 8.

**Q2. How do you know you did not change the app?**
`app.py` is pinned by SHA-256 (`4d2e138f...`). The server refuses to start if it differs, `verify_submission.sh` checks it, and a test compares our server's answers with the raw seed's, byte for byte. Show: the hash line in the demo output.

**Q3. Why rules and not machine learning for breach detection?**
500 users and no labelled incidents give nothing to learn from, and a rule can be read out to an auditor ("fired R-EXPORT and R-NEWACTOR"). Cost we accept: it misses slow scraping that stays under every threshold.

**Q4. Is this a product or a demo?**
A working prototype of the three promises against a realistic app. The stand-ins (demo PIN, actor from a header, simulated clock) are labelled on the dashboard and in `LIMITATIONS.md`.

**Q4b. Why no Kafka or load balancer? Would it scale?**
Not as built, and we chose that. It is one process on SQLite, so two copies behind a balancer would race on the ledger chain and the erasure lock. Erasure is also all-or-nothing: the certificate is only signed after a clean re-scan, and a queue makes that harder to promise. The path to scale is in `DESIGN.md` section 7: Postgres first, then a connector interface, then a queue, then more instances. Show: the live re-scan view for the idea of "always checking".

## Consent

**Q5. What stops marketing after someone withdraws?**
A guard in front of `POST /api/marketing/send`. With no consent recorded it returns 403 `not_recorded`, after Allow it returns 200, after Stop it returns 403 `consent_withdrawn`. Every change and block is in the ledger. Show: the three calls in a row.

**Q6. Why is "no record" treated as "no consent"?**
The seed has no consent baseline, so assuming yes would mean marketing to 361 people with no evidence. This is a choice, written in the assumptions.

**Q7. How are children handled?**
45 users are under 18. Marketing to them is blocked even after a grant unless a guardian is verified (`minor_no_guardian`). The dashboard shows how many are on the marketing list. The guardian check is a separate demo PIN, not real verification.

**Q8. Can someone just edit the consent log?**
Each row hashes the one before it, and verification compares every stored column with the hashed payload. An edit gives `broken_at` at the first bad row, and the database refuses updates and deletes. Honest limit: someone with full host access could rebuild the whole chain. The head hash on every certificate narrows that, and an outside anchor would remove it.

## Erasure

**Q9. What does "erased" mean here?**
For `user_402`: 25 records across 9 of 10 locations (database tables, two logs, four JSON files), none left afterwards except one traffic line in `access.log` (user ID and staff ID only, kept as security traffic data, an assumption). A re-scan after erasure must come back empty or the erasure fails and rolls back.

**Q10. Why not delete the user row?**
The seed does not enforce foreign keys, so deleting would leave 5 orders and 2 tickets pointing at nobody. We keep an ID-only tombstone. Checked after every erasure: 0 orphans, 1,037 orders, Rs 848,713, November 80 orders and Rs 70,470 unchanged.

**Q11. Which records can you not erase, and why?**
Order amounts, item and status (sales records; the reason is a business-records assumption, no specific tax rule was checked). The `access.log` line. Copies we cannot reach: the SMS provider, outside exports, other backups. All of it is on the certificate under "kept" and "not covered".

**Q12. What if the erasure fails halfway?**
Everything is rolled back from snapshots, the failure is logged, no certificate is issued, and the caller gets a JSON error. If even a restore fails, it is logged as `ROLLBACK INCOMPLETE` and the snapshot is kept for a manual restore. Tested by injecting faults.

**Q13. What stops a restored backup from bringing the person back?**
We store HMACs of the identifiers as a tombstone. `restore_backup.py` re-erases anyone in that list. Show: restore, then check `user_402` is still `[erased]`.

**Q14. Can I trust the certificate?**
It is signed (Ed25519), holds counts and hashes only, and the code refuses to build one that would contain the person's identifiers. The dashboard Verify button checks the signature, that the ledger is intact and that the certificate's ledger hash exists. `verify_cert.py --fingerprint` pins the key so you do not trust only the server.

**Q15. Retention: what happens at 12 months?**
Inactive for 12 months means a plain notice, then erasure at least 48 hours later with `trigger=retention_expiry`. If a notice goes out late, the promised date moves out. We use a simulated clock so a year takes seconds: for `user_402` the last order is 2026-11-06, notice 2027-11-04, erasure 2027-11-06. The 12 months and 48 hours are business settings, not legal advice.

## Breach

**Q16. How do you decide something is a breach?**
Five rules add points, 50 or more opens an incident: export endpoint by someone not on the allowlist (50), 50 or more rows in one response (40), an actor not in the access-log baseline (30), outside 09:00 to 18:00 Monday to Friday (20), more than 30 people read in 10 minutes (40). The demo export scores 180.

**Q17. How do you know exactly who was exposed?**
The incident lists the people and the field names returned (never the values), and for tickets also finds emails or phones typed into free text. Show: 500 people, 7 fields; `user_402` flagged for her email inside ticket text.

**Q18. What do the people receive?**
A plain draft alert in English, Hindi or Kannada: what happened, which details, likely effect, what to do, who to contact. Hindi and Kannada are first drafts that need a fluent reviewer. Nothing is sent; a person reviews drafts. A regulator report draft is stamped DRAFT with the 72-hour window.

**Q19. Why 72 hours?**
It is a configurable setting in `policy.json` and was not checked against any official text. We do not quote penalties.

**Q20. Does it block the leak?**
By default it detects and drafts; it does not block. With `ENFORCE_EXPORT_BLOCK=1` the export returns 403. We chose detect-first so a false positive cannot stop a real business process.

## Honesty and testing

**Q21. What can your tool not do?**
Third-party copies, files copied outside the app, other backups, direct edits on the host, real sign-in. It is on every dashboard tab and printed on every certificate. We never claim compliance.

**Q22. How did you test it?**
37 unit tests and 33 end-to-end tests that start a real server on a temp copy of the data. We also ran five independent test agents (consent, erasure, breach and retention, security, dashboard). They found 4 blockers, all fixed with regression tests, and `docs/RCA.md` lists every finding with its cause. Show: `RCA.md`.

**Q23. What is still wrong?**
The demo PIN and actor header are constants any caller can send. The seed itself logs names and phones on every send, and it hard-codes staff IDs in `access.log`, which we may not edit. A single off-hours read by an unknown actor opens an incident. All in `LIMITATIONS.md`.

**Q24. Is the data real?**
No. The seed is synthetic. We use no real personal data.

**Q25. What would you do with another week?**
Real authentication, an outside anchor for the ledger head, a connector interface so a new data location is one small class, background erasure with progress, and encryption keys per user for newly written data.

## If a judge asks for a live action

| Ask | Do |
|---|---|
| "Show it is not just a screenshot" | Run `demo.sh`, or the four-minute script in `PLAN.md` section 7 |
| "Withdraw her consent" | Dashboard, Consent tab, Stop, then send: 403 |
| "Delete her" | Erasure tab, Erase, then `sqlite3` and `grep` show nothing |
| "Prove the certificate" | Verify button, or `verify_cert.py` |
| "Leak the data" | Export as `X-Actor: staff_9`, open Incidents |
| "What if I edit the log?" | Copy `governance.db`, change a row, verify shows `broken_at` |

## Added for the demo flow

**Q26. What if a third party does not confirm the deletion?**
The shop's own places are erased and signed as usual; they are never held up. The provider is marked "pending acknowledgement" with the attempt number and the time of the next try, and a Retry button repeats the call. Each step is in the log (`vendor.deletion_requested`, `_pending`, `_acknowledged`). Show: tick the demo control, erase, see the amber "Did every place confirm?" card, press Retry. The provider here is a mock and the retry queue is simulated.

**Q27. How do you stop someone erasing another person's data?**
Erasing needs a one-time code (6 digits, 5 minutes, single use, locked after 5 wrong tries). In the demo the code is shown on screen because no SMS is sent; in real use it goes to the person's phone. The demo PIN still works for scripts, so this is a stand-in, not real verification.

**Q28. How long does erasure take, and how do you know?**
The target is under 60 seconds. The page shows the time when it finishes (under 1 second on the demo data) and the history table keeps it per request.

**Q29. What does the person see afterwards?**
A plain-words message in English, Hindi or Kannada: what was deleted, what was kept and why, the keep period, and what we cannot reach. It contains counts and place names only. The kept order records are listed on the page with their amounts and keep-until dates.

**Q30. Why no tokens or per-user encryption keys, as in the original plan?**
The shop app stores names and phones in plain text in several places we may not change. Destroying a key would not make those copies unreadable. It would help for new data and backups; that is in `DESIGN.md` section 8.

## DPDP and the May 2027 date

**Q31. Does this make a shop DPDP compliant?** No. It shows what the Rules ask, what the app already does, and what is missing, with a countdown to 13 May 2027 when Rules 3 and 5 to 16 start to apply. It says so on every page.

**Q32. How did you check the rules?** First from a third-party copy, then re-read against the Gazette notification G.S.R. 846(E). That caught two things: Rule 8(3) also says erase after the year, and its example keeps order details even if the person deletes the account.

**Q33. What is the biggest gap?** Rule 8(3). Erasing personal details on request conflicts with keeping them one year for State access purposes. We show the gap, the date, and the two options (docs/DPDP_MAPPING.md) instead of guessing.

**Q34. How long do you keep order records?** The longer of 72 months after the annual-return due date for that financial year (CGST s.36) and 8 years from the order date. Each order shows both dates. The 8-year floor is our choice; other laws were not checked.

**Q35. Why is analytics blocked for children when a guardian agrees?** Act s.9(3) bars tracking or behavioural monitoring of children; the exemptions in the Fourth Schedule are for clinics, schools and similar, not shops.

**Q36. How does the locked store work, and who can read it?** On an erasure request after 13 May 2027, personal details are removed from every working system at once. A sealed copy (database rows and application-log lines under a year old) is encrypted with AES-256-GCM, with the key kept in a separate place. Nothing in the app can read it. Each item deletes itself one year after its transaction; when the last one goes the key is destroyed. Answering a State request is a manual legal step.

**Q37. Isn't keeping data after an erasure request the opposite of privacy?** It is a trade-off the Rules force: Rule 8(3) asks shops to keep records of each transaction for a year, and its own example keeps order details even if the person deletes the account. We keep the minimum, lock it away from all use, tell the person exactly what and until when, and delete it automatically. Whether it fits a given shop is for counsel, so it is switchable.

**Q38. What if sealing fails halfway?** The whole erasure rolls back and the sealed file and key are removed. A test forces a failure after sealing and checks that nothing is left and a retry works.
