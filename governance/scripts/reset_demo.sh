#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
EXPECTED_SHA="4d2e138f3db7a4ce809eb064cdaac0192f4f7a3db9578056157f48f5e7430a18"
SEED_APP="$REPO_ROOT/ps6_seed_app/seed_app"
RUNTIME_APP="$REPO_ROOT/runtime/seed_app"

ACTUAL_SHA="$(sha256sum "$SEED_APP/app.py" | awk '{print $1}')"
if [[ "$ACTUAL_SHA" != "$EXPECTED_SHA" ]]; then
  echo "ERROR: pristine app.py hash mismatch ($ACTUAL_SHA != $EXPECTED_SHA)" >&2
  exit 1
fi

rm -rf "$REPO_ROOT/runtime"
mkdir -p "$REPO_ROOT/runtime"
cp -a "$SEED_APP" "$RUNTIME_APP"

rm -f "$REPO_ROOT/governance.db" "$REPO_ROOT/governance.db-journal" \
      "$REPO_ROOT/governance/governance.db" "$REPO_ROOT/governance/governance.db-journal"

# Rule 8(3) locked store: sealed files and their keys belong to the database that was just removed
rm -rf "$REPO_ROOT/hold" "$REPO_ROOT/governance/hold" "$REPO_ROOT/governance/keys/hold" "$REPO_ROOT/keys/hold"

echo "Reset complete: runtime/seed_app restored from ps6_seed_app/seed_app (app.py sha256=$ACTUAL_SHA)"
