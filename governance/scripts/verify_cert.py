#!/usr/bin/env python3
"""Fetch an erasure certificate + public key from the server and verify its Ed25519 signature. Owner: P1."""
import argparse
import base64
import json
import sys
from pathlib import Path
from urllib.request import urlopen

GOV_DIR = Path(__file__).resolve().parents[1]
if str(GOV_DIR) not in sys.path:
    sys.path.insert(0, str(GOV_DIR))

from gov import certificate  # noqa: E402


def verify_remote(cert_id: str, base_url: str = "http://127.0.0.1:8000", pinned_fingerprint: str = None) -> bool:
    base = base_url.rstrip("/")
    with urlopen(f"{base}/gov/api/certificates/{cert_id}", timeout=10) as r:
        cert = json.loads(r.read().decode("utf-8"))
    with urlopen(f"{base}/gov/api/pubkey", timeout=10) as r:
        pub = json.loads(r.read().decode("utf-8"))

    pub_bytes = base64.b64decode(pub["public_key_b64"])
    ok = certificate.verify(cert["body"], cert["signature_b64"], pub_bytes)
    if pinned_fingerprint and certificate.fingerprint(pub_bytes) != pinned_fingerprint:
        print("Public key fingerprint does not match the pinned one; the server may not be the original.", file=sys.stderr)
        ok = False
    print(json.dumps({
        "cert_id": cert_id,
        "valid": ok,
        "fingerprint": certificate.fingerprint(pub_bytes),
        "ledger_head_hash": cert["body"]["ledger_head_hash"],
    }, indent=2))
    return ok


def main() -> None:
    parser = argparse.ArgumentParser(description="Verify an erasure certificate signature")
    parser.add_argument("cert_id")
    parser.add_argument("--base-url", default="http://127.0.0.1:8000")
    parser.add_argument("--fingerprint", help="pin the signing key's fingerprint (from a trusted copy of the certificate)")
    args = parser.parse_args()
    ok = verify_remote(args.cert_id, args.base_url, args.fingerprint)
    raise SystemExit(0 if ok else 1)


if __name__ == "__main__":
    main()
