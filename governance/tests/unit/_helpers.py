"""Test helpers: every test runs on a temporary copy of the seed app, never the live files."""
import json
import shutil
import sqlite3
import sys
import tempfile
from pathlib import Path

REPO = Path(__file__).resolve().parents[3]
GOV = REPO / "governance"
SEED = REPO / "ps6_seed_app" / "seed_app"
sys.path.insert(0, str(GOV))

from gov.identity import identifier_set  # noqa: E402


def temp_seed() -> Path:
    d = Path(tempfile.mkdtemp(prefix="cm_seed_"))
    shutil.copytree(SEED, d / "seed_app")
    return d / "seed_app"


def cleanup(root: Path) -> None:
    shutil.rmtree(root.parent, ignore_errors=True)


def datamap() -> dict:
    return json.loads((GOV / "config" / "data_map.json").read_text(encoding="utf-8"))


def policy() -> dict:
    return json.loads((GOV / "config" / "policy.json").read_text(encoding="utf-8"))


def user_row(root: Path, uid: str = "user_402") -> dict:
    c = sqlite3.connect(root / "shop.db")
    c.row_factory = sqlite3.Row
    try:
        return dict(c.execute("SELECT * FROM users WHERE id=?", (uid,)).fetchone())
    finally:
        c.close()


def ids_for(root: Path, uid: str = "user_402") -> dict:
    return identifier_set(user_row(root, uid))
