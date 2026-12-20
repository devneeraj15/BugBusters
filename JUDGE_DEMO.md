# ConsentMesh — Judge Demo Cheat Sheet (1 Page)

> Guidance only. This tool helps with privacy tasks; it does not make any organisation legally compliant and is not legal advice. All data is **synthetic data**. **SMS: mocked**.

## 1. Launch & Reset
```bash
# Terminal 1 — backend + /gov/ (Page 2/3) + /story/ (Page 1)
bash run_demo.sh

# Optional Terminal 2 — serve Page 1 separately on :8080
python3 -m http.server 8080 --directory landing   # http://127.0.0.1:8080/

# End-to-end automated check (prints PASS for all 7 checks & resets cleanly)
python3 scripts/verify_demo.py

# Fast judge-round reset (restores 500 synthetic customers in <1s)
curl -s -X POST http://127.0.0.1:8000/api/demo/reset | python3 -m json.tool
```
*GitHub Pages live-bridge:* `https://shubhamvithalkar.github.io/BugBusters/?api=http://127.0.0.1:8000` (shows **LIVE BACKEND** when local `:8000` is running, or **STATIC DEMO MODE** otherwise).

## 2. Split-Screen Live Watch Command (Run Beside the Browser)
```bash
watch -n 0.5 'python3 -c "
import json, sqlite3
c = sqlite3.connect(\"runtime/seed_app/shop.db\")
u = c.execute(\"SELECT name, phone FROM users WHERE id=\\\"user_402\\\"\").fetchone()
m = c.execute(\"SELECT COUNT(*) FROM marketing_list WHERE phone=\\\"9999912402\\\"\").fetchone()[0]
o = c.execute(\"SELECT COUNT(*) FROM orders WHERE user_id=\\\"user_402\\\" AND ship_phone IS NOT NULL\").fetchone()[0]
t = c.execute(\"SELECT COUNT(*) FROM orders\").fetchone()[0]
c.close()
cache = 1 if \"user_402\" in json.load(open(\"runtime/seed_app/data/cache/session_cache.json\")) else 0
exp = sum(1 for r in json.load(open(\"runtime/seed_app/data/exports/orders_export_2026-11.json\")) if r.get(\"ship_phone\") == \"9999912402\")
log = sum(1 for l in open(\"runtime/seed_app/logs/app.log\") if \"9999912402\" in l)
print(f\"SQLite users.name/phone : {u}\")
print(f\"SQLite orders w/ PII    : {o} (total orders preserved: {t})\")
print(f\"SQLite marketing_list   : {m}\")
print(f\"JSON cache (user_402)   : {cache}\")
print(f\"Export JSON w/ phone    : {exp}\")
print(f\"app.log lines w/ phone  : {log}\")
"'
```

## 3. 90-Second Demo Script
1. **0–20s (Page 1, OFF → ON):** Open `http://127.0.0.1:8000/story/` (green **LIVE BACKEND** badge). Flip **With ConsentMesh** ON.
2. **20–40s (Real SQLite Consent):** Toggle **Marketing texts** Allow/Stop → point at real ledger `#seq` + SHA-256 fingerprint chip.
3. **40–65s (Real Cascade Erase):** Click **Erase Ananya (Live)** → watch the split-screen terminal drop `orders`, `marketing_list`, `cache`, `export`, and `app.log` to `0` while total orders stay `1,037`.
4. **65–80s (Ed25519 Receipt & Tamper Proof):** Open **Live Proof / Judge Verification** → click **Verify Genuine Receipt** (green **VALID**), then **Simulate Tamper (flip 1 field)** (red **INVALID / TAMPERED**).
5. **80–90s (500-Row Leak + Reset):** Click **Simulate 500-Row Leak (Live)** → show 72-hour ticking clock, EN/HI/KN drafts, and **SMS: Mocked**. Finish with **Reset Demo Data**.

## 4. Live vs. Mocked
| Capability | Status | Backing |
|---|---|---|
| 500 customers (`Ananya` = `user_402`), consents, orders, ledger | **Live** | SQLite (`shop.db`, `governance.db`) |
| KV cache, export file, logs, backup, analytics scans & erasure | **Live** | Real files under `runtime/seed_app/` (atomic temp+replace) |
| Ed25519 signed receipt, zero-PII check, tamper detection, chain | **Live** | `cryptography` Ed25519 (`governance/keys/`) + SHA-256 |
| 500-row leak staging CSV + breach scoring + 72h clock | **Live** | `runtime/seed_app/data/exports/leaked_export_incident.csv` |
| Outbound SMS delivery / auth OTP | **Mocked** | Local demo stub (`SMS: mocked`, no external calls) |
| Legal / DPDP status wording | **Guidance** | Not legal advice; synthetic data only |

## 5. Crisp Judge Q&A (2 Lines Each)
- **Zero-code sidecar pattern:** In production, ConsentMesh sits behind a reverse proxy/API gateway using DB triggers or CDC plus a pluggable store-adapter registry. This prototype wraps the unmodified `app.py` (SHA-256 verified) directly across 10 local stores.
- **Backups & slow downstream APIs:** Mapped backups are scrubbed in place with an HMAC tombstone Restore Guard that stops old snapshots from resurrecting erased people; slow 3rd-party webhooks enter a non-blocking retry queue (`503` → `pending`).
- **Proof outside registered stores:** Every certificate lists `not_covered` explicitly (unregistered exports, screenshots, third-party copies outside adapters). ConsentMesh never claims coverage of stores outside its declared manifest.
- **Legal / DPDP caveat:** Output carries a guidance-only disclaimer everywhere — this assists operational privacy tasks on synthetic data and is **not legal advice**.
