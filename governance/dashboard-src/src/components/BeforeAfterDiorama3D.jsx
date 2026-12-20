import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Icon, Badge } from "../ui.jsx";
import { ACTION_LABELS, placeLabel } from "../labels.js";

const STORES = [
  {
    id: "shop.db:users",
    short: "users",
    zone: "db",
    pos: [2.35, 0, -2.1],
    shape: "db",
    seedCount: 1,
    action: "anonymise",
    beforeRisk: "Plaintext name, email, phone, DOB & address stay copied across tables and backups.",
    afterDetail: "Blanked to [erased] tombstone; user ID & created_at stay so orders never orphan.",
  },
  {
    id: "shop.db:orders",
    short: "orders",
    zone: "db",
    pos: [2.35, 0, -0.7],
    shape: "db",
    seedCount: 5,
    action: "null_fields",
    beforeRisk: "Shipping address & phone remain attached to business rows.",
    afterDetail: "Shipping PII nulled; item, amount & status preserved (1,037 total orders unchanged).",
  },
  {
    id: "shop.db:tickets",
    short: "tickets",
    zone: "db",
    pos: [2.35, 0, 0.7],
    shape: "db",
    seedCount: 2,
    action: "redact_text",
    beforeRisk: "Free-text support messages retain pasted phone numbers and contact details.",
    afterDetail: "Personal details scrubbed in place; ticket metadata stays for support history.",
  },
  {
    id: "shop.db:marketing_list",
    short: "marketing_list",
    zone: "db",
    pos: [2.35, 0, 2.1],
    shape: "db",
    seedCount: 1,
    action: "delete_row",
    beforeRisk: "No user_id foreign key — manual SQL misses orphaned email/phone rows.",
    afterDetail: "Matched by normalised email/phone and deleted cleanly.",
  },
  {
    id: "logs/app.log",
    short: "app.log",
    zone: "logs",
    pos: [4.75, 0, -1.0],
    shape: "slab",
    seedCount: 8,
    action: "redact_text",
    beforeRisk: "8 unmasked log lines echo phone & email on every signup and marketing send.",
    afterDetail: "Existing lines scrubbed + wrapped write-path redacts future lines for erased IDs.",
  },
  {
    id: "logs/access.log",
    short: "access.log",
    zone: "logs",
    pos: [4.75, 0, 1.0],
    shape: "slab",
    seedCount: 1,
    action: "retain",
    beforeRisk: "Mixed with raw contact logs with no clear retention boundary.",
    afterDetail: "ID-only security traffic line retained (no phone/email/name stored).",
  },
  {
    id: "data/exports/orders_export_2026-11.json",
    short: "orders_export",
    zone: "files",
    pos: [7.1, 0, -2.1],
    shape: "crate",
    seedCount: 5,
    action: "null_fields",
    beforeRisk: "Bulk JSON export leaves shipping phone & address sitting at rest on disk.",
    afterDetail: "Shipping PII nulled; order columns match DB and pass the at-rest export monitor.",
  },
  {
    id: "data/cache/session_cache.json",
    short: "session_cache",
    zone: "files",
    pos: [7.1, 0, -0.7],
    shape: "prism",
    seedCount: 1,
    action: "delete_key",
    beforeRisk: "Stale cached profile survives primary DB deletes.",
    afterDetail: "Cache key removed atomically inside the rollback-protected erasure batch.",
  },
  {
    id: "data/backups/users_backup_2026-10-31.json",
    short: "users_backup",
    zone: "files",
    pos: [7.1, 0, 0.7],
    shape: "vault",
    seedCount: 1,
    action: "anonymise",
    beforeRisk: "Restoring an old snapshot silently resurrects deleted user data.",
    afterDetail: "Backup anonymised in place + HMAC tombstone Restore Guard blocks resurrection.",
  },
  {
    id: "data/analytics/events_*.json",
    short: "analytics",
    zone: "files",
    pos: [7.1, 0, 2.1],
    shape: "bars",
    seedCount: 0,
    action: "delete_row",
    beforeRisk: "Raw phone hints slip into event dumps disguised as hashes.",
    afterDetail: "Event records matched and purged when present; 0 found for user_402 baseline.",
  },
];

const APP_POS = new THREE.Vector3(-4.2, 0, 0);
const SIDECAR_POS = new THREE.Vector3(-0.75, 0, 0);
const SMS_OUT_POS = new THREE.Vector3(-4.2, 0, -3.15);

const COLORS = {
  bg: 0xf2efe7,
  floor: 0xebe7dd,
  gridMajor: 0xd0cabd,
  gridMinor: 0xded9cd,
  zoneDb: 0xe6e1d4,
  zoneLogs: 0xe2e5e2,
  zoneFiles: 0xe2e4e8,
  navy: 0x0f172a,
  ceramic: 0xfdfcf9,
  stone: 0xd8d3c5,
  teal: 0x0f6e5d,
  tealBright: 0x10b981,
  tealSoft: 0xcce8e1,
  cobalt: 0x1d4ed8,
  cobaltSoft: 0x93c5fd,
  brass: 0xb45309,
  brassBright: 0xf59e0b,
  crimson: 0xdc2626,
  crimsonSoft: 0xf87171,
  slate: 0x475569,
  muted: 0x94a3b8,
};

function makeZoneMesh(x, z, w, d, color) {
  const geo = new THREE.BoxGeometry(w, 0.04, d);
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.92, metalness: 0.02 });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, 0.02, z);
  mesh.receiveShadow = true;
  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(geo),
    new THREE.LineBasicMaterial({ color: 0xcbc4b5, transparent: true, opacity: 0.7 })
  );
  mesh.add(edges);
  return mesh;
}

