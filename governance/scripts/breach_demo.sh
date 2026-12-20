#!/usr/bin/env bash
# Simulates a staff account bulk-exporting the customer table, then prints what the tool produced.
set -euo pipefail
PORT="${PORT:-8000}"
BASE="http://127.0.0.1:${PORT}"
if python3 -c "import sys" >/dev/null 2>&1; then PY=python3; else PY=python; fi
export PYTHONIOENCODING=utf-8
echo "staff_9 exports the whole customers table..."
curl -sf -H "X-Actor: staff_9" "$BASE/api/admin/export?table=users" -o /dev/null
INC=$("$PY" -c 'import json,urllib.request; d=json.loads(urllib.request.urlopen("'"$BASE"'/gov/api/incidents").read()); print(d["incidents"][0]["id"])')
echo "Incident opened: $INC  (open the Incidents tab)"
echo; echo "--- Alert draft for one affected person, in Kannada ---"
curl -sf "$BASE/gov/api/incidents/$INC/alerts?lang=kn&user=user_402" | "$PY" -c 'import sys,json; print(json.load(sys.stdin)["text"])'
echo; echo "--- Board report draft (72-hour clock) ---"
curl -sf "$BASE/gov/api/incidents/$INC/regulator-draft.md" | head -n 22
