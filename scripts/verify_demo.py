#!/usr/bin/env python3
"""Automated end-to-end verification for ConsentMesh live-demo MVP.

Usage:
  python3 scripts/verify_demo.py [--base http://127.0.0.1:8000]
"""
import argparse
import copy
import json
import sys
from pathlib import Path
from urllib.error import HTTPError
from urllib.request import Request, urlopen

REPO_ROOT = Path(__file__).resolve().parents[1]
FORBIDDEN_PII_SUBSTRINGS = (
    "ananya",
    "ananya.kulkarni402@example.com",
    "9999912402",
    "user_402",
)


def _req(base: str, method: str, path: str, payload=None):
    data = None
    headers = {}
    if payload is not None:
        data = json.dumps(payload).encode("utf-8")
        headers["Content-Type"] = "application/json"
    req = Request(base.rstrip("/") + path, data=data, method=method, headers=headers)
    try:
        with urlopen(req, timeout=20) as resp:
            return resp.status, json.loads(resp.read().decode("utf-8"))
    except HTTPError as err:
        return err.code, json.loads(err.read().decode("utf-8"))


def _assert(cond: bool, msg: str) -> None:
    if not cond:
        print(f"FAIL: {msg}", file=sys.stderr)
        raise SystemExit(1)


def main() -> int:
    parser = argparse.ArgumentParser(description="Verify ConsentMesh live-demo APIs end-to-end")
    parser.add_argument("--base", default="http://127.0.0.1:8000", help="Backend base URL")
    args = parser.parse_args()
    base = args.base.rstrip("/")

    # 1. Health & explicit mock flags
    code, health = _req(base, "GET", "/api/health")
    _assert(code == 200 and health.get("ok") is True, f"health check failed: {code} {health}")
    _assert(health.get("mocks", {}).get("sms_provider") == "mocked", "sms_provider must be mocked")
    print(f"[PASS] 1/7 GET /api/health -> mode={health.get('mode')}, sms_provider={health['mocks']['sms_provider']}, key={health.get('key_fingerprint')}")

    # 2. Reset & verify Ananya seeded across all stores
    code, reset_res = _req(base, "POST", "/api/demo/reset", {})
    _assert(code == 200 and reset_res.get("ok") is True, f"reset failed: {code} {reset_res}")
    code, loc_before = _req(base, "GET", "/api/demo/customer/Ananya/locations")
    _assert(code == 200, f"locations failed: {code} {loc_before}")
    bc = loc_before["counts"]
    _assert(bc["sqlite_rows"] > 0, f"expected sqlite_rows > 0, got {bc}")
    _assert(bc["cache_keys"] > 0, f"expected cache_keys > 0, got {bc}")
    _assert(bc["export_csv_rows"] > 0, f"expected export_csv_rows > 0, got {bc}")
    _assert(bc["log_lines"] > 0, f"expected log_lines > 0, got {bc}")
    print(
        f"[PASS] 2/7 Seeded Ananya ({loc_before['customer_id']}) in {reset_res['reset_ms']} ms -> "
        f"sqlite={bc['sqlite_rows']}, cache={bc['cache_keys']}, export={bc['export_csv_rows']}, log={bc['log_lines']}, backup={bc['backup_rows']}"
    )

    # 3. Consent persistence in SQLite
    code, cset = _req(base, "POST", "/api/consent/Ananya", {"purpose": "marketing_sms", "action": "grant"})
    _assert(code == 200 and cset.get("state") == "granted", f"consent grant failed: {code} {cset}")
    code, cget = _req(base, "GET", "/api/consent/Ananya")
    sms_state = next((p["state"] for p in cget.get("purposes", []) if p["purpose"] == "marketing_sms"), None)
    _assert(code == 200 and sms_state == "granted", f"consent did not persist: {cget}")
    print(f"[PASS] 3/7 POST/GET /api/consent/Ananya -> marketing_sms={sms_state} (ledger #{cset.get('seq')})")

    # 4. Real erasure cascade across all stores
    code, erased = _req(base, "POST", "/api/erase/Ananya", {})
    _assert(code == 200 and erased.get("ok") is True, f"erase failed: {code} {erased}")
    ac = erased["after"]
    _assert(ac["sqlite_rows"] == 0, f"sqlite_rows not 0 after erase: {ac}")
    _assert(ac["cache_keys"] == 0, f"cache_keys not 0 after erase: {ac}")
    _assert(ac["export_csv_rows"] == 0, f"export_csv_rows not 0 after erase: {ac}")
    _assert(ac["log_lines"] == 0, f"log_lines not 0 after erase: {ac}")
    _assert(ac["total_erasable_records"] == 0, f"erasable records remain: {ac}")
    _assert(erased.get("elapsed_ms", 0) > 0, f"invalid elapsed_ms: {erased}")
    _assert(erased.get("sms_provider", {}).get("status") == "mocked", "sms_provider must be mocked on erase")
    print(
        f"[PASS] 4/7 POST /api/erase/Ananya -> elapsed_ms={erased['elapsed_ms']}, "
        f"after(sqlite={ac['sqlite_rows']}, cache={ac['cache_keys']}, export={ac['export_csv_rows']}, log={ac['log_lines']}), "
        f"access_log_retained={ac['access_log_retained']}, sms={erased['sms_provider']['status']}"
    )

    # 5. Zero raw PII check on Ed25519 receipt
    receipt = erased["receipt"]
    blob = json.dumps(receipt, sort_keys=True).lower()
    for needle in FORBIDDEN_PII_SUBSTRINGS:
        _assert(needle not in blob, f"PII leak detected in receipt: {needle!r}")
    print(f"[PASS] 5/7 Zero-PII receipt check -> {receipt['receipt_id']} (cert={receipt['cert_id']}) contains 0 raw PII strings")

    # 6. Genuine receipt verifies VALID; 1-field tamper verifies INVALID
    code, v_ok = _req(base, "POST", "/api/receipts/verify", {"receipt": receipt})
    _assert(code == 200 and v_ok.get("valid") is True, f"genuine receipt failed verify: {v_ok}")
    _assert(v_ok.get("signature_ok") and v_ok.get("zero_pii_ok") and v_ok.get("chain_ok"), f"verify flags failed: {v_ok}")

    tampered = copy.deepcopy(receipt)
    tampered["elapsed_ms"] = float(tampered["elapsed_ms"]) + 999.9
    code, v_bad = _req(base, "POST", "/api/receipts/verify", {"receipt": tampered})
    _assert(code == 200 and v_bad.get("valid") is False and v_bad.get("signature_ok") is False, f"tampered receipt should fail: {v_bad}")
    print(
        f"[PASS] 6/7 Ed25519 verify -> genuine=VALID (sig={v_ok['signature_ok']}, zero_pii={v_ok['zero_pii_ok']}, chain={v_ok['chain_ok']}); "
        f"tampered=INVALID (sig={v_bad['signature_ok']})"
    )

    # 7. Leak simulation creates 500-row staging file & 72h deadline
    code, leak = _req(base, "POST", "/api/demo/simulate-leak", {})
    _assert(code == 200 and leak.get("ok") is True, f"simulate-leak failed: {code} {leak}")
    _assert(leak.get("affected_count") == 500, f"expected 500 affected rows, got {leak.get('affected_count')}")
    _assert(leak.get("seconds_remaining", 0) > 250000, f"invalid 72h deadline: {leak.get('seconds_remaining')}")
    _assert(set(leak.get("alerts", {}).keys()) == {"en", "hi", "kn"}, f"missing alert languages: {leak.get('alerts', {}).keys()}")
    _assert(leak.get("sms_provider", {}).get("status") == "mocked", "leak sms_provider must be mocked")
    staging = REPO_ROOT / leak["staging_file"]
    _assert(staging.is_file(), f"staging CSV missing at {staging}")
    line_count = sum(1 for _ in staging.open("r", encoding="utf-8"))
    _assert(line_count == 501, f"expected 501 lines (header + 500 rows), got {line_count}")
    print(
        f"[PASS] 7/7 POST /api/demo/simulate-leak -> {leak['incident_id']}, file={leak['staging_file']} ({line_count - 1} rows), "
        f"deadline={leak['deadline_utc']}, langs=en/hi/kn, sms={leak['sms_provider']['status']}"
    )

    # Reset cleanly so repo/demo starts fresh for judges
    _req(base, "POST", "/api/demo/reset", {})
    print("\nALL 7 LIVE-DEMO MVP CHECKS PASSED (demo reset cleanly for next round).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