function buildStoreGeometry(store, baseMat, accentMat) {
  const group = new THREE.Group();
  const yBase = 0.06;

  if (store.shape === "db") {
    for (let i = 0; i < 3; i++) {
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.24, 28), i === 2 ? accentMat : baseMat);
      disc.position.y = yBase + 0.16 + i * 0.28;
      disc.castShadow = true;
      disc.receiveShadow = true;
      group.add(disc);
    }
    const capRing = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.032, 10, 28), accentMat);
    capRing.rotation.x = Math.PI / 2;
    capRing.position.y = yBase + 0.86;
    group.add(capRing);
  } else if (store.shape === "slab") {
    for (let i = 0; i < 4; i++) {
      const slab = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.13, 0.76), i === 3 ? accentMat : baseMat);
      slab.position.set((i % 2) * 0.035 - 0.017, yBase + 0.1 + i * 0.175, 0);
      slab.castShadow = true;
      slab.receiveShadow = true;
      group.add(slab);
    }
  } else if (store.shape === "crate") {
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.62, 0.84), baseMat);
    body.position.y = yBase + 0.34;
    body.castShadow = true;
    body.receiveShadow = true;
    group.add(body);
    const lid = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.11, 0.9), accentMat);
    lid.position.y = yBase + 0.69;
    lid.castShadow = true;
    group.add(lid);
  } else if (store.shape === "prism") {
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.56, 0.18, 6), baseMat);
    base.position.y = yBase + 0.11;
    base.castShadow = true;
    base.receiveShadow = true;
    group.add(base);
    const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.38, 0), accentMat);
    crystal.position.y = yBase + 0.56;
    crystal.castShadow = true;
    crystal.userData.spin = true;
    group.add(crystal);
  } else if (store.shape === "vault") {
    const cube = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.78, 0.86), baseMat);
    cube.position.y = yBase + 0.42;
    cube.castShadow = true;
    cube.receiveShadow = true;
    group.add(cube);
    const door = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.08, 24), accentMat);
    door.rotation.z = Math.PI / 2;
    door.position.set(-0.51, yBase + 0.44, 0);
    group.add(door);
  } else {
    const heights = [0.34, 0.58, 0.82];
    heights.forEach((h, i) => {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.26, h, 0.62), i === 2 ? accentMat : baseMat);
      bar.position.set((i - 1) * 0.34, yBase + h / 2, 0);
      bar.castShadow = true;
      bar.receiveShadow = true;
      group.add(bar);
    });
  }

  // Subtle status halo on the floor around each store
  const halo = new THREE.Mesh(
    new THREE.RingGeometry(0.64, 0.74, 32),
    new THREE.MeshBasicMaterial({ color: COLORS.muted, side: THREE.DoubleSide, transparent: true, opacity: 0.45 })
  );
  halo.rotation.x = -Math.PI / 2;
  halo.position.y = 0.055;
  group.add(halo);
  group.userData.halo = halo;

  return group;
}

function getStatusColorHex(statusKey) {
  switch (statusKey) {
    case "exposed":
    case "alert":
      return COLORS.crimson;
    case "cleared":
    case "guarded":
      return COLORS.tealBright;
    case "retained":
    case "fault":
      return COLORS.brassBright;
    case "scanning":
      return COLORS.cobalt;
    default:
      return COLORS.muted;
  }
}

function statusBadgeInfo(key) {
  switch (key) {
    case "exposed": return { label: "Raw PII", tone: "bad" };
    case "alert": return { label: "Orphaned Copy", tone: "bad" };
    case "cleared": return { label: "Cleared / Scrubbed", tone: "ok" };
    case "guarded": return { label: "Anonymised + Guard", tone: "ok" };
    case "retained": return { label: "IDs / Totals Kept", tone: "warn" };
    case "fault": return { label: "Rolled Back", tone: "warn" };
    case "scanning": return { label: "Scanning", tone: "info" };
    case "empty": return { label: "0 Matched", tone: "neutral" };
    default: return { label: "Mapped", tone: "info" };
  }
}

