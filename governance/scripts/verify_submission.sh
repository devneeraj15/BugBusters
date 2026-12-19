#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
if python3 -c "import sys" >/dev/null 2>&1; then PY=python3; else PY=python; fi
TMP="${TMPDIR:-${TEMP:-/tmp}}"
DEMO_PORT="${PORT:-8769}"

cd "$REPO_ROOT"

echo "=== [1/6] Verify seed app.py SHA-256 ==="
EXPECTED_SHA="4d2e138f3db7a4ce809eb064cdaac0192f4f7a3db9578056157f48f5e7430a18"
ACTUAL_SHA="$(sha256sum "$REPO_ROOT/ps6_seed_app/seed_app/app.py" | awk '{print $1}')"
if [[ "$ACTUAL_SHA" != "$EXPECTED_SHA" ]]; then
  echo "FAIL: app.py hash mismatch ($ACTUAL_SHA != $EXPECTED_SHA)" >&2
  exit 1
fi
echo "OK: $ACTUAL_SHA"

echo "=== [2/6] Reset demo state ==="
bash "$REPO_ROOT/governance/scripts/reset_demo.sh"

echo "=== [3/6] Run P2 unit tests ==="
"$PY" -m unittest discover governance/tests/unit -v

echo "=== [4/6] Run P1 component & E2E tests ==="
"$PY" -m unittest discover governance/tests/e2e -v

echo "=== [5/6] Run demo.sh twice (H7.75 checkpoint) ==="
PORT="$DEMO_PORT" bash "$REPO_ROOT/governance/scripts/demo.sh" >/dev/null
PORT="$DEMO_PORT" bash "$REPO_ROOT/governance/scripts/demo.sh" >/dev/null
echo "OK: demo.sh passed twice on port $DEMO_PORT"

echo "=== [6/6] Verify git bundle ==="
BUNDLE="$TMP/consentmesh_verify.bundle"
rm -f "$BUNDLE"
git bundle create "$BUNDLE" HEAD
git bundle verify "$BUNDLE"
rm -f "$BUNDLE"

bash "$REPO_ROOT/governance/scripts/reset_demo.sh"
echo "SUBMISSION CHECK PASSED."
