import React, { useCallback, useEffect, useRef, useState } from "react";
import { api, post, USER, FIXTURES } from "./api.js";
import { ACTION_LABELS, placeLabel, niceTime, sinkOf, sortBySink, SINKS } from "./labels.js";
import LineageMap, { Legend } from "./LineageMap.jsx";
import { Badge, Card, Details, Modal, Notice, Spinner, Table, Tile } from "./ui.jsx";

const BEFORE_KEY = "cm_before_" + USER;
const readBefore = () => { try { return JSON.parse(sessionStorage.getItem(BEFORE_KEY) || "null"); } catch { return null; } };
const LANGS = [["en", "English"], ["hi", "हिन्दी"], ["kn", "ಕನ್ನಡ"]];
const secs = ms => (ms < 950 ? "under 1 second" : (ms / 1000).toFixed(1) + " seconds");
const duration = r => {
  if (!r.completed_at || !r.requested_at) return "-";
  const d = (new Date(r.completed_at) - new Date(r.requested_at)) / 1000;
  return d < 1 ? "under 1 s" : Math.round(d) + " s";
};

// Per sink group: is anything still holding data, kept on purpose, or waiting for a confirmation?
function sinkStatus(rows, before, vendor) {
  return SINKS.map(name => {
    const mine = rows.filter(r => sinkOf(r.location) === name);
    if (!mine.length) return null;
    const holds = mine.filter(r => r.found > 0 && r.action !== "retain").length;
    const kept = mine.filter(r => r.found > 0 && r.action === "retain").length;
    const cleared = mine.filter(r => r.found === 0 && before && before[r.location] > 0).length;
    let tone = "neutral", text = "nothing found";
    if (holds) { tone = "warn"; text = holds + " still hold data"; }
    else if (cleared) { tone = "ok"; text = "cleared"; }
    else if (kept) { tone = "info"; text = "kept on purpose"; }
    if (name === "Third party" && vendor && vendor.status === "pending") { tone = "warn"; text = "waiting for confirmation"; }
    return { name, places: mine.length, tone, text };
  }).filter(Boolean);
}

function LockedStore({ st, onAdvance, onReset, onPurge, fixtures, msg }) {
  const r = st.rule_8_3;
  const badge = r.active ? (r.override === "on" ? "On (demo switch)" : "In force") : "Starts " + r.effective_from;
  return (
    <Card title="Locked store (DPDP Rule 8(3))" aside={<Badge tone={r.active ? "ok" : "neutral"}>{badge}</Badge>}>
      <p className="muted">From {r.effective_from} the Rules ask shops to keep the personal data and logs of each transaction for at least {r.min_days} days, then erase them. When this is on, an erasure request removes the data from every working system at once and seals a copy here (encrypted, key kept apart). Each item is deleted automatically on its own date. No screen or service can read it.</p>
      {st.holds.length === 0 ? <p>Nothing is locked for this person.</p> : (
        <Table caption="Locked items" head={["Sealed", "What", "Items left", "Deleted between", "Status", "Intact"]}
          rows={st.holds.map(h => [niceTime(h.sealed_at),
            Object.entries(h.categories).map(([k, n]) => n + (k === "db" ? " database rows" : " log lines")).join(", "),
            h.items_remaining + " of " + h.items_total,
            h.status === "purged" ? "all deleted " + h.purged_at : (h.next_delete_after || "-") + " to " + (h.last_delete_after || "-"),
            <Badge key="s" tone={h.status === "held" ? "warn" : "ok"}>{h.status === "held" ? "locked" : "deleted"}</Badge>,
            h.integrity_ok === null ? "-" : h.integrity_ok ? <Badge key="i" tone="ok">yes</Badge> : <Badge key="i" tone="bad">NO</Badge>])} />
      )}
      <div className="row tight">
        <button className="btn ghost small" disabled={fixtures} onClick={onPurge}>Run the deletion check now</button>
        <button className="btn ghost small" disabled={fixtures} onClick={onAdvance}>Demo: move the clock forward 400 days</button>
        <button className="btn ghost small" disabled={fixtures} onClick={onReset}>Demo: reset the clock</button>
      </div>
      {msg && <p role="status">{msg}</p>}
    </Card>
  );
}

