# ConsentMesh walkthrough (about 7 minutes, three pages)

Team Bug Busters, CodeBharat 2026, problem statement 6, "The Consent Paradox".
Guidance only: this does not make any organisation legally compliant and is not legal advice. All data is synthetic.

## Two ways to show it

**Hosted (nothing to install):** open `https://shubhamvithalkar.github.io/BugBusters/`.
- Page 1 is the story, page 2 (`app/`) is the 3D database tour, page 3 (`app/#/auth`) is sign-in plus the roles, the four stages and the scope.
- There is no server behind it. A small synthetic server runs inside the browser tab, seeded from the starter-kit sample data, so every switch, the SMS gate test, erasure, the chain check and the date picker still respond. Changes last until the tab is closed; nothing is sent anywhere.

**Local (the real server):**
1. In a terminal: `cd governance`, then `bash scripts/reset_demo.sh` (in cmd or PowerShell use `"C:\Program Files\Git\bin\bash.exe"` instead of `bash`), then `python run_governed.py --port 8000`.
2. Open `landing/index.html` by double-click. Its page 2 and page 3 links go to `http://127.0.0.1:8000/gov/`.

Speak in English or Hindi: the language button (top right of page 1) or the `L` key switches the page.

One rule: a person can be erased once per fresh start (hosted: per browser tab). After a rehearsal, reset (local) or open a new tab (hosted).

---

## Page 1: the story (about 2 minutes)

**Open on the "off" state.** Do not touch anything yet.

> "This is how consent works in most small shops today. One 'Accept all' button. The customer says yes to everything, for everyone, forever."

Point at the right-hand panel: red dots wandering, yellow dashed lines going to question marks.

> "Our shop app keeps a customer's data in ten places: four database tables, two log files, an export file, a backup, a cache and an analytics table. Nobody has a map. Some copies leave the building, those yellow question marks."

Point at the ticket card with the clock running.

> "A customer writes: delete my data. A developer opens the databases one by one, then the logs, then the backups. Our problem statement puts this at two to four days, and even then nobody can prove it is finished."

Point at the three stat tiles: **2–4 days, places we can name: ?, proof: None.**

**Now click the switch, top right (or press Space).** Let the animation play for a second without talking.

> "Same shop. Same code. We have not changed a line of it. We put one layer around it."

Read the three tiles that flipped: **under 60 seconds, 10 of 10 places, signed receipt.**

Then, as the left side shows each card:

1. **Consent, one purpose at a time.** Click Stop on Analytics, then Allow again. "Each purpose has its own switch, and every click is locked into a tamper-evident log. You can see the log entry number and its fingerprint appear."
2. **Erase a customer.** Watch the five groups tick off: database, logs, exports and backups, cache, analytics. "Ten places, grouped into five kinds, cleared one after another. The stamp at the end is a signed certificate with no personal data in it. Anyone can verify it."
3. **The leak card (appears after a few seconds).** "At 7:11 in the morning a staff account exports 500 customers. We spot it from the access log, draft a plain-words message for each person in English, Hindi and Kannada, and start the clock for the report to the Data Protection Board."

Close page 1 with the blue card:

> "That was the idea. Now let me show you that it is real, and how the databases are handled."

Click **Open page 2: 3D database tour** (or the "2 · 3D database tour" tab).

---

## Page 2: the 3D database tour (about 3 minutes)

The page opens straight on the 3D tour.

### Before (the red view)

> "Each cylinder is a real storage place in the unmodified shop app. Users, orders, tickets, the marketing list. The slabs are log files. The boxes are exports, a cache and a backup. The red lines are data flowing from the app into every one of them."

Click **Simulate Manual Deletion**.

> "This is what a developer does today. They delete the user from the main table. Look at the numbers on the labels: the copies in orders, tickets, logs, exports and backups are still there. Orphaned copies. That is exactly the gap."

### After (the blue and green view)

Click **AFTER: With ConsentMesh**.

> "Now there is a sidecar between the app and the data: a policy gate, a ledger and a signing key. The app still talks to its databases, but every send, every export and every erasure goes through the gate."

Click **Test Consent Gate (403)**.