function FallbackDiagram({ mode, summaryMap, onSelect, selectedId }) {
  return (
    <div className="diorama-fallback">
      <div className="diorama-fallback-note">
        <Icon name="info" size={14} />
        WebGL is unavailable in this browser; showing architectural 2D overview ({mode.toUpperCase()} mode).
      </div>
      <div className="diorama-fallback-grid">
        {STORES.map(st => {
          const live = summaryMap[st.id];
          const count = live ? live.found : st.seedCount;
          const active = selectedId === st.id;
          return (
            <button
              key={st.id}
              type="button"
              className={"diorama-fallback-node" + (active ? " on" : "")}
              onClick={() => onSelect(st.id)}
            >
              <strong>{st.short}</strong>
              <span className="mono">{count} rec</span>
              <span className="muted">{mode === "before" && count > 0 ? "Exposed" : ACTION_LABELS[st.action]}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function BeforeAfterDiorama3D({
  initialMode = "before",
  liveSummary = null,
  liveBefore = null,
  compact = false,
  onTryLiveAction = null,
}) {
  const [mode, setMode] = useState(initialMode);
  const [simPhase, setSimPhase] = useState("idle"); // idle | manual_del | scanning | purging | guarded | certified | blocked | fault_rollback
  const [injectFault, setInjectFault] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [webglOk, setWebglOk] = useState(true);
  const [hudNote, setHudNote] = useState(
    initialMode === "before"
      ? "Unmanaged sprawl: raw PII flows straight from app.py into 9 populated stores with no policy gate."
      : "ConsentMesh sidecar active: all 10 stores mapped with Ed25519 receipts & SHA-256 hash chain."
  );

  const stageRef = useRef(null);
  const canvasHostRef = useRef(null);
  const labelRefs = useRef({});
  const stateRef = useRef({
    mode: initialMode,
    simPhase: "idle",
    simTimer: 0,
    injectFault: false,
    selectedId: null,
    summaryMap: {},
    beforeMap: {},
    targetYaw: initialMode === "before" ? -0.46 : -0.34,
    targetPitch: initialMode === "before" ? 0.56 : 0.52,
    targetDist: compact ? 15.8 : 14.8,
  });

  const summaryMap = useMemo(() => {
    const out = {};
    if (Array.isArray(liveSummary)) {
      liveSummary.forEach(r => { out[r.location] = r; });
    }
    return out;
  }, [liveSummary]);

  const beforeMap = useMemo(() => (liveBefore && typeof liveBefore === "object" ? liveBefore : {}), [liveBefore]);

  useEffect(() => {
    stateRef.current.mode = mode;
    stateRef.current.simPhase = simPhase;
    stateRef.current.injectFault = injectFault;
    stateRef.current.selectedId = selectedId;
    stateRef.current.summaryMap = summaryMap;
    stateRef.current.beforeMap = beforeMap;
  }, [mode, simPhase, injectFault, selectedId, summaryMap, beforeMap]);

  const switchMode = next => {
    setMode(next);
    setSimPhase("idle");
    stateRef.current.simTimer = 0;
    if (next === "before") {
      stateRef.current.targetYaw = -0.46;
      stateRef.current.targetPitch = 0.56;
      setHudNote("Unmanaged sprawl: raw PII flows straight from app.py into 9 populated stores with no policy gate.");
    } else {
      stateRef.current.targetYaw = -0.34;
      stateRef.current.targetPitch = 0.52;
      setHudNote("ConsentMesh sidecar active: policy gate, 10-store atomic orchestration, restore guard & hash chain.");
    }
  };

  const triggerBeforeDelete = () => {
    setSimPhase("manual_del");
    stateRef.current.simTimer = 0;
    setHudNote("Manual delete cleared shop.db:users only. 8 other stores still hold copies, backup can resurrect PII, SMS sent unprotected.");
  };

  const triggerAfterErasure = () => {
    setSimPhase("scanning");
    stateRef.current.simTimer = 0;
    setHudNote(
      injectFault
        ? "Stage 1/4: Scanning all 10 locations… fault injection armed at logs/app.log."
        : "Stage 1/4: Scanning all 10 declared storage locations via data_map.json…"
    );
  };

  const triggerConsentGate = () => {
    setSimPhase("blocked");
    stateRef.current.simTimer = 0;
    setHudNote("POST /api/marketing/send/user_402 intercepted by Policy Gate → HTTP 403 Blocked (logged to SHA-256 chain).");
  };

  const resetCamera = () => {
    stateRef.current.targetYaw = stateRef.current.mode === "before" ? -0.46 : -0.34;
    stateRef.current.targetPitch = stateRef.current.mode === "before" ? 0.56 : 0.52;
    stateRef.current.targetDist = compact ? 15.8 : 14.8;
  };

  const zoomBy = delta => {
    stateRef.current.targetDist = Math.max(9.5, Math.min(22, stateRef.current.targetDist + delta));
  };

  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
    } catch {
      setWebglOk(false);
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(COLORS.bg, 1);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.02;

    const w = host.clientWidth || 960;
    const h = host.clientHeight || (compact ? 420 : 520);
    renderer.setSize(w, h);
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(COLORS.bg);
    scene.fog = new THREE.Fog(COLORS.bg, 22, 42);

    const camera = new THREE.PerspectiveCamera(36, w / h, 0.2, 80);
    const lookTarget = new THREE.Vector3(1.5, 0.55, 0);

    // Three-point studio daylight rig
    const hemi = new THREE.HemisphereLight(0xfffdf8, 0xd8d3c5, 1.15);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xffffff, 1.25);
    key.position.set(-7, 15, 11);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.near = 2;
    key.shadow.camera.far = 36;
    const d = 11;
    key.shadow.camera.left = -d;
    key.shadow.camera.right = d;
    key.shadow.camera.top = d;
    key.shadow.camera.bottom = -d;
    key.shadow.bias = -0.0005;
    scene.add(key);

    const rim = new THREE.DirectionalLight(0xd2efe8, 0.6);
    rim.position.set(12, 8, -10);
    scene.add(rim);

    // Floor & drafting grid
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(60, 60),
      new THREE.MeshStandardMaterial({ color: COLORS.floor, roughness: 0.96, metalness: 0.0 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0;
    floor.receiveShadow = true;
    scene.add(floor);

    const grid = new THREE.GridHelper(32, 32, COLORS.gridMajor, COLORS.gridMinor);
    grid.position.set(1.5, 0.006, 0);
    grid.material.opacity = 0.55;
    grid.material.transparent = true;
    scene.add(grid);

    // Architectural tier base plates
    scene.add(makeZoneMesh(2.35, 0, 1.9, 5.5, COLORS.zoneDb));
    scene.add(makeZoneMesh(4.75, 0, 1.85, 3.6, COLORS.zoneLogs));
    scene.add(makeZoneMesh(7.1, 0, 1.95, 5.5, COLORS.zoneFiles));
    scene.add(makeZoneMesh(APP_POS.x, APP_POS.z, 2.2, 2.3, 0xe4e2dc));

    // Source node: Unmodified Shop App (app.py)
    const appGroup = new THREE.Group();
    appGroup.position.copy(APP_POS);
    const appBody = new THREE.Mesh(
      new THREE.BoxGeometry(1.55, 1.25, 1.55),
      new THREE.MeshStandardMaterial({ color: COLORS.ceramic, roughness: 0.35, metalness: 0.06 })
    );
    appBody.position.y = 0.68;
    appBody.castShadow = true;
    appBody.receiveShadow = true;
    appGroup.add(appBody);
    const appCap = new THREE.Mesh(
      new THREE.BoxGeometry(1.62, 0.16, 1.62),
      new THREE.MeshStandardMaterial({ color: COLORS.navy, roughness: 0.4, metalness: 0.25 })
    );
    appCap.position.y = 1.36;
    appCap.castShadow = true;
    appGroup.add(appCap);
    for (let i = 0; i < 3; i++) {
      const strip = new THREE.Mesh(
        new THREE.BoxGeometry(1.12, 0.07, 0.06),
        new THREE.MeshStandardMaterial({ color: i === 0 ? COLORS.cobalt : COLORS.muted, emissive: i === 0 ? COLORS.cobalt : 0x000000, emissiveIntensity: 0.25 })
      );
      strip.position.set(0, 0.48 + i * 0.24, 0.78);
      appGroup.add(strip);
    }
    scene.add(appGroup);

    // Outbound SMS target (used to illustrate unprotected send vs 403 block)
    const smsTarget = new THREE.Group();
    smsTarget.position.copy(SMS_OUT_POS);
    const smsPost = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.24, 0.75, 16),
      new THREE.MeshStandardMaterial({ color: COLORS.stone, roughness: 0.5 })
    );
    smsPost.position.y = 0.4;
    smsPost.castShadow = true;
    smsTarget.add(smsPost);
    const smsAntenna = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.24, 0),
      new THREE.MeshStandardMaterial({ color: COLORS.crimson, emissive: COLORS.crimson, emissiveIntensity: 0.25, roughness: 0.3 })
    );
    smsAntenna.position.y = 0.98;
    smsTarget.add(smsAntenna);
    scene.add(smsTarget);

    // Center node: ConsentMesh Sidecar Core (rises smoothly in AFTER mode)
    const sidecar = new THREE.Group();
    sidecar.position.set(SIDECAR_POS.x, 0, SIDECAR_POS.z);

    const sidecarPlinth = new THREE.Mesh(
      new THREE.BoxGeometry(1.9, 0.14, 2.35),
      new THREE.MeshStandardMaterial({ color: COLORS.teal, roughness: 0.42, metalness: 0.22 })
    );
    sidecarPlinth.position.y = 0.08;
    sidecarPlinth.castShadow = true;
    sidecarPlinth.receiveShadow = true;
    sidecar.add(sidecarPlinth);

    const sidecarGlass = new THREE.Mesh(
      new THREE.BoxGeometry(1.48, 1.85, 1.85),
      new THREE.MeshPhysicalMaterial({
        color: 0xe6f4f0,
        roughness: 0.14,
        metalness: 0.05,
        transmission: 0.45,
        transparent: true,
        opacity: 0.86,
      })
    );
    sidecarGlass.position.y = 1.08;
    sidecarGlass.castShadow = true;
    sidecar.add(sidecarGlass);

    const sidecarEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(1.5, 1.87, 1.87)),
      new THREE.LineBasicMaterial({ color: COLORS.teal, transparent: true, opacity: 0.65 })
    );
    sidecarEdges.position.y = 1.08;
    sidecar.add(sidecarEdges);

    // Internal vault core
    const vaultCore = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.46, 0),
      new THREE.MeshStandardMaterial({
        color: COLORS.tealBright,
        emissive: COLORS.teal,
        emissiveIntensity: 0.35,
        roughness: 0.22,
        metalness: 0.35,
      })
    );
    vaultCore.position.y = 1.1;
    sidecar.add(vaultCore);

    // Policy Gate Shield Ring
    const shieldRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.18, 0.055, 12, 48),
      new THREE.MeshStandardMaterial({
        color: COLORS.teal,
        emissive: COLORS.tealBright,
        emissiveIntensity: 0.2,
        roughness: 0.3,
        metalness: 0.4,
      })
    );
    shieldRing.position.y = 1.1;
    shieldRing.rotation.x = Math.PI / 2;
    sidecar.add(shieldRing);

    // Block rebound ripple ring
    const blockRipple = new THREE.Mesh(
      new THREE.RingGeometry(0.65, 0.88, 32),
      new THREE.MeshBasicMaterial({ color: COLORS.crimson, side: THREE.DoubleSide, transparent: true, opacity: 0 })
    );
    blockRipple.position.set(-0.92, 1.1, -0.55);
    blockRipple.rotation.y = Math.PI / 2;
    sidecar.add(blockRipple);

    // Front SHA-256 Hash-Chain Ledger Bar
    const ledgerBlocks = [];
    for (let i = 0; i < 6; i++) {
      const blk = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.24, 0.24),
        new THREE.MeshStandardMaterial({
          color: i < 4 ? COLORS.teal : COLORS.stone,
          emissive: i < 4 ? COLORS.tealBright : 0x000000,
          emissiveIntensity: i < 4 ? 0.2 : 0,
          roughness: 0.35,
          metalness: 0.25,
        })
      );
      blk.position.set(-0.75 + i * 0.34, 0.2, 1.52);
      blk.castShadow = true;
      sidecar.add(blk);
      ledgerBlocks.push(blk);
    }

    // Ed25519 Certificate Seal (pops in when certified)
    const certSeal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.32, 0.1, 8),
      new THREE.MeshStandardMaterial({
        color: COLORS.brassBright,
        emissive: COLORS.brass,
        emissiveIntensity: 0.35,
        roughness: 0.25,
        metalness: 0.65,
      })
    );
    certSeal.position.set(1.18, 0.2, 1.52);
    certSeal.scale.setScalar(0.01);
    sidecar.add(certSeal);

    scene.add(sidecar);

    // Restore Guard ring floating over users_backup
    const backupStore = STORES.find(s => s.id === "data/backups/users_backup_2026-10-31.json");
    const restoreGuard = new THREE.Mesh(
      new THREE.TorusGeometry(0.76, 0.055, 12, 36),
      new THREE.MeshStandardMaterial({
        color: COLORS.teal,
        emissive: COLORS.tealBright,
        emissiveIntensity: 0.3,
        roughness: 0.3,
        transparent: true,
        opacity: 0,
      })
    );
    restoreGuard.rotation.x = Math.PI / 2;
    restoreGuard.position.set(backupStore.pos[0], 0.92, backupStore.pos[2]);
    scene.add(restoreGuard);

    // Build all 10 store nodes
    const storeObjects = STORES.map(st => {
      const baseMat = new THREE.MeshStandardMaterial({ color: COLORS.ceramic, roughness: 0.42, metalness: 0.05 });
      const accentMat = new THREE.MeshStandardMaterial({
        color: COLORS.stone,
        emissive: 0x000000,
        emissiveIntensity: 0,
        roughness: 0.34,
        metalness: 0.2,
      });
      const group = buildStoreGeometry(st, baseMat, accentMat);
      group.position.set(st.pos[0], st.pos[1], st.pos[2]);
      group.userData.storeId = st.id;
      scene.add(group);
      return { st, group, baseMat, accentMat };
    });

    // Conduits (BEFORE: chaotic drooping curves; AFTER: crisp elevated circuit paths)
    const beforeCurves = [];
    const beforeTubes = [];
    const afterCurves = [];
    const afterTubes = [];

    STORES.forEach((st, idx) => {
      const end = new THREE.Vector3(st.pos[0] - 0.45, 0.36, st.pos[2]);
      const start = new THREE.Vector3(APP_POS.x + 0.72, 0.52, APP_POS.z + (idx % 3 - 1) * 0.28);
      const mid1 = new THREE.Vector3(-1.8, 0.12 + (idx % 4) * 0.18, st.pos[2] * 0.55 + Math.sin(idx * 1.9) * 0.75);
      const mid2 = new THREE.Vector3(0.6, 0.95 - (idx % 3) * 0.22, st.pos[2] * 1.05 - Math.cos(idx * 1.5) * 0.45);
      const bCurve = new THREE.CatmullRomCurve3([start, mid1, mid2, end]);
      beforeCurves.push(bCurve);
      const bTube = new THREE.Mesh(
        new THREE.TubeGeometry(bCurve, 28, 0.028, 6, false),
        new THREE.MeshBasicMaterial({ color: COLORS.crimsonSoft, transparent: true, opacity: 0.55 })
      );
      scene.add(bTube);
      beforeTubes.push(bTube);

      const sOut = new THREE.Vector3(SIDECAR_POS.x + 0.75, 0.75, SIDECAR_POS.z + ((idx - 4.5) * 0.12));
      const aMid1 = new THREE.Vector3(0.95, 0.45, st.pos[2]);
      const aMid2 = new THREE.Vector3(st.pos[0] - 1.2, 0.36, st.pos[2]);
      const aCurve = new THREE.CatmullRomCurve3([sOut, aMid1, aMid2, end]);
      afterCurves.push(aCurve);
      const aTube = new THREE.Mesh(
        new THREE.TubeGeometry(aCurve, 28, 0.032, 6, false),
        new THREE.MeshBasicMaterial({ color: COLORS.cobaltSoft, transparent: true, opacity: 0.72 })
      );
      scene.add(aTube);
      afterTubes.push(aTube);
    });

    // App -> Sidecar clean bridge conduit
    const bridgeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(APP_POS.x + 0.78, 0.8, 0),
      new THREE.Vector3(-2.5, 0.82, 0),
      new THREE.Vector3(SIDECAR_POS.x - 0.75, 0.8, 0),
    ]);
    const bridgeTube = new THREE.Mesh(
      new THREE.TubeGeometry(bridgeCurve, 18, 0.045, 8, false),
      new THREE.MeshBasicMaterial({ color: COLORS.teal, transparent: true, opacity: 0.85 })
    );
    scene.add(bridgeTube);

    // Animated packet spheres along conduits
    const packetGeo = new THREE.SphereGeometry(0.11, 14, 14);
    const packets = STORES.map((st, idx) => {
      const mat = new THREE.MeshStandardMaterial({
        color: COLORS.crimson,
        emissive: COLORS.crimson,
        emissiveIntensity: 0.45,
        roughness: 0.2,
      });
      const mesh = new THREE.Mesh(packetGeo, mat);
      scene.add(mesh);
      return { mesh, mat, t: (idx * 0.13) % 1, speed: 0.24 + (idx % 4) * 0.04, st };
    });

    // SMS pulse sphere (app -> SMS target)
    const smsPulseMat = new THREE.MeshStandardMaterial({ color: COLORS.crimson, emissive: COLORS.crimson, emissiveIntensity: 0.6 });
    const smsPulse = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 16), smsPulseMat);
    smsPulse.visible = false;
    scene.add(smsPulse);

    // Orbit dragging (no wheel hijacking so page scrolls smoothly)
    let yaw = stateRef.current.targetYaw;
    let pitch = stateRef.current.targetPitch;
    let dist = stateRef.current.targetDist;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let pointerDownPos = { x: 0, y: 0 };

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const onDown = e => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };
    const onMove = e => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      stateRef.current.targetYaw -= dx * 0.006;
      stateRef.current.targetPitch = Math.max(0.24, Math.min(1.18, stateRef.current.targetPitch + dy * 0.005));
    };
    const onUp = e => {
      dragging = false;
      const moved = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (moved < 5) {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(storeObjects.map(o => o.group), true);
        if (hits.length > 0) {
          let obj = hits[0].object;
          while (obj && !obj.userData.storeId) obj = obj.parent;
          if (obj && obj.userData.storeId) {
            setSelectedId(prev => (prev === obj.userData.storeId ? null : obj.userData.storeId));
          }
        }
      }
    };

    renderer.domElement.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);

    const onResize = () => {
      if (!host) return;
      const nw = host.clientWidth || 960;
      const nh = host.clientHeight || (compact ? 420 : 520);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(host);

    // Pause when scrolled offscreen for smooth laptop performance
    let visible = true;
    const io = new IntersectionObserver(entries => {
      visible = entries.some(en => en.isIntersecting);
    }, { threshold: 0.05 });
    io.observe(host);

    let rafId = 0;
    let prevTime = performance.now();
    const tmpV = new THREE.Vector3();
    let sidecarLift = stateRef.current.mode === "after" ? 1 : 0;

    const animate = now => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.max(0, Math.min(0.05, (now - prevTime) / 1000));
      prevTime = now;
      if (!visible) return;

      const s = stateRef.current;
      const isAfter = s.mode === "after";

      // Advance simulation stage timer cleanly in AFTER mode
      if (isAfter && (s.simPhase === "scanning" || s.simPhase === "purging" || s.simPhase === "guarded" || s.simPhase === "blocked" || s.simPhase === "fault_rollback")) {
        s.simTimer += dt;
        if (s.simPhase === "scanning" && s.simTimer > 1.3) {
          s.simPhase = "purging";
          s.simTimer = 0;
          setSimPhase("purging");
          setHudNote(
            s.injectFault
              ? "Stage 2/4: Writing purge batch… fault injected at logs/app.log! Triggering atomic rollback."
              : "Stage 2/4: Atomic purge across 10 stores — blanking PII while keeping orders & security IDs intact."
          );
        } else if (s.simPhase === "purging" && s.injectFault && s.simTimer > 1.0) {
          s.simPhase = "fault_rollback";
          s.simTimer = 0;
          setSimPhase("fault_rollback");
          setHudNote("Atomic rollback complete: snapshot restored cleanly, zero partial corruption, erasure.failed logged.");
        } else if (s.simPhase === "purging" && !s.injectFault && s.simTimer > 1.7) {
          s.simPhase = "guarded";
          s.simTimer = 0;
          setSimPhase("guarded");
          setHudNote("Stage 3/4: HMAC tombstone sealed — Backup Restore Guard active on users_backup_2026-10-31.json.");
        } else if (s.simPhase === "guarded" && s.simTimer > 1.4) {
          s.simPhase = "certified";
          s.simTimer = 0;
          setSimPhase("certified");
          setHudNote("Stage 4/4: Ed25519 certificate issued & SHA-256 ledger head anchored. 0 orphans · Totals unchanged.");
        }
      }

      // Smoothly damp camera
      yaw += (s.targetYaw - yaw) * Math.min(1, dt * 6);
      pitch += (s.targetPitch - pitch) * Math.min(1, dt * 6);
      dist += (s.targetDist - dist) * Math.min(1, dt * 6);

      camera.position.set(
        lookTarget.x + Math.sin(yaw) * Math.cos(pitch) * dist,
        lookTarget.y + Math.sin(pitch) * dist,
        lookTarget.z + Math.cos(yaw) * Math.cos(pitch) * dist
      );
      camera.lookAt(lookTarget);

      // Smooth Sidecar lift / retract
      sidecarLift += ((isAfter ? 1 : 0) - sidecarLift) * Math.min(1, dt * 5.2);
      sidecar.position.y = -2.35 + sidecarLift * 2.35;
      sidecar.visible = sidecarLift > 0.04;
      bridgeTube.visible = sidecarLift > 0.15;

      vaultCore.rotation.y += dt * (s.simPhase === "purging" ? 2.4 : 0.75);
      vaultCore.rotation.x += dt * 0.25;
      shieldRing.rotation.z += dt * (s.simPhase === "blocked" ? 2.8 : 0.45);

      // Block ripple animation
      if (s.simPhase === "blocked") {
        const phase = Math.min(1, s.simTimer / 1.1);
        blockRipple.scale.setScalar(0.8 + phase * 1.45);
        blockRipple.material.opacity = (1 - phase) * 0.85;
        smsPulse.visible = s.simTimer < 0.9;
        if (s.simTimer < 0.45) {
          const p = s.simTimer / 0.45;
          smsPulse.position.lerpVectors(new THREE.Vector3(APP_POS.x + 0.4, 0.9, -0.4), new THREE.Vector3(SIDECAR_POS.x - 0.9, 1.1, -0.55), p);
          smsPulseMat.color.setHex(COLORS.cobalt);
        } else {
          const p = Math.min(1, (s.simTimer - 0.45) / 0.45);
          smsPulse.position.lerpVectors(new THREE.Vector3(SIDECAR_POS.x - 0.9, 1.1, -0.55), new THREE.Vector3(APP_POS.x - 0.4, 1.5, -1.6), p);
          smsPulseMat.color.setHex(COLORS.crimson);
        }
      } else if (!isAfter && s.simPhase === "manual_del") {
        blockRipple.material.opacity = 0;
        const p = (now * 0.00085) % 1;
        smsPulse.visible = true;
        smsPulse.position.lerpVectors(new THREE.Vector3(APP_POS.x, 0.9, -0.6), new THREE.Vector3(SMS_OUT_POS.x, 0.95, SMS_OUT_POS.z), p);
        smsPulseMat.color.setHex(COLORS.crimson);
      } else {
        blockRipple.material.opacity = 0;
        smsPulse.visible = false;
      }

      // Conduit visibility
      beforeTubes.forEach(t => { t.visible = !isAfter || sidecarLift < 0.35; });
      afterTubes.forEach(t => { t.visible = isAfter && sidecarLift > 0.2; });

      // Update ledger blocks & cert seal
      const showCert = isAfter && s.simPhase === "certified";
      ledgerBlocks.forEach((blk, idx) => {
        const active = isAfter && (idx < 4 || (idx === 4 && s.simPhase !== "idle") || (idx === 5 && showCert));
        blk.material.color.setHex(active ? (s.simPhase === "fault_rollback" && idx === 4 ? COLORS.brassBright : COLORS.tealBright) : COLORS.stone);
        blk.material.emissive.setHex(active ? COLORS.teal : 0x000000);
        blk.material.emissiveIntensity = active ? 0.35 : 0;
      });
      const targetSeal = showCert ? 1 : 0.01;
      certSeal.scale.lerp(new THREE.Vector3(targetSeal, targetSeal, targetSeal), Math.min(1, dt * 8));
      certSeal.rotation.y += dt * 0.9;

      // Restore guard opacity
      const guardTarget = isAfter && (s.simPhase === "guarded" || s.simPhase === "certified") ? 0.95 : 0;
      restoreGuard.material.opacity += (guardTarget - restoreGuard.material.opacity) * Math.min(1, dt * 6);
      restoreGuard.rotation.z -= dt * 0.6;

      // Update each store node visuals & projected DOM label position
      const canvasW = host.clientWidth || 960;
      const canvasH = host.clientHeight || (compact ? 420 : 520);
      const pulse = 0.5 + 0.5 * Math.sin(now * 0.0048);

      storeObjects.forEach(({ st, group, accentMat }, idx) => {
        const live = s.summaryMap[st.id];
        const count = live ? live.found : st.seedCount;
        const was = s.beforeMap[st.id] || 0;

        let statusKey = "mapped";
        if (!isAfter) {
          if (s.simPhase === "manual_del") {
            statusKey = st.id === "shop.db:users" ? "cleared" : count > 0 ? "alert" : "empty";
          } else {
            statusKey = count > 0 ? "exposed" : "empty";
          }
        } else {
          if (s.simPhase === "scanning") {
            statusKey = "scanning";
          } else if (s.simPhase === "fault_rollback") {
            statusKey = st.id === "logs/app.log" ? "fault" : count > 0 ? "retained" : "empty";
          } else if (s.simPhase === "purging" || s.simPhase === "guarded" || s.simPhase === "certified") {
            if (st.action === "retain") statusKey = "retained";
            else if (st.id === "data/backups/users_backup_2026-10-31.json") statusKey = "guarded";
            else if (count === 0 && st.seedCount === 0) statusKey = "empty";
            else if (st.action === "null_fields") statusKey = s.simPhase === "certified" ? "retained" : "cleared";
            else statusKey = "cleared";
          } else if (live) {
            if (live.found > 0 && live.action === "retain") statusKey = "retained";
            else if (live.found > 0) statusKey = "mapped";
            else if (was > 0) statusKey = "cleared";
            else statusKey = "empty";
          } else {
            statusKey = count === 0 ? "empty" : st.action === "retain" ? "retained" : "mapped";
          }
        }

        const cHex = getStatusColorHex(statusKey);
        accentMat.color.setHex(cHex);
        accentMat.emissive.setHex(statusKey === "exposed" || statusKey === "alert" ? COLORS.crimson : statusKey === "cleared" || statusKey === "guarded" ? COLORS.teal : 0x000000);
        accentMat.emissiveIntensity = statusKey === "exposed" || statusKey === "alert" ? 0.25 + pulse * 0.35 : statusKey === "cleared" || statusKey === "guarded" ? 0.22 : 0.05;

        const halo = group.userData.halo;
        const isSel = s.selectedId === st.id;
        halo.material.color.setHex(isSel ? COLORS.navy : cHex);
        halo.material.opacity = isSel ? 0.95 : statusKey === "alert" ? 0.5 + pulse * 0.4 : 0.42;

        group.traverse(child => {
          if (child.userData && child.userData.spin) child.rotation.y += dt * 1.1;
        });

        // Animate packets
        const pkt = packets[idx];
        const showPkt = (!isAfter && count > 0) || (isAfter && (s.simPhase === "scanning" || s.simPhase === "purging" || s.simPhase === "idle"));
        pkt.mesh.visible = showPkt && !(s.simPhase === "manual_del" && st.id === "shop.db:users");
        if (pkt.mesh.visible) {
          const speedMult = s.simPhase === "purging" ? 2.4 : s.simPhase === "scanning" ? 1.8 : 0.85;
          pkt.t = (pkt.t + dt * pkt.speed * speedMult) % 1;
          const curve = isAfter ? afterCurves[idx] : beforeCurves[idx];
          curve.getPointAt(pkt.t, pkt.mesh.position);
          const pColor = !isAfter ? COLORS.crimson : s.simPhase === "purging" ? COLORS.tealBright : COLORS.cobalt;
          pkt.mat.color.setHex(pColor);
          pkt.mat.emissive.setHex(pColor);
        }

        // Project label marker to 2D DOM overlay
        const el = labelRefs.current[st.id];
        if (el) {
          tmpV.set(st.pos[0], 1.18, st.pos[2]).project(camera);
          const sx = (tmpV.x * 0.5 + 0.5) * canvasW;
          const sy = (-tmpV.y * 0.5 + 0.5) * canvasH;
          const onScreen = tmpV.z > -1 && tmpV.z < 1 && sx > -40 && sx < canvasW + 40 && sy > -30 && sy < canvasH + 30;
          el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%)`;
          el.style.opacity = onScreen ? "1" : "0";
          el.dataset.status = statusKey;
        }
      });

      // Project App & Sidecar labels
      const appEl = labelRefs.current["__app"];
      if (appEl) {
        tmpV.set(APP_POS.x, 1.82, APP_POS.z).project(camera);
        appEl.style.transform = `translate3d(${((tmpV.x * 0.5 + 0.5) * canvasW).toFixed(1)}px, ${((-tmpV.y * 0.5 + 0.5) * canvasH).toFixed(1)}px, 0) translate(-50%, -50%)`;
      }
      const scEl = labelRefs.current["__sidecar"];
      if (scEl) {
        tmpV.set(SIDECAR_POS.x, 2.38, SIDECAR_POS.z).project(camera);
        scEl.style.transform = `translate3d(${((tmpV.x * 0.5 + 0.5) * canvasW).toFixed(1)}px, ${((-tmpV.y * 0.5 + 0.5) * canvasH).toFixed(1)}px, 0) translate(-50%, -50%)`;
        scEl.style.opacity = isAfter && sidecarLift > 0.65 ? "1" : "0";
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      renderer.domElement.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      scene.traverse(obj => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach(m => m.dispose());
          else obj.material.dispose();
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
    };
  }, [compact]);

  const selectedStore = STORES.find(s => s.id === selectedId) || null;
  const selectedLive = selectedStore ? summaryMap[selectedStore.id] : null;
  const selectedCount = selectedLive ? selectedLive.found : selectedStore ? selectedStore.seedCount : 0;

  const currentMetric = useMemo(() => {
    if (mode === "before") {
      return simPhase === "manual_del"
        ? { badge: "bad", text: "1/9 cleared · 8 orphaned copies · No audit receipt" }
        : { badge: "bad", text: "9/10 stores exposed · Raw PII flows unguarded" };
    }
    if (simPhase === "scanning") return { badge: "info", text: "Stage 1/4 · Scanning 10 stores" };
    if (simPhase === "purging") return { badge: "info", text: "Stage 2/4 · Atomic purge + business-record split" };
    if (simPhase === "fault_rollback") return { badge: "warn", text: "Fault rolled back · Snapshot intact · 0 partial edits" };
    if (simPhase === "guarded") return { badge: "ok", text: "Stage 3/4 · Restore Guard active on backup" };
    if (simPhase === "certified") return { badge: "ok", text: "Stage 4/4 · Ed25519 Signed · 0 orphans · Totals kept" };
    if (simPhase === "blocked") return { badge: "ok", text: "HTTP 403 Blocked · Recorded in SHA-256 ledger" };
    return { badge: "ok", text: "10/10 stores mapped · Sidecar active · 0 edits to app.py" };
  }, [mode, simPhase]);

  return (
    <div className={"diorama-wrap" + (compact ? " compact" : "")} ref={stageRef}>
      <div className="diorama-toolbar">
        <div className="diorama-seg" role="tablist" aria-label="Architecture mode">
          <button
            type="button"
            role="tab"
            aria-selected={mode === "before"}
            className={mode === "before" ? "on before" : ""}
            onClick={() => switchMode("before")}
          >
            BEFORE: Raw PII Sprawl
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "after"}
            className={mode === "after" ? "on after" : ""}
            onClick={() => switchMode("after")}
          >
            AFTER: With ConsentMesh
          </button>
        </div>

        <div className="diorama-actions">
          {mode === "before" ? (
            <button type="button" className="btn small danger" onClick={triggerBeforeDelete}>
              <Icon name="trash" size={13} /> Simulate Manual Deletion
            </button>
          ) : (
            <>
              <button type="button" className="btn small primary" onClick={triggerAfterErasure}>
                <Icon name="play" size={12} /> Run 1-Click Atomic Erasure
              </button>
              <button type="button" className="btn small" onClick={triggerConsentGate}>
                <Icon name="shield" size={13} /> Test Consent Gate (403)
              </button>
              <label className="check diorama-fault-check">
                <input
                  type="checkbox"
                  checked={injectFault}
                  onChange={e => setInjectFault(e.target.checked)}
                />
                <span>Inject Fault (Rollback)</span>
              </label>
            </>
          )}
          {onTryLiveAction && (
            <button type="button" className="btn small" onClick={onTryLiveAction}>
              Open Live Console <Icon name="arrowRight" size={12} />
            </button>
          )}
        </div>
      </div>

      <div className="diorama-stage">
        {webglOk ? (
          <>
            <div className="diorama-canvas-host" ref={canvasHostRef} aria-label="Interactive 3D visualization of ConsentMesh before and after across 10 storage locations" />
            <div className="diorama-labels" aria-hidden="true">
              <div className="diorama-anchor source" ref={el => { labelRefs.current["__app"] = el; }}>
                <strong>Shop App</strong>
                <span>app.py (unmodified)</span>
              </div>
              <div className="diorama-anchor sidecar" ref={el => { labelRefs.current["__sidecar"] = el; }}>
                <strong>ConsentMesh Sidecar</strong>
                <span>Gate · Ledger · Ed25519</span>
              </div>
              {STORES.map(st => {
                const live = summaryMap[st.id];
                const count = live ? live.found : st.seedCount;
                return (
                  <button
                    key={st.id}
                    type="button"
                    className={"diorama-pin" + (selectedId === st.id ? " on" : "")}
                    ref={el => { labelRefs.current[st.id] = el; }}
                    onClick={() => setSelectedId(prev => (prev === st.id ? null : st.id))}
                    tabIndex={-1}
                  >
                    <span className="pin-dot" />
                    <span className="pin-name">{st.short}</span>
                    <span className="pin-cnt mono">{count}</span>
                  </button>
                );
              })}
            </div>

            <div className="diorama-cam-controls" aria-label="Camera controls">
              <button type="button" onClick={() => zoomBy(-2)} title="Zoom in" aria-label="Zoom in">
                <Icon name="plus" size={13} />
              </button>
              <button type="button" onClick={() => zoomBy(2)} title="Zoom out" aria-label="Zoom out">
                <Icon name="minus" size={13} />
              </button>
              <button type="button" onClick={resetCamera} title="Reset view" aria-label="Reset camera view">
                <Icon name="rotateCcw" size={13} />
              </button>
            </div>

            <div className="diorama-hint">Drag to orbit · Click any store to inspect</div>
          </>
        ) : (
          <FallbackDiagram mode={mode} summaryMap={summaryMap} onSelect={setSelectedId} selectedId={selectedId} />
        )}

        <div className="diorama-hud-bottom">
          <Badge tone={currentMetric.badge}>{currentMetric.text}</Badge>
          <span className="diorama-hud-copy">{hudNote}</span>
        </div>

        {selectedStore && (
          <div className="diorama-inspector" role="dialog" aria-label={"Store details: " + selectedStore.id}>
            <div className="diorama-insp-head">
              <div>
                <div className="diorama-insp-title">{placeLabel(selectedStore.id)}</div>
                <div className="mono muted" style={{ fontSize: 11.5 }}>{selectedStore.id}</div>
              </div>
              <button type="button" className="copy-btn" onClick={() => setSelectedId(null)} aria-label="Close inspector">×</button>
            </div>
            <div className="row" style={{ margin: "8px 0", gap: 6 }}>
              <Badge tone={mode === "before" && selectedCount > 0 ? "bad" : statusBadgeInfo(selectedStore.action === "retain" ? "retained" : "cleared").tone}>
                {selectedCount} {selectedCount === 1 ? "record" : "records"}
              </Badge>
              <Badge tone="neutral">{ACTION_LABELS[selectedStore.action] || selectedStore.action}</Badge>
            </div>
            <p className="diorama-insp-copy">
              <strong>Before:</strong> {selectedStore.beforeRisk}
            </p>
            <p className="diorama-insp-copy" style={{ marginTop: 6 }}>
              <strong>With ConsentMesh:</strong> {selectedStore.afterDetail}
            </p>
          </div>
        )}
      </div>

      <div className="diorama-legend">
        <span><i className="dl-sw crimson" /> Raw PII / Orphaned copy</span>
        <span><i className="dl-sw cobalt" /> Controlled scan / Conduit</span>
        <span><i className="dl-sw emerald" /> Cleared / Scrubbed / Restore Guard</span>
        <span><i className="dl-sw brass" /> Retained IDs / Rollback / Cert Seal</span>
      </div>
    </div>
  );
}
