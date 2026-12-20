import React, { useEffect, useState } from "react";
import { api, USER } from "./api.js";
import { fieldLabel, niceTime, RULE_HELP, SEVERITY } from "./labels.js";
import { Badge, Card, Details, Notice, Spinner, Table } from "./ui.jsx";

const LANGS = [["en", "English"], ["hi", "हिन्दी"], ["kn", "ಕನ್ನಡ"]];
const SEV_TONE = { high: "bad", medium: "warn", low: "neutral" };

function Incident({ i }) {
  const [lang, setLang] = useState("en");
  const [alert, setAlert] = useState(null);
  const [draft, setDraft] = useState(null);
  const [err, setErr] = useState(null);
  useEffect(() => {
    let live = true;
    api("/gov/api/incidents/" + i.id + "/alerts?lang=" + lang + "&user=" + USER)
      .then(a => { if (live) setAlert(typeof a === "string" ? a : (a[lang] || a.text || JSON.stringify(a))); })
      .catch(e => { if (live) setAlert("Could not load the alert: " + e.message); });
    return () => { live = false; };
  }, [i.id, lang]);
  const showDraft = async () => { try { const r = await api("/gov/api/incidents/" + i.id + "/regulator-draft"); setDraft(r); setErr(null); } catch (e) { setErr(e.message); } };
  const total = i.rules_fired.reduce((a, r) => a + r.score, 0);
  return (
    <Card title={"Possible data leak " + i.id} aside={<Badge tone={SEV_TONE[i.severity] || "neutral"}>{(SEVERITY[i.severity] || i.severity) + " severity"}</Badge>}>
      <p className="lead"><strong>{i.actor}</strong> used <code>{i.endpoint}</code> and received the records of <strong>{i.people_count} people</strong>.
        Detected {niceTime(i.detected_at)}. The detailed report to the regulator is due by <strong>{niceTime(i.board_report_due)}</strong>.</p>

      <h4>Why it was flagged</h4>
      <p className="muted">An incident opens when the points below add up to 50 or more. This one scored {total}.</p>
      <Table head={["Check", "Points", "What it means here"]} rows={i.rules_fired.map(r => [RULE_HELP[r.rule] || r.rule, r.score, r.why])} />

      <h4>What was exposed</h4>
      <div className="chips">{i.fields.map(f => <span className="chip" key={f}>{fieldLabel(f)}</span>)}</div>

      <h4>Message to an affected person</h4>
      <p className="muted">A draft only. Nothing is sent. Preview for {USER}:</p>
      <div className="seg" role="tablist" aria-label="Alert language">
        {LANGS.map(([k, name]) => <button key={k} role="tab" aria-selected={lang === k} className={lang === k ? "on" : ""} onClick={() => setLang(k)}>{name}</button>)}
      </div>
      <pre lang={lang}>{alert === null ? "Loading…" : alert}</pre>

      <div className="row">
        <button className="btn ghost" onClick={showDraft}>Show regulator report draft</button>
      </div>
      {err && <Notice tone="bad" role="alert">{err}</Notice>}
      {draft && (
        <Details summary="Regulator report draft (guidance, needs human review)">
          <pre>{draft.markdown || JSON.stringify(draft, null, 1)}</pre>
        </Details>
      )}
    </Card>
  );
}

export default function Incidents() {
  const [d, setD] = useState(null);
  const [error, setError] = useState(null);
  useEffect(() => { api("/gov/api/incidents").then(setD).catch(e => setError(e.message)); }, []);
  if (error) return <Notice tone="bad" role="alert">Could not load this page: {error}</Notice>;
  if (!d) return <p className="muted"><Spinner /> Loading…</p>;
  return (
    <div className="stack">
      <div><h2>Incidents</h2><p className="muted">Possible data leaks the system noticed. Each shows who did what, how many people, and a draft message for them.</p></div>
      {d.incidents.length === 0 ? <Notice tone="ok">No incidents. Nothing unusual has been noticed.</Notice> : d.incidents.map(i => <Incident key={i.id} i={i} />)}
    </div>
  );
}
