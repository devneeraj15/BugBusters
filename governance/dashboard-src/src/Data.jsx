import React, { useCallback, useEffect, useRef, useState } from "react";
import { api, post, USER, FIXTURES } from "./api.js";
import { ACTION_LABELS, placeLabel, niceTime } from "./labels.js";
import LineageMap, { Legend } from "./LineageMap.jsx";
import { Badge, Card, Details, Modal, Notice, Spinner, Table, Tile } from "./ui.jsx";

const BEFORE_KEY = "cm_before_" + USER;
const readBefore = () => { try { return JSON.parse(sessionStorage.getItem(BEFORE_KEY) || "null"); } catch { return null; } };

export default function Data() {
  const [lin, setLin] = useState(null);
  const [hist, setHist] = useState(null);
  const [scan, setScan] = useState(null);
  const [error, setError] = useState(null);
  const [stamp, setStamp] = useState("");
  const [live, setLive] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [working, setWorking] = useState(false);
  const [result, setResult] = useState(null);
  const [checks, setChecks] = useState({});
  const [before, setBefore] = useState(readBefore());
  const linRef = useRef(null);

  const rescan = useCallback(async () => {
    try {
      const l = await api("/gov/api/lineage/" + USER);
      linRef.current = l; setLin(l); setBefore(readBefore()); setStamp(new Date().toLocaleTimeString()); setError(null);
    } catch (e) { setError(e.message); }
  }, []);
  const loadRest = useCallback(async () => {
    try { setHist((await api("/gov/api/erasure")).requests); setScan(await api("/gov/api/at-rest-scan")); } catch (e) { setError(e.message); }
  }, []);
  useEffect(() => { rescan(); loadRest(); }, [rescan, loadRest]);
  useEffect(() => {
    if (!live) return undefined;
    const id = setInterval(() => { if (!document.hidden) rescan(); }, 5000);
    return () => clearInterval(id);
  }, [live, rescan]);

  const erase = async () => {
    setConfirming(false); setWorking(true); setResult(null);
    const rows = linRef.current.summary;
    sessionStorage.setItem(BEFORE_KEY, JSON.stringify(Object.fromEntries(rows.map(r => [r.location, r.found]))));
    try {
      const r = await post("/gov/api/erasure/" + USER, { trigger: "on_demand", dry_run: false, verified_by: "demo_pin" });
      const changed = rows.filter(x => x.found > 0 && x.action !== "retain");
      const n = changed.reduce((a, x) => a + x.found, 0);
      const kept = rows.filter(x => x.found > 0 && x.action === "retain").reduce((a, x) => a + x.found, 0);
      setResult({ tone: "ok", title: "Done. " + n + " records erased in " + changed.length + " places.",
        body: [kept ? kept + " traffic-log line was kept on purpose (it holds only IDs, no name or phone)." : "",
          "Certificate " + r.cert_id + " issued. Checks passed: nothing left on re-scan, no orphaned orders or tickets, order totals unchanged."].filter(Boolean) });
    } catch (e) {
      sessionStorage.removeItem(BEFORE_KEY);
      setResult({ tone: "bad", title: "Erasure did not complete, and nothing was changed", body: [e.message] });
    }
    setWorking(false); rescan(); loadRest();
  };
  const verify = async id => {
    try {
      const v = await api("/gov/api/certificates/" + id + "/verify");
      const good = v.valid && v.ledger_ok && v.ledger_anchored;
      setChecks(c => ({ ...c, [id]: { good, text: good ? "Signature valid, log intact, certificate tied to the log"
        : "Check failed: signature " + (v.valid ? "ok" : "BAD") + ", log " + (v.ledger_ok ? "ok" : "BROKEN") + ", anchored " + (v.ledger_anchored ? "yes" : "NO") } }));
    } catch (e) { setChecks(c => ({ ...c, [id]: { good: false, text: e.message } })); }
  };

  if (error && !lin) return <Notice tone="bad" role="alert">Could not load this page: {error}</Notice>;
  if (!lin || !hist || !scan) return <p className="muted"><Spinner /> Loading…</p>;
  const holding = lin.summary.filter(r => r.found > 0 && r.action !== "retain");
  const kept = lin.summary.filter(r => r.found > 0 && r.action === "retain");
  const done = hist.some(r => r.status === "completed");
  return (
    <div className="stack">
      <div>
        <h2>Data and deletion</h2>
        <p className="muted">This shows every place the shop stores details about one person, and lets that person ask for them to be deleted. The scan reads the real files each time.</p>
      </div>

      {result && <Notice tone={result.tone} role="status"><button className="x" onClick={() => setResult(null)} aria-label="Dismiss">×</button>
        <strong>{result.title}</strong>{result.body.map((b, i) => <div key={i}>{b}</div>)}</Notice>}

      <Card title="Where this person's data lives" aside={
        <div className="row tight">
          <button className="btn ghost" onClick={rescan}>Re-scan now</button>
          <label className="check"><input type="checkbox" checked={live} onChange={e => setLive(e.target.checked)} /> Live (every 5 s)</label>
          <span className="muted">Last scan {stamp}</span>
        </div>}>
        <div className="tiles">
          <Tile value={lin.summary.length} label="places searched" />
          <Tile value={holding.length} tone={holding.length ? "bad" : "ok"} label="still hold this person's data" />
          <Tile value={kept.length} label="kept on purpose" />
        </div>
        <LineageMap summary={lin.summary} before={before} />
        <Legend />
        <Details summary="Show as a table">
          <Table caption="Places searched" head={["Place", "Where exactly", "Records found", "What erasure does"]}
            rows={lin.summary.map(r => [placeLabel(r.location), <code key="c">{r.location}</code>, r.found === 0 ? "none" : r.found, ACTION_LABELS[r.action] || r.action])} />
        </Details>
        {lin.possible_matches.length > 0 && <p className="muted">{lin.possible_matches.length} possible name-only matches are listed for a person to review and are never erased automatically.</p>}
      </Card>

      <Card title="Delete this person's data" tone={done ? "" : "danger"}>
        <p>Erasing removes or blanks the personal details in every place above. Order amounts and totals stay, so the shop's sales figures do not change.</p>
        <button className="btn danger" disabled={done || working || FIXTURES} onClick={() => setConfirming(true)}>
          {working ? <><Spinner /> Erasing…</> : done ? "Already erased" : "Erase " + USER + "'s data"}
        </button>
        {working && <Notice role="status"><Spinner /> All or nothing: scan, snapshot, apply, re-scan, check totals, sign. If any step fails, everything is put back.</Notice>}
      </Card>

      <Card title="Erasure history">
        {hist.length === 0 ? <p>No erasures yet.</p> : (
          <Table caption="Erasure history" head={["Request", "How started", "Status", "Finished", "Certificate", "Check"]}
            rows={hist.map(r => [r.request_id, r.trigger === "retention_expiry" ? "Retention period ended" : "Asked by the person", <Badge key="s" tone={r.status === "completed" ? "ok" : "warn"}>{r.status}</Badge>,
              r.completed_at ? niceTime(r.completed_at) : "-",
              r.cert_id ? <a key="a" href={"/gov/api/certificates/" + r.cert_id + ".html"} target="_blank" rel="noreferrer">{r.cert_id}</a> : "-",
              r.cert_id ? <span key="v"><button className="btn ghost small" onClick={() => verify(r.cert_id)}>Verify</button>{" "}
                {checks[r.cert_id] && <span className={checks[r.cert_id].good ? "ok" : "bad"} role="status">{checks[r.cert_id].text}</span>}</span> : "-"])} />
        )}
      </Card>

      <Card title="Exported file check">
        {scan.exists ? (
          <p><code>{scan.location}</code>: {scan.total_rows} rows. <strong>{scan.rows_without_pii} rows are blanked</strong> (people who were erased). The other {scan.rows_with_pii} rows belong to customers who have not asked for erasure, so they are kept. Fields checked: {scan.pii_fields.join(", ")}.</p>
        ) : <p className="muted">The export file was not found.</p>}
      </Card>

      {confirming && (
        <Modal title={"Erase all personal data for " + USER + "?"} onClose={() => setConfirming(false)}
          actions={<><button className="btn ghost" onClick={() => setConfirming(false)}>Cancel</button><button className="btn danger" onClick={erase}>Yes, erase</button></>}>
          <p>This will change {holding.length} places ({holding.reduce((a, r) => a + r.found, 0)} records):</p>
          <ul>{holding.map(r => <li key={r.location}>{placeLabel(r.location)}: {ACTION_LABELS[r.action] || r.action} ({r.found})</li>)}</ul>
          {kept.length > 0 && <p className="muted">Kept on purpose: {kept.map(r => placeLabel(r.location)).join(", ")} (IDs only).</p>}
          <p className="muted">If anything fails part-way, everything is restored and no certificate is issued.</p>
        </Modal>
      )}
    </div>
  );
}
