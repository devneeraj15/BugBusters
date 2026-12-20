#!/usr/bin/env bash
# One command for the demo: fresh data, then the governed shop on http://127.0.0.1:8000/gov/
set -euo pipefail
REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
PORT="${PORT:-8000}"
if python3 -c "import sys" >/dev/null 2>&1; then PY=python3; else PY=python; fi
bash "$REPO_ROOT/governance/scripts/reset_demo.sh"
echo
echo "Dashboard : http://127.0.0.1:${PORT}/gov/"
echo "Sample data (backup if the server dies): http://127.0.0.1:${PORT}/gov/?fixtures=1"
echo "Breach trigger (second terminal): bash governance/scripts/breach_demo.sh"
echo "Stop with Ctrl+C."
echo
exec "$PY" "$REPO_ROOT/governance/run_governed.py" --host 127.0.0.1 --port "$PORT"