> "The customer has withdrawn marketing consent. The app tries to send an SMS anyway. The gate answers 403, blocked, and the blocked attempt is itself written to the ledger."

Click **Run 1-Click Atomic Erasure**.

> "One click. Stage one: scan all ten places. Stage two: purge them in one transaction. Stage three: verify. Stage four: sign the certificate. Every cylinder turns green and the receipt appears."

Tick **Inject Fault (Rollback)** and run it again.

> "And if something fails halfway, say a log file is locked? Nothing is half-deleted. The whole batch rolls back, and the person stays protected until it is fixed."

Click any cylinder to show what is inside and what rule applies to it.

> "Tax records are the exception. The law makes us keep invoices, so order amounts stay, but the name, phone and address are removed. The certificate says what was kept and why."

---

## Page 3: sign in, and what the other pages did not cover (about 2 minutes)

Click **3 · Sign in** at the top. Point at the panel on the left: the audit chain is intact and the signing key is shown.

> "Nobody can erase someone else's data without proving who they are. Two roles: the customer, and the engineer or auditor who has to prove it was done."

Scroll down once: the two roles, the four stages (consent gate, ten-place discovery, rollback-safe erasure, signed receipts and breach alerts) and the honest scope list. Then scroll back up and click **Enter as Ananya**.

- **Consent tab:** per-purpose switches, a "send test message" button that shows the 403 live.
- **Data tab:** the lineage map, and erasure with the one-time-code step (the code is shown on screen for the demo).
- **Incidents tab:** run `bash governance/scripts/breach_demo.sh`, and a leak incident appears with its plain-language alerts.
- **Readiness tab:** a countdown to 13 May 2027, when the shop-side duties of India's DPDP Rules 2025 start, with each rule marked built, partly built or gap.

---

## Why we built it this way (answers to likely questions)

**Why a sidecar and not a library inside the app?** The shop app is the customer's code and we are told not to change it. Our check proves we did not: its fingerprint (SHA-256) is the same before and after.

**Why not tokenization and per-user encryption keys?** We designed them but did not build them. The seed app stores names and phones as plain text, so destroying a key would not make anything unreadable. Faking it would be dishonest. It is the next step for a new build, not a retrofit.

**What are the third-party libraries for?** Ed25519 and AES-256-GCM (Python `cryptography`) for the signed certificates and the sealed one-year store; React, Vite and three.js for the dashboard and the 3D page; the server itself is plain Python with SQLite, so it runs offline with no cloud service and no AI model at run time.

**Is it legally compliant?** No tool can promise that, and ours does not. It helps a shop do the work and keeps the evidence. Every page says "guidance only".

**What is a mock?** The SMS provider in the demo, the one-time code, the sign-in gate (local demo accounts) and the Hindi and Kannada drafts (they need a fluent reviewer). All are labelled on screen.

**What does the scaled-up version add?** Postgres, Kafka, three API servers behind a load balancer and a cache standing in for a CDN, tested on 50,000 synthetic customers (`scaled/`, separate pull request). It shows the same consent gate and erasure working when the shop is bigger. It does not yet have the 3D page or the lineage map.

---

## If something goes wrong

| Problem | Fix |
|---|---|
| Page 2 shows nothing or errors (local) | Run `reset_demo.sh` and `run_governed.py` again, then refresh. On the hosted site, hard-refresh with Ctrl+F5. |
| Server died mid-demo | Switch to the hosted site, which needs no server: `https://shubhamvithalkar.github.io/BugBusters/`. |
| "Already erased" message | Expected: one erasure per fresh start. Local: run `reset_demo.sh`. Hosted: open a new tab. |
| Page 1 button opens the wrong place | Opened from disk it points to `127.0.0.1:8000` (start the server); on the hosted site it opens `app/`. |

## Language switch

Every page has EN / हिन्दी / ಕನ್ನಡ buttons. The choice is remembered and carries from page 1 to pages 2 and 3, and it changes the whole page, including the 3D labels, tables, notices and buttons. Hindi and Kannada are first drafts for fluent review. File names, IDs and product names stay in English on purpose.
