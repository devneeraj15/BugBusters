#!/usr/bin/env bash
set -euo pipefail

WORKER="${WORKER:-}"
if [[ "$WORKER" != "p1" && "$WORKER" != "p2" && "$WORKER" != "p3" ]]; then
  echo "ERROR: Set WORKER=p1, WORKER=p2, or WORKER=p3 before committing (e.g. WORKER=p3 git commit ...)" >&2
  exit 1
fi

if [[ "${1:-}" == "--files" ]]; then
  shift
  FILES=("$@")
else
  mapfile -t FILES < <(git diff --cached --name-only --diff-filter=ACMRD)
fi

if [[ ${#FILES[@]} -eq 0 ]]; then
  exit 0
fi

is_shared() {
  case "$1" in
    README.md|docs/PLAN.md|docs/WORK_SPLIT.md|AGENTS.md|docs/ANTIGRAVITY_BRIEF.md|docs/CONTRACT_CHANGES.md|docs/*.pptx|presentation/*)
      return 0 ;;
    *)
      return 1 ;;
  esac
}

is_p1() {
  case "$1" in
    .gitignore|governance/run_governed.py|\
    governance/gov/contracts.py|governance/gov/store.py|governance/gov/hooks.py|\
    governance/gov/api.py|governance/gov/orchestrator.py|governance/gov/scheduler.py|\
    governance/tests/e2e/*|governance/scripts/*)
      return 0 ;;
    *)
      return 1 ;;
  esac
}

is_p2() {
  case "$1" in
    CLAUDE.md|.claude/*|\
    governance/gov/__init__.py|governance/gov/identity.py|governance/gov/ledger.py|\
    governance/gov/policy.py|governance/gov/lineage.py|governance/gov/erasure.py|\
    governance/gov/breach_rules.py|governance/gov/notices.py|governance/gov/certificate.py|\
    governance/config/*|governance/templates/*|governance/dashboard/*|governance/fixtures/*|\
    governance/tests/unit/*|docs/LIMITATIONS.md|docs/DESIGN.md|docs/CONTRACT_CHANGES.md|docs/RCA.md|docs/MODULES.md|docs/VERIFICATION.md|docs/JUDGE_QA.md)
      return 0 ;;
    *)
      return 1 ;;
  esac
}

BAD=0
for f in "${FILES[@]}"; do
  if [[ "$f" == ps6_seed_app/* ]]; then
    echo "OWNERSHIP ERROR: Never edit $f (seed app is strictly read-only)." >&2
    BAD=1
    continue
  fi
  if [[ "$WORKER" == "p3" ]]; then
    # P3 (Phase 3/4 integration & polish) may edit any governance, test, script, or docs file, except ps6_seed_app/*.
    continue
  fi
  if is_shared "$f"; then
    continue
  fi
  if [[ "$WORKER" == "p1" ]]; then
    if ! is_p1 "$f"; then
      echo "OWNERSHIP ERROR (WORKER=p1): $f is not owned by P1." >&2
      BAD=1
    fi
  else
    if ! is_p2 "$f"; then
      echo "OWNERSHIP ERROR (WORKER=p2): $f is not owned by P2." >&2
      BAD=1
    fi
  fi
done

exit "$BAD"
