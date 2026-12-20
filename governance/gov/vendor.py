"""Mock third-party SMS provider (P1 runtime).

A stand-in for an outside service that received the person's phone when a marketing text was allowed.
It exists so the demo can show the "did every place confirm?" step: a deletion request to the provider can
fail (HTTP 503), the shop keeps the other places done, marks the provider "pending acknowledgement" and
retries. Nothing here talks to a network. Labelled as a mock everywhere it is shown.
"""
import json
import os
import threading
from pathlib import Path
from typing import Any, Dict

VENDOR_REL = Path("data") / "vendor" / "sms_provider.json"
PLACE_ID = "vendor:sms_provider"
PLACE_LAYER = "third_party"
_lock = threading.Lock()


class VendorUnavailable(Exception):
    """The provider answered 503 (simulated outage)."""
    status = 503


def _path(root: Path) -> Path:
    return Path(root) / VENDOR_REL


def _load(root: Path) -> Dict[str, Any]:
    p = _path(root)
    if not p.exists():
        return {"provider": "MockSMS (demo stand-in, not a real service)", "contacts": []}
    return json.loads(p.read_text(encoding="utf-8"))


def _save(root: Path, data: Dict[str, Any]) -> None:
    p = _path(root)
    p.parent.mkdir(parents=True, exist_ok=True)
    tmp = p.with_suffix(".json.tmp")
    tmp.write_text(json.dumps(data, indent=1), encoding="utf-8")
    os.replace(tmp, p)


def record_contact(root: Path, user_id: str, name: str, phone: str) -> bool:
    """Called when a marketing text is allowed: the provider now holds the contact."""
    with _lock:
        d = _load(root)
        if any(c.get("user_id") == user_id for c in d["contacts"]):
            return False
        d["contacts"].append({"user_id": user_id, "name": name, "phone": phone})
        _save(root, d)
        return True


def count_for(root: Path, user_id: str) -> int:
    with _lock:
        return sum(1 for c in _load(root)["contacts"] if c.get("user_id") == user_id)


class FaultState:
    """Demo switch: make the next N deletion calls fail with 503."""

    def __init__(self) -> None:
        self._lock = threading.Lock()
        self.fail_next = 0

    def set(self, n: int) -> None:
        with self._lock:
            self.fail_next = max(0, min(int(n), 5))

    def consume(self) -> bool:
        with self._lock:
            if self.fail_next > 0:
                self.fail_next -= 1
                return True
            return False


def delete_contact(root: Path, user_id: str, fault: FaultState) -> int:
    """The deletion webhook. Returns how many contacts the provider removed; raises VendorUnavailable on 503."""
    if fault.consume():
        raise VendorUnavailable("503 Service Unavailable (simulated provider outage)")
    with _lock:
        d = _load(root)
        before = len(d["contacts"])
        d["contacts"] = [c for c in d["contacts"] if c.get("user_id") != user_id]
        removed = before - len(d["contacts"])
        if removed:
            _save(root, d)
        return removed
