# Design notes

> Guidance only. This tool helps with privacy tasks; it does not make any organisation
> legally compliant and is not legal advice.

How ConsentMesh is built, why each choice was made, and what we gave up. For what every file does, see
[MODULES.md](MODULES.md). For what broke in testing, see [RCA.md](RCA.md). For what it cannot do, see
[LIMITATIONS.md](LIMITATIONS.md).

## 1. The constraint that shaped everything

The seed shop app has no consent checks, no erasure and no breach detection, and we must plug into it,
not rewrite it. `app.py` is hash-checked at every start. So ConsentMesh runs **inside the same process**:
it imports the unmodified `app.py`, wraps two functions (`q` for database reads, `log` for log writes),
and subclasses the request handler. Judges still call port 8000 and the same URLs, so there is no side
door and the seed's answers are byte-identical.

## 2. Architecture

```mermaid
flowchart LR
  subgraph Client
    J[Judge, browser or curl]
  end
  subgraph Process["One Python process on :8000"]
    H["GovernedH<br/>(subclass of seed handler)"]
    R["api.py<br/>/gov/* router + dashboard"]
    G["Marketing guard<br/>policy.decide"]
    Q["Read hook (wrapped q)<br/>breach_rules.evaluate"]
    L["Log hook (wrapped log)<br/>redact erased people"]
    S["Seed handlers<br/>app.py, unchanged"]
    O["orchestrator<br/>erase with rollback"]
    SC["scheduler<br/>simulated clock, retention"]
  end
  subgraph Pure["Pure engine (no side effects)"]
    ID[identity] --- LI[lineage] --- ER[erasure]
    BR[breach_rules] --- NO[notices] --- CE[certificate]
    PO[policy] --- LE[ledger]
  end
  subgraph Data
    SD[("shop.db, logs,<br/>data/*.json<br/>runtime copy")]
    GD[("governance.db<br/>consent, ledger, requests,<br/>certificates, incidents,<br/>outbox, clock")]
    K[("keys/<br/>HMAC secret<br/>Ed25519 key")]
  end
  J --> H
  H -->|/gov/*| R
  H -->|marketing send| G --> S
  H -->|other routes| S
  S --> Q --> GD
  S --> L
  S --> SD
  R --> O --> SD
  R --> SC --> O
  O --> GD
  R --> GD
  G --> PO
  Q --> BR
  O --> LI & ER & CE
  R --> NO
  GD --- K
```

**Rule of the split.** Everything in the "pure" box takes data and paths as arguments and returns data. It
never commits, never replaces live files and never reads the clock. Everything with a side effect lives in
the runtime files. Two agents could build in parallel, and the risky logic (matching people, rewriting
files, signing) is testable on a temp copy without a server.

## 3. Erasure as a state machine

```mermaid
sequenceDiagram
  participant API as POST /gov/api/erasure/uid
  participant OR as orchestrator
  participant DB as shop.db
  participant FS as logs and json files
  participant GV as governance.db
  API->>API: PIN ok, user exists, not already erased
  API->>OR: erase(uid)
  OR->>GV: request row + ledger erasure.requested
  OR->>OR: scan (read-only), plan
  OR->>DB: snapshot copy
  OR->>FS: snapshot copies
  OR->>DB: BEGIN, then apply actions (uncommitted)
  OR->>FS: write changed copies as .tmp
  OR->>DB: COMMIT
  OR->>FS: atomic os.replace per file
  OR->>OR: re-scan must be empty, orphans 0, totals unchanged
  OR->>GV: one transaction: erasure.completed, sign certificate,<br/>tombstone, delete outbox rows, certificate.issued
  Note over OR,GV: any error before here means restore every snapshot (each step tried separately),<br/>and log erasure.failed, return JSON 500, keep snapshots only if a restore failed
```

Two details that matter:

- **The certificate is signed after the ledger event it names**, in the same transaction, so a certificate always points at a ledger head that exists. A certificate that verifies but points at nothing is useless to an auditor.
- **A tombstone of HMACs** (not the identifiers) is stored, so restoring an old backup cannot bring an erased person back: `restore_backup.py` re-applies the tombstones.

## 4. Design choices and what each costs

