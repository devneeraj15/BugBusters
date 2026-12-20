#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$REPO_ROOT"

# Reuse system python3 if cryptography is already installed; otherwise create local .venv.
if python3 -c "import cryptography" >/dev/null 2>&1; then
  PY="python3"
else
  if [[ ! -d ".venv" ]]; then
    echo "Creating local virtual environment at .venv..."
    python3 -m venv .venv
  fi
  # shellcheck disable=SC1091
  source ".venv/bin/activate"
  python3 -m pip install --quiet cryptography
  PY="python3"
fi

echo "=== Resetting synthetic runtime stores (500 synthetic customers; Ananya = user_402) ==="
bash governance/scripts/reset_demo.sh

echo ""
echo "=== ConsentMesh Live Demo URLs ==="
echo "  Backend API & Page 2/3 : http://127.0.0.1:8000/gov/"
echo "  Page 1 (direct :8000)  : http://127.0.0.1:8000/story/"
echo "  Page 1 (separate :8080): python3 -m http.server 8080 --directory landing  ->  http://127.0.0.1:8080/"
echo "  GitHub Pages + live API: https://shubhamvithalkar.github.io/BugBusters/?api=http://127.0.0.1:8000"
echo "  Verify end-to-end      : python3 scripts/verify_demo.py"
echo "  Note: Synthetic data only | SMS: mocked | Guidance only, not legal advice."
echo ""

exec "$PY" governance/run_governed.py --port 8000
