"""ConsentMesh governed entrypoint (plugs into unmodified seed_app/app.py on port 8000). Owner: P1."""
import argparse
import importlib.util
import os
import shutil
import sys
from http.server import ThreadingHTTPServer
from pathlib import Path
from typing import Optional

GOV_DIR = Path(__file__).resolve().parent
REPO_ROOT = GOV_DIR.parent
if str(GOV_DIR) not in sys.path:
    sys.path.insert(0, str(GOV_DIR))

from gov.api import ApiRouter  # noqa: E402
from gov.hooks import make_governed_handler, verify_seed_app_hash  # noqa: E402
from gov.orchestrator import Orchestrator  # noqa: E402
from gov.scheduler import Scheduler  # noqa: E402
from gov.store import Store, load_datamap, load_policy  # noqa: E402


class _ReusableThreadingHTTPServer(ThreadingHTTPServer):
    # On Windows SO_REUSEADDR lets a second server bind a port that is already in use,
    # so requests could reach a stale instance. Only enable it where it is safe.
    allow_reuse_address = os.name != "nt"
    daemon_threads = True


def _load_seed_app(runtime_root: Path):
    app_py = runtime_root / "app.py"
    verify_seed_app_hash(app_py)
    spec = importlib.util.spec_from_file_location("seed_app_runtime", str(app_py))
    module = importlib.util.module_from_spec(spec)
    assert spec and spec.loader
    spec.loader.exec_module(module)
    return module


def ensure_runtime_copy(runtime_root: Path) -> Path:
    pristine = REPO_ROOT / "ps6_seed_app" / "seed_app"
    verify_seed_app_hash(pristine / "app.py")
    if not runtime_root.exists():
        runtime_root.parent.mkdir(parents=True, exist_ok=True)
        shutil.copytree(pristine, runtime_root)
    verify_seed_app_hash(runtime_root / "app.py")
    return runtime_root


def create_server(
    host: str = "127.0.0.1",
    port: int = 8000,
    runtime_root: Optional[Path] = None,
    gov_db: Optional[Path] = None,
    keys_dir: Optional[Path] = None,
):
    rt = ensure_runtime_copy(Path(runtime_root or (REPO_ROOT / "runtime" / "seed_app")))
    store = Store(db_path=gov_db, keys_dir=keys_dir)
    datamap = load_datamap()
    policy_cfg = load_policy()
    orchestrator = Orchestrator(store, rt, datamap, policy_cfg)
    scheduler = Scheduler(store, orchestrator, rt, policy_cfg)
    scheduler.sync()
    router = ApiRouter(
        store=store,
        orchestrator=orchestrator,
        scheduler=scheduler,
        datamap=datamap,
        policy_cfg=policy_cfg,
        runtime_root=rt,
        dashboard_dir=GOV_DIR / "dashboard",
        fixtures_dir=GOV_DIR / "fixtures",
    )
    app_mod = _load_seed_app(rt)
    handler_cls = make_governed_handler(app_mod, store, router, policy_cfg, rt)
    httpd = _ReusableThreadingHTTPServer((host, port), handler_cls)
    httpd.consentmesh = {
        "store": store,
        "orchestrator": orchestrator,
        "scheduler": scheduler,
        "router": router,
        "app_module": app_mod,
        "runtime_root": rt,
    }
    return httpd


def main() -> None:
    parser = argparse.ArgumentParser(description="Run ConsentMesh governed server")
    parser.add_argument("--host", default="127.0.0.1", help="use 0.0.0.0 only on a trusted network: the API has demo-grade authentication")
    parser.add_argument("--port", type=int, default=8000)
    parser.add_argument("--runtime-root", default=None)
    parser.add_argument("--gov-db", default=None)
    parser.add_argument("--keys-dir", default=None)
    args = parser.parse_args()

    httpd = create_server(
        host=args.host,
        port=args.port,
        runtime_root=Path(args.runtime_root) if args.runtime_root else None,
        gov_db=Path(args.gov_db) if args.gov_db else None,
        keys_dir=Path(args.keys_dir) if args.keys_dir else None,
    )
    display_host = "localhost" if args.host == "0.0.0.0" else args.host
    print(
        f"ConsentMesh dashboard: http://{display_host}:{httpd.server_port}/gov/ "
        f"(listening on {args.host}:{httpd.server_port})"
    )
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        httpd.server_close()


if __name__ == "__main__":
    main()
