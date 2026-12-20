# Demo runbook (about 6 minutes)

**One line:** ConsentMesh sits around an ordinary shop app and makes consent, deletion and breach alerts work, with proof, without changing the shop's code.

## Before you go on (10 minutes ahead)

1. `git switch feat/demo-flow-alignment` (until PR #6 is merged), then `cd C:\Users\devne\BugBusters`.
2. In Git Bash: `bash governance/scripts/start_demo.sh`. It resets the data and starts the server. Leave it running.
3. Open <http://127.0.0.1:8000/gov/>. Keep a second tab on <http://127.0.0.1:8000/gov/?fixtures=1> (sample data, works even if the server dies).
4. Open a second Git Bash window in the repo for the breach step.
5. Browser at 100% zoom, full screen. Close other tabs.

If you rehearse, stop the server (Ctrl+C) and run `start_demo.sh` again: one person can only be erased once per fresh start.

## The flow

| Time | Where | Do | Say |
|---|---|---|---|
| 0:00 | Slide or voice | none | "A shop holds names and phones in ten places. When someone says stop or delete, can the shop prove it did?" |
| 0:30 | **Consent** tab | On *Marketing text messages* press **Try it: send a test message**. It is blocked. Press **Allow**, then **Try it** again: sent. Press **Stop**, **Try it**: blocked again. | "No choice recorded means blocked. Allow and Stop are the same one click. Every change is in a log that locks each entry to the one before." Point at *Consent log: Intact*. |
| 1:30 | Consent tab | Expand **Privacy notice (draft)**. | "The notice lists each detail, why, how to stop, how to complain. It is shaped on Rule 3 of the new DPDP Rules." |
| 1:50 | **Data and deletion** | Show the strip of five kinds of place and the map. | "Eleven places, five kinds: database, cache, analytics, logs, a third party. This reads the real files, live." |
| 2:15 | Data tab | Tick **make the SMS provider fail once** and **apply DPDP Rule 8(3) now**. Press **Erase user_402's data**, read the dialog, **Send me a one-time code**, type the code, **Confirm and erase**. | "A code first so nobody erases someone by accident (shown on screen only because no SMS is sent). The target is under 60 seconds; it says how long it took." |
| 3:00 | Data tab | Point at the result, then **Did every place confirm?** Press **Retry now**. | "The shop's own places are done and signed. The SMS provider said 503, so it waits for confirmation and the rest was not held up. Retry, confirmed. The provider is a mock." |
| 3:25 | Data tab | Show **Message to the customer**; click **हिन्दी** and **ಕನ್ನಡ**. Show **Kept for tax and accounting records**. | "Plain words, three languages, no jargon: what went, what stays for tax and until when." |
| 3:50 | Data tab | In **Locked store (DPDP Rule 8(3))** press **Run the deletion check now** (nothing is due), then **Demo: move the clock forward 400 days**, then the check again. Press **Verify** in the history table. | "The new rules ask shops to keep records of each transaction for a year even after a deletion request. So the details are removed from every working system, sealed with a key kept apart, and delete themselves on their date. The certificate has no personal data and anyone can verify it." |
| 4:30 | Second terminal | `bash governance/scripts/breach_demo.sh` | "A staff account exports the whole customer table." |
| 4:50 | **Incidents** tab | Show the incident, the five rules, the alert in Kannada, the Board draft. | "It spots it, drafts a plain alert to each person in their language and the Board report with the 72-hour clock. People review and send; it sends nothing itself." |
| 5:20 | **DPDP readiness** tab | Show the countdown. Press **Jump to 13 May 2027**, then **Back to today**. | "On 13 May 2027 the rules start binding the shop. This shows, rule by rule, what is built, what is partly built and what the shop must still do." |
| 5:50 | Close | "What this tool cannot do" list at the bottom of any page. | "We list what it can't do: copies at third parties, edits on the host, real sign-in. Scaling to many servers is designed, not built, and we say so." |

## What is a stand-in (say it before they ask)

- SMS provider: a mock. Its retry queue is simulated (you press Retry).
- One-time code: shown on screen, no SMS goes out. The demo PIN still works for scripts.
- Guardian check for under-18s: a PIN, not real identity checks.
- Encryption key for the locked store: a file next to it. A real shop needs a key vault.
- Hindi and Kannada text: first drafts, not yet reviewed by a fluent speaker.
- Not built on purpose: tokenization and per-person encryption keys (the shop app stores plain text, so a key would not make it unreadable).
- This is guidance, not a compliance certificate. Every page says so.

## If something goes wrong

| Problem | Fix |
|---|---|
| Port already in use | `PORT=8001 bash governance/scripts/start_demo.sh`, then use that port in the URL and for `breach_demo.sh`. |
| Page is blank or stale | Hard refresh (Ctrl+Shift+R). Still wrong: use the `?fixtures=1` tab. |
| "Already erased" | Restart with `start_demo.sh` (fresh data). |
| Code rejected | Press **Send a new code** in the dialog. |
| Breach script fails | Check the server window is still running; run it again once. |
| Clock stuck in the future | Press **Demo: reset the clock** or restart. |

## Likely questions

Short answers are in `docs/JUDGE_QA.md` (Q1 to Q38). The ones to know cold: why no Kafka or load balancer (Q4b), why no tokenization (Q30), is it legally compliant (Q31), what is the biggest gap (Q33), how the locked store works (Q36).

## Scaled-up version (say, do not demo)

A separate stack in `scaled/` is started: Postgres, Kafka, three API servers behind a load balancer, and a cache standing in for a CDN, with a 50,000-customer synthetic dataset. It is a first cut, not the submitted build.
