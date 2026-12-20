# DPDP Rules 2025: what the build does, rule by rule

**Guidance only.** This is not a compliance certificate and not legal advice. Source: Gazette of India G.S.R. 846(E), 13 November 2025 (PDF supplied by the project owner, read on 2026-12-20). A third-party copy was used first; every figure below was then re-checked against the Gazette text.

## The dates (Rule 1)

| Rules | In force | Status on 2026-12-20 |
|---|---|---|
| 1, 2, 17 to 21 | on publication, 13 Nov 2025 | in force |
| 4 (Consent Managers) | one year after, 13 Nov 2026 | in force |
| **3, 5 to 16, 22, 23** | **eighteen months after, 13 May 2027** | **144 days away** |

Counting "eighteen months after" 13 Nov 2025 as 13 May 2027 is a reading; confirm with counsel. The live countdown, with a date picker to see readiness on any day, is the **DPDP readiness** tab (`GET /gov/api/dpdp-readiness`).

## Rule by rule

| Rule | What it asks (Gazette wording, short) | Build | Status |
|---|---|---|---|
| 3 | Notice that stands alone: itemised data, purposes, how to withdraw with comparable ease, how to use rights, how to complain to the Board | Draft notice on the Consent page and `/gov/api/notice`; English only | Partly built |
| 6 | Safeguards: encryption or masking (a), access control (b), logs and monitoring (c), keep logs and data one year to investigate access (e) | Tamper-evident log, breach rules, code for erasure. No encryption (seed stores plain text), PIN is not access control | Partly built |
| 7(1) | Tell each affected person, without delay: nature, extent, timing; likely consequences; what was done; safety steps; contact | Alert drafts cover all five, in English, Hindi, Kannada | Built (drafts) |
| 7(2) | Tell the Board without delay (nature, extent, timing, location, impact), then within 72 hours six items | Board draft has step 1, step 2 with all six items, 72-hour countdown | Built (drafts) |
| 8(1) and Third Schedule | Erase after 3 years of inactivity, **only** for e-commerce or social media with 2 crore+ registered users, or gaming with 50 lakh+ | Not required for a small shop; 12-month period is its own choice | Does not apply (watch thresholds) |
| 8(2) | Tell the person at least 48 hours before erasing; signing in or contacting the shop stops it | 48-hour notice; server refuses a smaller value | Built |
| **8(3)** | **Keep personal data, traffic data and logs of each processing at least one year, for State access purposes, then erase unless another law needs longer. Example: order details and personal data stay a year even if the person deletes the account** | **Locked store:** from 13 May 2027 (or with the demo switch) an erasure request removes the data from every working system and seals database rows and application-log lines (AES-256-GCM, key kept apart); each item is deleted automatically one year after its transaction | **Partly built** |
| 9 | Publish a contact for questions; mention it in every reply to a rights request | Contact in every notice, alert and summary; demo address | Partly built |
| 10 | Verifiable parent consent for under-18s, checked against reliable ID and age details or a virtual token | Marketing blocked without a "verified" guardian (demo PIN); analytics always blocked for under-18s | Partly built |
| 11, 12, 13 | Disability guardians; exemptions for clinics and schools; Significant Data Fiduciaries | Not shop duties unless notified | Does not apply |
| 14 | Publish how to make a request; grievance period not over 90 days; nominate someone | Erasure and one-click withdrawal; 30-day period in the notice (server refuses over 90) | Partly built |
| 15, 23 | Transfers abroad; answering a Government request | Outside parties on the data map; records kept. Country of storage not recorded; no export tool | Partly built |

## The keep period

- **Order records (tax):** each order is kept until the later of (a) 72 months after the due date of the annual return for its financial year (CGST Act s.36; e.g. an order in FY 2020-21 is kept to 31 Dec 2027), and (b) 8 years from the order date. Section 36 was read from secondary sources, not the Act; the 8-year floor is a business choice. Income-tax and company-law periods were not checked.
- **Personal details and logs (Rule 8(3)):** from 13 May 2027, at least one year from each transaction, then erased. The Data page shows that date per order. The behaviour is the known gap above.

## The locked store (Rule 8(3)), as built

- **When it applies:** `policy.json` `rule_8_3.mode` is `auto` (on from `effective_from`, 13 May 2027), `on` or `off`. The Data page has a demo switch to apply it now.
- **What happens on an erasure request:** the data is removed from every working system at once (database rows blanked, log lines redacted, exports, caches and backups cleaned). Before that, the original values of database rows and application-log lines that are **less than a year old** are captured in memory and sealed. Items already a year old are past the minimum and are simply erased.
- **How it is sealed:** one hold per request, encrypted with AES-256-GCM under its own key stored apart from the file (`keys/hold/`, file in `hold/`). Each item carries its own delete date: its transaction date plus 365 days (the account record uses the request date).
- **Nothing can read it:** no API returns sealed values; the status page shows counts, dates and an integrity check (decrypt in memory, compare a keyed hash). Answering an authorised State request is a manual legal step.
- **Deleted automatically:** every scheduler run, and the "Run the deletion check" button, deletes items whose date has passed. When the last item goes, the key is overwritten and removed, so a stray copy of the file is unreadable. Each purge is written to the log (`hold.purged`, counts only).
- **All or nothing:** if anything fails after sealing, the hold, key and file are removed and the erasure is rolled back like any other failure.
- **What the person sees:** the certificate carries a "locked for a year" section (counts and dates only), and the plain-words message says what was removed, what is locked and until when, in English, Hindi and Kannada.

Still for counsel and for the shop: whether this reading of Rule 8(3) fits each shop; the key sits in a file next to the store (use a key vault); only database rows and application-log lines are held; exports, caches and backups are copies and are erased.

## Not built, on purpose

Tokenization and per-user key destruction (seed data is plain text); real parent verification; access, correction and nomination rights; Hindi and Kannada versions of the notice.
