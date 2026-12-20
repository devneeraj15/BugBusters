import React, { useCallback, useEffect, useState } from "react";
import { USER, api, getActiveUser } from "../api.js";
import BeforeAfterDiorama3D from "../components/BeforeAfterDiorama3D.jsx";
import { Badge, Card, Icon, Notice, Spinner, Tile } from "../ui.jsx";

export default function TopologyView({ session, onOpenData }) {
  const activeUser = getActiveUser(session) || USER;
  const [data, setData] = useState(null);
  const [err, setErr] = useState(null);

  const load = useCallback(() => {
    setErr(null);
    api("/gov/api/lineage/" + activeUser)
      .then(d => setData(d))
      .catch(e => setErr(e.message));
  }, [activeUser]);

  useEffect(load, [load]);

  let beforeCounts = null;
  try {
    beforeCounts = JSON.parse(sessionStorage.getItem("cm_before_" + activeUser) || "null");
  } catch {
    beforeCounts = null;
  }

  const holds = data ? data.summary.filter(r => r.found > 0 && r.action !== "retain") : [];
  const retained = data ? data.summary.filter(r => r.found > 0 && r.action === "retain") : [];

  return (
    <div className="stack">
      <div className="page-head">
        <div>
          <h1>3D Live Topology · {activeUser}</h1>
          <p>Interactive Before vs After diorama hydrated with live 10-store lineage counts from the running server.</p>
        </div>
        <div className="row">
          <button type="button" className="btn" onClick={load}>
            <Icon name="refresh" size={14} /> Refresh Live Counts
          </button>
          <button type="button" className="btn primary" onClick={onOpenData}>
            <Icon name="database" size={14} /> Manage Erasure
          </button>
        </div>
      </div>

      {err && <Notice tone="bad" role="alert">Could not load live lineage: {err}</Notice>}

      {!data ? (
        <p className="row muted"><Spinner /> Hydrating 3D topology from live lineage scan…</p>
      ) : (
        <>
          <div className="tiles">
            <Tile value={data.summary.length} label="Stores mapped" />
            <Tile value={holds.length} label="Holding personal data" tone={holds.length > 0 ? "warn" : "ok"} />
            <Tile value={retained.length} label="Retained (IDs / totals)" />
            <Tile value={data.possible_total || 0} label="Name-only review hints" />
          </div>

          <Card
            title="Live Architectural Light-Table"
            subtitle="Click any 3D store node to inspect its risk profile, policy action, and live record count."
            aside={<Badge tone="ok">Live Data Bound</Badge>}
          >
            <BeforeAfterDiorama3D
              initialMode="after"
              liveSummary={data.summary}
              liveBefore={beforeCounts}
              compact
            />
          </Card>
        </>
      )}
    </div>
  );
}