export default function Data() {
  const [lin, setLin] = useState(null);
  const [hist, setHist] = useState(null);
  const [scan, setScan] = useState(null);
  const [hold, setHold] = useState(null);
  const [vendor, setVendor] = useState(null);
  const [holdSt, setHoldSt] = useState(null);
  const [holdMsg, setHoldMsg] = useState(null);
  const [error, setError] = useState(null);
  const [stamp, setStamp] = useState("");
  const [live, setLive] = useState(false);
  const [step, setStep] = useState(null);        // null | "review" | "code"
  const [code, setCode] = useState(null);        // the demo one-time code once requested
  const [typed, setTyped] = useState("");
  const [codeErr, setCodeErr] = useState(null);
  const [working, setWorking] = useState(false);
  const [result, setResult] = useState(null);
  const [outage, setOutage] = useState(false);
  const [checks, setChecks] = useState({});
  const [before, setBefore] = useState(readBefore());
  const [lang, setLang] = useState("en");
  const [summary, setSummary] = useState(null);
  const [retrying, setRetrying] = useState(false);
  const linRef = useRef(null);

  const rescan = useCallback(async () => {
    try {
      const [l, v, hs] = await Promise.all([api("/gov/api/lineage/" + USER), api("/gov/api/vendor/" + USER), api("/gov/api/hold/" + USER)]);
      linRef.current = l; setLin(l); setVendor(v); setHoldSt(hs); setBefore(readBefore()); setStamp(new Date().toLocaleTimeString()); setError(null);
    } catch (e) { setError(e.message); }
  }, []);
  const loadRest = useCallback(async () => {
    try {
      const [h, s, lh] = await Promise.all([api("/gov/api/erasure"), api("/gov/api/at-rest-scan"), api("/gov/api/legal-hold/" + USER)]);
      setHist(h.requests); setScan(s); setHold(lh);
    } catch (e) { setError(e.message); }
  }, []);
  useEffect(() => { rescan(); loadRest(); }, [rescan, loadRest]);
  useEffect(() => {
    if (!live) return undefined;
    const id = setInterval(() => { if (!document.hidden) rescan(); }, 5000);
    return () => clearInterval(id);
  }, [live, rescan]);

  const done = !!hist && hist.some(r => r.status === "completed");
  const doneReq = hist && hist.find(r => r.status === "completed");
  useEffect(() => {
    if (!doneReq) { setSummary(null); return; }
    let on = true;
    api("/gov/api/erasure/" + doneReq.request_id + "/summary?lang=" + lang).then(s => { if (on) setSummary(s.text); }).catch(e => { if (on) setSummary("Could not load the summary: " + e.message); });
    return () => { on = false; };
  }, [doneReq && doneReq.request_id, lang, vendor && vendor.status]);   // eslint-disable-line react-hooks/exhaustive-deps

  const startReview = () => { setStep("review"); setCode(null); setTyped(""); setCodeErr(null); };
  const requestCode = async () => {
    try { setCode(await post("/gov/api/otp/request", { user_id: USER })); setStep("code"); setCodeErr(null); }
    catch (e) { setCodeErr(e.message); }
  };
  const toggle83 = async on => {
    try {
      const st = await post("/gov/api/demo/rule-8-3", { mode: on ? "on" : "auto", verified_by: "demo_pin" });
      setHoldSt(h => ({ ...h, rule_8_3: st }));
    } catch (e) { setError(e.message); }
  };
  const holdAction = async (path, body, okText) => {
    try {
      const r = await post(path, { ...body, verified_by: "demo_pin" });
      setHoldMsg(okText(r)); rescan(); loadRest();
    } catch (e) { setHoldMsg("Could not do that: " + e.message); }
  };
  const toggleOutage = async on => {
    setOutage(on);
    try { await post("/gov/api/demo/vendor-fault", { fail_next: on ? 1 : 0, verified_by: "demo_pin" }); } catch (e) { setError(e.message); setOutage(false); }
  };

  const erase = async () => {
    setWorking(true); setResult(null); setCodeErr(null);
    const rows = linRef.current.summary;
    sessionStorage.setItem(BEFORE_KEY, JSON.stringify(Object.fromEntries(rows.map(r => [r.location, r.found]))));
    try {
      const r = await post("/gov/api/erasure/" + USER, { trigger: "on_demand", dry_run: false, otp: typed });
      setStep(null); setOutage(false);
      const changed = rows.filter(x => x.found > 0 && x.action !== "retain" && x.layer !== "third_party");
      const n = changed.reduce((a, x) => a + x.found, 0);
      const hd = r.hold;
      const kept = rows.filter(x => x.found > 0 && x.action === "retain").reduce((a, x) => a + x.found, 0);
      setResult({ tone: "ok", title: "Done in " + secs(r.duration_ms) + ". " + n + " records " + (hd ? "removed from every working system" : "erased") + " in " + changed.length + " places.",
        body: [hd ? hd.items + " of them hold personal details that the DPDP Rules ask to keep for a year (Rule 8(3)). They are sealed in a locked store and deleted automatically between " + hd.first_delete_after + " and " + hd.last_delete_after + "." : "",
          kept ? kept + " traffic-log line was kept on purpose (it holds only IDs, no name or phone)." : "",
          "Certificate " + r.cert_id + " issued. Checks passed: nothing left in any working system on re-scan, no orphaned orders or tickets, order totals unchanged."].filter(Boolean) });
    } catch (e) {
      sessionStorage.removeItem(BEFORE_KEY);
      if (e.status === 403) setCodeErr("That code was not accepted. Request a new one.");
      else { setStep(null); setResult({ tone: "bad", title: "Erasure did not complete, and nothing was changed", body: [e.message] }); }
    }
    setWorking(false); rescan(); loadRest();
  };
  const retryVendor = async () => {
    setRetrying(true);
    try { setVendor(await post("/gov/api/erasure/" + USER + "/vendor-retry", { verified_by: "demo_pin" })); } catch (e) { setError(e.message); }
    setRetrying(false); rescan(); loadRest();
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
  if (!lin || !hist || !scan || !hold || !vendor || !holdSt) return <p className="muted"><Spinner /> Loading…</p>;
  const rows = sortBySink(lin.summary);
  const holding = rows.filter(r => r.found > 0 && r.action !== "retain");
  const kept = rows.filter(r => r.found > 0 && r.action === "retain");
  const pending = vendor.status === "pending";
  const sinks = sinkStatus(rows, done ? before : null, vendor);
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
        <div className="sinks" aria-label="Status by kind of place">
          {sinks.map(s => (
            <div className={"sink " + s.tone} key={s.name}><b>{s.name}</b><span>{s.places} {s.places === 1 ? "place" : "places"}</span><em>{s.text}</em></div>
          ))}
        </div>
        <div className="tiles">
          <Tile value={rows.length} label="places searched" />
          <Tile value={holding.length} tone={holding.length ? "bad" : "ok"} label="still hold this person's data" />
          <Tile value={kept.length} label="kept on purpose" />
        </div>
        <LineageMap summary={rows} before={done ? before : null} />
        <Legend />
        <Details summary="Show as a table">
          <Table caption="Places searched" head={["Kind", "Place", "Where exactly", "Records found", "What erasure does"]}
            rows={rows.map(r => [sinkOf(r.location), placeLabel(r.location), <code key="c">{r.location}</code>, r.found === 0 ? "none" : r.found, ACTION_LABELS[r.action] || r.action])} />
        </Details>
        {lin.possible_matches.length > 0 && <p className="muted">{lin.possible_matches.length} possible name-only matches are listed for a person to review and are never erased automatically.</p>}
      </Card>

      <Card title="Delete this person's data" tone={done ? "" : "danger"}>
        <p>Erasing removes or blanks the personal details in every place above. Order amounts and totals stay, so the shop's sales figures do not change.</p>
        <p className="muted"><strong>How long:</strong> the target is under 60 seconds for all places. On this demo it usually takes a few seconds or less. The exact time is shown when it finishes.</p>
        {!done && (
          <label className="check demo-ctl"><input type="checkbox" checked={holdSt.rule_8_3.override === "on"} onChange={e => toggle83(e.target.checked)} disabled={FIXTURES} />
            {" "}Demo control: apply DPDP Rule 8(3) now, as it will from {holdSt.rule_8_3.effective_from} (details are locked for a year instead of erased at once)</label>
        )}
        {!done && (
          <label className="check demo-ctl"><input type="checkbox" checked={outage} onChange={e => toggleOutage(e.target.checked)} disabled={FIXTURES} />
            {" "}Demo control: make the SMS provider fail once (to show the retry step)</label>
        )}
        <div className="row">
          <button className="btn danger" disabled={done || working || FIXTURES} onClick={startReview}>
            {working ? <><Spinner /> Erasing…</> : done ? "Already erased" : "Erase " + USER + "'s data"}
          </button>
        </div>
        {working && <Notice role="status"><Spinner /> All or nothing for the shop's own places: scan, snapshot, apply, re-scan, check totals, sign. If any step fails, everything is put back. Then the SMS provider is asked to delete its copy.</Notice>}
      </Card>

      {(done || pending) && (
        <Card title="Did every place confirm?" tone={pending ? "warnbox" : ""}>
          <ul className="gate">
            <li><Badge tone="ok">Confirmed</Badge> The shop's own places: re-scan found nothing left, and a signed certificate was issued.</li>
            <li>
              {vendor.status === "acknowledged" && <><Badge tone="ok">Confirmed</Badge> SMS provider (mock): it acknowledged the deletion.</>}
              {vendor.status === "none" && <><Badge>Not needed</Badge> SMS provider (mock): this person's number was never shared with it.</>}
              {pending && <><Badge tone="warn">Pending acknowledgement</Badge> SMS provider (mock): it answered "503 Service Unavailable". This was attempt {vendor.attempts}. The other places were not held up.</>}
            </li>
          </ul>
          {pending && (
            <>
              <p className="muted">In a full system a retry queue would try again after 2, 4, 8 … seconds. Here the queue is simulated: the next automatic try would be at {niceTime(vendor.next_retry_at)}. You can retry now.</p>
              <button className="btn primary" onClick={retryVendor} disabled={retrying}>{retrying ? <><Spinner /> Retrying…</> : "Retry now"}</button>
            </>
          )}
        </Card>
      )}

      {done && summary !== null && (
        <Card title="Message to the customer, in plain words">
          <div className="seg" role="tablist" aria-label="Message language">
            {LANGS.map(([k, name]) => <button key={k} role="tab" aria-selected={lang === k} className={lang === k ? "on" : ""} onClick={() => setLang(k)}>{name}</button>)}
          </div>
          <pre lang={lang}>{summary}</pre>
          <p className="muted">Draft only; nothing is sent. The Hindi and Kannada text is a first draft that needs a fluent reviewer.</p>
        </Card>
      )}

      <LockedStore st={holdSt} fixtures={FIXTURES} msg={holdMsg}
        onAdvance={() => holdAction("/gov/api/clock", { advance_days: 400 }, r => "Demo clock moved forward to " + String(r.sim_now).slice(0, 10) + ". Now run the deletion check.")}
        onReset={() => holdAction("/gov/api/clock", { reset: true }, () => "Demo clock set back to real time.")}
        onPurge={() => holdAction("/gov/api/hold/purge", {}, r => r.purged_items + " sealed items deleted as of " + r.as_of + ".")} />

      <Card title="Kept for tax and accounting records">
        <p className="muted">{hold.basis}</p>
        <div className="tiles">
          <Tile value={hold.count} label="orders kept" />
          <Tile value={"₹" + hold.total.toLocaleString("en-IN")} label="total order value" />
          <Tile value={hold.years + " years"} label="kept from each order date" />
        </div>
        {hold.logs && <p className="muted"><strong>Logs.</strong> {hold.logs.text}</p>}
        {hold.orders.length > 0 && (
          <Details summary={"Show the " + hold.count + " kept orders"}>
            <p className="muted">Order records carry no name, phone or address after erasure. Before erasure these rows still show the delivery details elsewhere.</p>
            <Table caption="Orders kept" head={["Order", "Item", "Amount", "Status", "Order date", "GST minimum", "Kept until", "DPDP Rule 8(3): personal details until"]}
              rows={hold.orders.map(o => [o.id, o.item, "₹" + (o.amount ?? 0).toLocaleString("en-IN"), o.status, niceTime(o.created_at).slice(0, 10), o.gst_minimum_until || "-", o.keep_until || "-", o.rule_8_3_personal_data_until || "-"])} />
          </Details>
        )}
      </Card>

      <Card title="Erasure history">
        {hist.length === 0 ? <p>No erasures yet.</p> : (
          <Table caption="Erasure history" head={["Request", "How started", "Status", "Took", "SMS provider", "Certificate", "Check"]}
            rows={hist.map(r => [r.request_id, r.trigger === "retention_expiry" ? "Retention period ended" : "Asked by the person",
              <Badge key="s" tone={r.status === "completed" ? "ok" : "warn"}>{r.status}</Badge>, duration(r),
              r.vendor_status === "pending" ? <Badge key="v" tone="warn">pending</Badge> : (r.vendor_status || "-"),
              r.cert_id ? <a key="a" href={"/gov/api/certificates/" + r.cert_id + ".html"} target="_blank" rel="noreferrer">{r.cert_id}</a> : "-",
              r.cert_id ? <span key="k"><button className="btn ghost small" onClick={() => verify(r.cert_id)}>Verify</button>{" "}
                {checks[r.cert_id] && <span className={checks[r.cert_id].good ? "ok" : "bad"} role="status">{checks[r.cert_id].text}</span>}</span> : "-"])} />
        )}
      </Card>

      <Card title="Exported file check">
        {scan.exists ? (
          <p><code>{scan.location}</code>: {scan.total_rows} rows. <strong>{scan.rows_without_pii} rows are blanked</strong> (people who were erased). The other {scan.rows_with_pii} rows belong to customers who have not asked for erasure, so they are kept. Fields checked: {scan.pii_fields.join(", ")}.</p>
        ) : <p className="muted">The export file was not found.</p>}
      </Card>

      {step && (
        <Modal title={step === "review" ? "Erase all personal data for " + USER + "?" : "Confirm it is you"} onClose={() => { if (!working) setStep(null); }}
          actions={step === "review"
            ? <><button className="btn ghost" onClick={() => setStep(null)}>Cancel</button><button className="btn danger" onClick={requestCode}>Send me a one-time code</button></>
            : <><button className="btn ghost" onClick={() => setStep(null)} disabled={working}>Cancel</button>
                <button className="btn danger" onClick={erase} disabled={working || !/^\d{6}$/.test(typed)}>{working ? <><Spinner /> Erasing…</> : "Confirm and erase"}</button></>}>
          {step === "review" ? (
            <>
              <p>This will change {holding.length} places ({holding.reduce((a, r) => a + r.found, 0)} records):</p>
              <ul>{holding.map(r => <li key={r.location}>{placeLabel(r.location)}: {ACTION_LABELS[r.action] || r.action} ({r.found})</li>)}</ul>
              {kept.length > 0 && <p className="muted">Kept on purpose: {kept.map(r => placeLabel(r.location)).join(", ")} (IDs only). Order records stay for tax and accounting.</p>}
              {holdSt.rule_8_3.active && <Notice tone="warn"><strong>DPDP Rule 8(3) applies.</strong> The personal details in the shop database and the application log are removed from every working system now. A sealed copy is held for one year after each transaction, then deleted automatically. It is used for nothing else.</Notice>}
              <p className="muted">Expected time: under 60 seconds. If anything fails part-way, the shop's places are restored and no certificate is issued.</p>
              <p className="muted">Next you will be asked for a one-time code, so nobody else can erase this person's data by accident.</p>
              {codeErr && <p className="bad" role="alert">{codeErr}</p>}
            </>
          ) : (
            <>
              <Notice tone="warn">Demo mode: no SMS is sent, so the code is shown here: <strong className="code">{code && code.demo_code}</strong>. In real use it goes to the person's phone and is valid for 5 minutes.</Notice>
              <label htmlFor="otp">Enter the 6-digit code</label>
              <input id="otp" className="otp" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={typed}
                onChange={e => setTyped(e.target.value.replace(/\D/g, ""))} autoFocus />
              {codeErr && <p className="bad" role="alert">{codeErr}</p>}
              <button className="btn ghost small" onClick={() => { setTyped(""); requestCode(); }} disabled={working}>Send a new code</button>
            </>
          )}
        </Modal>
      )}
    </div>
  );
}