| Choice | Why | Trade-off we accept |
|---|---|---|
| Plug in, in-process, not a proxy or a rewrite | Seed must stay unchanged; same URLs for judges | Tied to Python and to how the seed handler is written. A second language would need a real proxy |
| Pure engine, side effects in the runtime | Parallel work; testable on a temp copy | A little more wiring in the orchestrator |
| Rules, not machine learning, for breach detection | 500 users, no labels, 9 hours; a rule can be explained to an auditor | Misses slow scraping that stays under every threshold. One off-hours read by an unknown actor scores exactly 50 and opens an incident |
| Anonymise in place, not delete | The seed does not enforce foreign keys; deleting `user_402` would orphan 5 orders and 2 tickets | The user row stays as an ID-only tombstone |
| Keep order amounts, item and status | Sales totals must not change (1037 orders, Rs 848,713) | The reason is a business-records assumption; a tax rule was not checked |
| Separate `governance.db` | Proof survives a data reset | A second store to back up |
| Hash-chained ledger, HMAC subject | Tamper evidence with standard library code; the log proves who did what to whose record without holding the identity | Someone with host access can rewrite the whole chain. The head hash on each certificate narrows it |
| Ledger verify also checks the indexed columns | The hash covers the payload only; the API serves the columns | Slightly slower verify (parses every row) |
| Name-only matches are never erased | Shared names exist; wrong erasure is worse than a human review | Initials and misspellings need a person |
| Matching phones by full 10 digits | Seed phones share the `99999` prefix | A number typed with a typo is missed |
| Ed25519 certificate, counts and hashes only, refuses to build if it would contain the person's identifiers | Verifiable offline; safe to hand to a third party | The verifier needs the public key from a trusted copy (`--fingerprint` pins it) |
| Notice then 48 h then erasure, enforced in the scheduler | "Advance notice" must be true even when the clock jumps | A late notice moves the erase date out |
| Scope guard on bulk retention | The seed has users inactive since 2025; "run for everyone" erases hundreds | One extra field (`all: true`) in the demo |
| One incident per actor, table and window; none for empty reads | One scraper produced 10 incidents and 500 alert rows per repeat | A second, different table read by the same actor is a new incident |
| Demo PIN, separate guardian PIN, actor fixed to `data_principal` | Real sign-in was out of scope; the page user must not be able to vouch for their own guardian | Any caller can send the constants. Labelled on the dashboard and in `LIMITATIONS.md` |
| Simulated clock | A year of retention in seconds | Not a real scheduler; a person calls `retention/run` |

## 5. Failure behaviour

| What fails | What happens |
|---|---|
| Scan or file write fails mid-erasure | Database rolled back, files restored from snapshots, `erasure.failed` logged, no certificate, JSON 500 |
| A restore itself fails | Still logged, with `ROLLBACK INCOMPLETE` and what failed; temp copies removed; snapshot folder kept for a manual restore |
| Governance database locked | The request fails before any data change |
| Same person erased twice | 409 with the existing certificate; nothing changes |
| Bad query value or oversize body | 400 with a message, never a dropped connection |
| `app.py` differs from the pinned hash | The server refuses to start |

## 6. What we left out on purpose

| Not built | Reason |
|---|---|
| Crypto-shredding with per-user keys (our Phase 1 plan) | The seed data is already plaintext, so destroying a key would not make it unreadable. It helps new data and backups, not this app |
| FastAPI, React, Postgres, Redis (our Phase 1 stack) | The Phase 2 target is the given seed app (standard-library Python and SQLite). Adding a stack would mean rewriting it |
| Real authentication, OTP, guardian verification | Out of scope in 9 hours; stand-ins are labelled |
| Third-party deletion calls (SMS provider) | Listed as "not covered" on every certificate |
| Machine-learning anomaly detection | No labelled incidents to learn from |
| A background scheduler thread | A person runs retention; easier to demonstrate and to reason about |

## 7. How this scales (and why we did not build it now)

Questions about queues and load balancers are fair, so here is the honest position: both are the right
answer for a bigger system, and both would make this one worse.

| Piece | Why not now | What it would look like |
|---|---|---|
| **Kafka or another queue** | The app is one process on SQLite. A broker is one more thing to run (Docker is not even installed on the build machine), and erasure is all-or-nothing: we only issue the certificate after a re-scan and a rollback-safe check. Making that asynchronous makes the guarantee harder to keep | Each place (database, logs, cache, vendor API) becomes a connector worker reading from a queue. The orchestrator becomes a coordinator that waits for every worker, retries, and only then signs. A failed vendor call is stored as `pending_vendor_ack` on the certificate |
| **Load balancer, several instances** | State lives in one SQLite file and one in-process lock. Two instances would race on the ledger chain (each row hashes the previous one) and on the erasure lock | Move `governance.db` and the seed data to Postgres. The ledger append becomes one serialised statement, and erasure takes a database advisory lock per person. Then any number of stateless instances can sit behind a balancer |
| **What we did instead** | A small in-process scan with a live "re-scan every 5 seconds" view | Enough to show the idea and keep erasure atomic |

Order of work if it grew: Postgres first (it unlocks both), then the connector interface, then a queue,
then more instances. Doing it in the other order would build load balancing on top of a store that cannot
share state.

## 8. If this were to grow

1. Replace the demo PIN with real sign-in; derive the actor from the session, not a header.
2. Anchor the ledger head outside the host (a timestamp service or a second system).
3. Move the connectors behind a small interface so a new sink (a cache, a vendor API) is one class, driven by `data_map.json`.
4. Run erasure as a background job with progress, instead of inside the request.
5. Add per-user encryption for newly written data so erasure can also destroy a key.
