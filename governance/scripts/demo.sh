#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
PORT="${PORT:-8000}"
# python3 is a Microsoft Store stub on stock Windows; use whichever interpreter really runs.
if python3 -c "import sys" >/dev/null 2>&1; then PY=python3; else PY=python; fi
TMP="${TMPDIR:-${TEMP:-/tmp}}"
BASE="http://127.0.0.1:${PORT}"

echo "=== 1. Reset demo state and verify pristine app.py SHA-256 ==="
bash "$REPO_ROOT/governance/scripts/reset_demo.sh"

"$PY" "$REPO_ROOT/governance/run_governed.py" --host 127.0.0.1 --port "$PORT" >"$TMP/consentmesh_demo.log" 2>&1 &
SERVER_PID=$!
cleanup() {
  kill "$SERVER_PID" 2>/dev/null || true
}
trap cleanup EXIT

for _ in $(seq 1 30); do
  if curl -sf "$BASE/gov/api/health" >/dev/null; then
    break
  fi
  sleep 0.2
done

echo "=== 2. Before: marketing send to user_402 is blocked (403 not_recorded) ==="
CODE=$(curl -s -o "$TMP/cm_step2.json" -w "%{http_code}" -X POST "$BASE/api/marketing/send/user_402")
echo "HTTP $CODE: $(cat "$TMP"/cm_step2.json)"

echo "=== 3. Consent grant -> 200 -> withdraw -> 403 -> verify ledger ==="
curl -sf -X POST "$BASE/gov/api/consent/user_402" \
  -H "Content-Type: application/json" \
  -d '{"purpose":"marketing_sms","action":"grant","actor":"data_principal","verified_by":"demo_pin"}' | cat
echo ""
CODE_ALLOW=$(curl -s -o "$TMP"/cm_allow.json -w "%{http_code}" -X POST "$BASE/api/marketing/send/user_402")
echo "After grant HTTP $CODE_ALLOW: $(cat "$TMP"/cm_allow.json)"
curl -sf -X POST "$BASE/gov/api/consent/user_402" \
  -H "Content-Type: application/json" \
  -d '{"purpose":"marketing_sms","action":"withdraw","actor":"data_principal","verified_by":"demo_pin"}' | cat
echo ""
CODE_DENY=$(curl -s -o "$TMP"/cm_deny.json -w "%{http_code}" -X POST "$BASE/api/marketing/send/user_402")
echo "After withdraw HTTP $CODE_DENY: $(cat "$TMP"/cm_deny.json)"
echo "Ledger verify: $(curl -sf "$BASE/gov/api/ledger/verify")"

echo "=== 4. Breach detection: staff_9 bulk export ==="
curl -sf -X POST "$BASE/gov/api/clock" -H "Content-Type: application/json" -d '{"set":"2026-11-20T18:00:00","verified_by":"demo_pin"}' >/dev/null
curl -sf -H "X-Actor: staff_9" "$BASE/api/admin/export?table=users" >/dev/null
INC_ID=$("$PY" -c 'import json,urllib.request; d=json.loads(urllib.request.urlopen("'"$BASE"'/gov/api/incidents").read()); i=d["incidents"][0]; print(i["id"]); print("Incident:", i["id"], "people:", i["people_count"], "fields:", i["fields"], "rules:", [r["rule"] for r in i["rules_fired"]])' | head -n 1)
curl -sf "$BASE/gov/api/incidents/$INC_ID/alerts?lang=kn&user=user_402" | "$PY" -c 'import sys,json; print(json.load(sys.stdin)["text"])'
curl -sf "$BASE/gov/api/incidents/$INC_ID/regulator-draft.md" | head -n 15

echo "=== 5. Lineage + On-demand erasure + SQLite integrity + Certificate verification + Restore guard ==="
curl -sf "$BASE/gov/api/lineage/user_402" | "$PY" -c 'import sys,json; d=json.load(sys.stdin); print("Lineage summary:", d["summary"])'
ERASE_RES=$(curl -sf -X POST "$BASE/gov/api/erasure/user_402" -H "Content-Type: application/json" -d '{"trigger":"on_demand","dry_run":false,"verified_by":"demo_pin"}')
CERT_ID=$("$PY" -c 'import sys,json; print(json.loads(sys.argv[1])["cert_id"])' "$ERASE_RES")
echo "Erased user_402 -> cert_id=$CERT_ID"
"$PY" "$REPO_ROOT/governance/scripts/verify_cert.py" "$CERT_ID" --base-url "$BASE"
"$PY" -c '
import sqlite3, sys
c = sqlite3.connect(sys.argv[1])
print("orphans:", c.execute("SELECT count(*) FROM orders o LEFT JOIN users u ON u.id=o.user_id WHERE u.id IS NULL").fetchone()[0])
print("orders_count_sum:", c.execute("SELECT count(*), sum(amount) FROM orders").fetchone())
print("nov_2026_count_sum:", c.execute("SELECT count(*), sum(amount) FROM orders WHERE created_at LIKE \"2026-11%\" AND status!=\"cancelled\"").fetchone())
print("user_402:", c.execute("SELECT name, email, phone FROM users WHERE id=\"user_402\"").fetchone())
' "$REPO_ROOT/runtime/seed_app/shop.db"
echo "Grep 12402 in logs/app.log: $(grep -c '12402' "$REPO_ROOT/runtime/seed_app/logs/app.log" || true)"
"$PY" "$REPO_ROOT/governance/scripts/restore_backup.py" --backup-file "$REPO_ROOT/ps6_seed_app/seed_app/data/backups/users_backup_2026-10-31.json"
"$PY" -c 'import sqlite3,sys; print("After backup restore user_402:", sqlite3.connect(sys.argv[1]).execute("SELECT name,email,phone FROM users WHERE id=\"user_402\"").fetchone())' "$REPO_ROOT/runtime/seed_app/shop.db"

echo "=== 6. Simulated clock retention flow (user_402 on fresh runtime) ==="
kill "$SERVER_PID"
wait "$SERVER_PID" 2>/dev/null || true
bash "$REPO_ROOT/governance/scripts/reset_demo.sh"
"$PY" "$REPO_ROOT/governance/run_governed.py" --host 127.0.0.1 --port "$PORT" >"$TMP/consentmesh_demo.log" 2>&1 &
SERVER_PID=$!
for _ in $(seq 1 30); do
  if curl -sf "$BASE/gov/api/health" >/dev/null; then
    break
  fi
  sleep 0.2
done
curl -sf -X POST "$BASE/gov/api/clock" -H "Content-Type: application/json" -d '{"set":"2027-11-04T09:00:00","verified_by":"demo_pin"}' >/dev/null
echo "Notice run (2027-11-04):"
curl -sf -X POST "$BASE/gov/api/retention/run" -H "Content-Type: application/json" -d '{"user_id":"user_402","verified_by":"demo_pin"}'
echo ""
curl -sf -X POST "$BASE/gov/api/clock" -H "Content-Type: application/json" -d '{"advance_days":2,"verified_by":"demo_pin"}' >/dev/null
echo "Expiry run (2027-11-06):"
curl -sf -X POST "$BASE/gov/api/retention/run" -H "Content-Type: application/json" -d '{"user_id":"user_402","verified_by":"demo_pin"}'
echo ""
echo "Demo finished successfully."
