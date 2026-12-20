import React, { useCallback, useEffect, useState } from "react";
import { FIXTURES, USER, api, getActiveUser } from "./api.js";
import { fieldLabel, niceTime, RULE_HELP, SEVERITY } from "./labels.js";
import { Badge, Card, Details, Icon, Notice, Spinner, Table } from "./ui.jsx";

const LANGS = [
  ["en", "EN"],
  ["hi", "हिन्दी"],
  ["kn", "ಕನ್ನಡ"],
];

const SEV_TONE = { high: "bad", medium: "warn", med: "warn", low: "info" };

export default function Incidents({ session }) {
  const activeUser = getActiveUser(session) || USER;
  const isOperator = !session || session.role === "operator";
  const [list, setList] = useState(null);
  const [err, setErr] = useState(null);
  const [alerts, setAlerts] = useState({});
  const [alertLang, setAlertLang] = useState({});
  const [drafts, setDrafts] = useState({});
  const [loadingId, setLoadingId] = useState(null);
  const [simulating, setSimulating] = useState(false);
  const [msg, setMsg] = useState(null);
  const [copiedKey, setCopiedKey] = useState(null);

  const load = useCallback(() => {
    setErr(null);
    api("/gov/api/incidents")
      .then(d => setList(d.incidents || []))
      .catch(e => setErr(e.message));
  }, []);

  useEffect(load, [load]);

  async function simulateBulkExport() {
    setSimulating(true);
    setMsg(null);
    try {
      const r = await fetch("/api/admin/export?table=users", {
        headers: { "X-Actor": "staff_9" },
      });
      if (r.ok || r.status === 403) {
        setMsg({
          tone: "warn",
          text: "Sandbox bulk export invoked as staff_9 (HTTP " + r.status + "). Incident rules evaluated against live access logs.",
        });
        load();
      } else {
        setMsg({ tone: "bad", text: "Export simulation returned HTTP " + r.status });
      }
    } catch (e) {
      setMsg({ tone: "bad", text: "Simulation failed: " + e.message });
    } finally {
      setSimulating(false);
    }
  }

  async function showAlert(inc, langCode) {
    const key = "alert:" + inc.id;
    setAlertLang(prev => ({ ...prev, [inc.id]: langCode }));
    if (alerts[inc.id] && alerts[inc.id][langCode]) return;
    setLoadingId(key);
    try {
      const d = await api("/gov/api/incidents/" + inc.id + "/alerts?lang=" + langCode + "&user=" + activeUser);
      const bundle = typeof d === "string"
        ? { [langCode]: d }
        : {
            ...(alerts[inc.id] || {}),
            ...(d.en ? { en: d.en } : {}),
            ...(d.hi ? { hi: d.hi } : {}),
            ...(d.kn ? { kn: d.kn } : {}),
            ...(d.text && !d[langCode] ? { [langCode]: d.text } : {}),
          };
      if (Object.keys(bundle).length === 0) bundle[langCode] = JSON.stringify(d, null, 2);
      setAlerts(prev => ({ ...prev, [inc.id]: bundle }));
    } catch (e) {
      setAlerts(prev => ({ ...prev, [inc.id]: { ...(prev[inc.id] || {}), [langCode]: "Error: " + e.message } }));
    } finally {
      setLoadingId(null);
    }
  }

  async function showDraft(inc) {
    const key = "draft:" + inc.id;
    setLoadingId(key);
    try {
      const d = await api("/gov/api/incidents/" + inc.id + "/regulator-draft");
      setDrafts(prev => ({
        ...prev,
        [inc.id]: typeof d === "string" ? d : d.markdown || JSON.stringify(d, null, 2),
      }));
    } catch (e) {
      setDrafts(prev => ({ ...prev, [inc.id]: "Error: " + e.message }));
    } finally {
      setLoadingId(null);
    }
  }

  async function copyText(key, value) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(prev => (prev === key ? null : prev)), 1400);
    } catch { /* clipboard unavailable */ }
  }

  if (err) {
    return <Notice tone="bad" role="alert">Could not load incidents: {err}</Notice>;
  }
  if (!list) {
    return <p className="row muted"><Spinner /> Loading incident detections…</p>;
  }

  return (
    <div className="stack">
      <div className="page-head">
        <div>
          <h1>{isOperator ? "Incident Triage" : "Privacy Alerts · " + activeUser}</h1>
          <p>Rule-scored access anomalies, principal alert previews (EN / HI / KN), and draft regulator notifications.</p>
        </div>
        <button type="button" className="btn" onClick={load}>
          <Icon name="refresh" size={14} /> Refresh
        </button>
      </div>

      {msg && (
        <Notice tone={msg.tone} role="status">
          {msg.text}
          <button type="button" className="x" aria-label="Dismiss" onClick={() => setMsg(null)}>×</button>
        </Notice>
      )}

      {list.length === 0 ? (
        <Card title="No open incidents">
          <p className="muted">All monitored API endpoints and access logs are currently within normal thresholds.</p>
          {isOperator && !FIXTURES && (
            <div className="sandbox-bar" style={{ marginTop: 14 }}>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: "var(--ink)" }}>
                  Live Sandbox Trigger
                </div>
                <div className="muted" style={{ fontSize: 12 }}>
                  Calls <code>GET /api/admin/export?table=users</code> as <code>staff_9</code> to trigger live breach rule evaluation.
                </div>
              </div>
              <button
                type="button"
                className="btn small danger"
                disabled={simulating}
                onClick={simulateBulkExport}
              >
                {simulating ? <Spinner /> : <Icon name="alert" size={13} />}
                Demo Trigger: Simulate staff_9 Bulk Export
              </button>
            </div>
          )}
        </Card>
      ) : (
        list.map(i => {
          const rules = i.rules_fired || [];
          const scoreTotal = rules.reduce((sum, r) => sum + (Number(r.score) || 0), 0);
          const pct = Math.min(100, Math.round((scoreTotal / 50) * 100));
          const activeLang = alertLang[i.id] || "en";
          const alertBundle = alerts[i.id];
          const alertText = alertBundle && (alertBundle[activeLang] || alertBundle.en);
          const draftText = drafts[i.id];

          return (
            <Card
              key={i.id}
              tone={i.severity === "high" ? "danger" : undefined}
              title={<span className="mono">{i.id}</span>}
              subtitle={`${i.actor} invoked ${i.endpoint} · ${i.people_count} customer records · Detected ${niceTime(i.detected_at)}`}
              aside={
                <div className="row">
                  <Badge tone={SEV_TONE[i.severity] || "neutral"}>
                    {(SEVERITY[i.severity] || i.severity) + " severity"}
                  </Badge>
                  <Badge tone="neutral">Board due: {niceTime(i.board_report_due)}</Badge>
                </div>
              }
            >
              <div>
                <div className="row" style={{ justifyContent: "space-between", fontSize: 12.5, marginBottom: 6 }}>
                  <span style={{ fontWeight: 600 }}>Anomaly Rule Score</span>
                  <span className="mono num">{scoreTotal} / 50 trigger threshold</span>
                </div>
                <div className="meter-track">
                  <div className={"meter-fill " + (scoreTotal >= 50 ? "bad" : "")} style={{ width: pct + "%" }} />
                </div>
              </div>

              <Details summary={"Triggered detection rules (" + rules.length + ")"}>
                <div style={{ marginTop: 8 }}>
                  <Table
                    caption={"Rules fired for " + i.id}
                    head={["Rule", "Weight", "Observation", "Definition"]}
                    rows={rules.map(r => [
                      <span className="mono" style={{ fontWeight: 600 }}>{r.rule}</span>,
                      <span className="mono num">+{r.score}</span>,
                      r.why,
                      <span className="muted">{RULE_HELP[r.rule] || "-"}</span>,
                    ])}
                  />
                </div>
              </Details>

              <div style={{ marginTop: 12 }}>
                <div className="muted" style={{ fontSize: 12, marginBottom: 4 }}>Exposed personal data attributes</div>
                <div className="chips">
                  {(i.fields || []).map(f => <span className="chip" key={f}>{fieldLabel(f)}</span>)}
                </div>
              </div>

              <div className="row" style={{ marginTop: 14 }}>
                <button
                  type="button"
                  className="btn small"
                  disabled={loadingId === "alert:" + i.id}
                  onClick={() => showAlert(i, activeLang)}
                >
                  {loadingId === "alert:" + i.id ? <Spinner /> : <Icon name="alert" size={13} />}
                  Preview Principal Alert ({activeUser})
                </button>
                <button
                  type="button"
                  className="btn small"
                  disabled={loadingId === "draft:" + i.id}
                  onClick={() => showDraft(i)}
                >
                  {loadingId === "draft:" + i.id ? <Spinner /> : <Icon name="external" size={13} />}
                  Prepare Regulator Draft
                </button>
              </div>

              {alertBundle && (
                <div style={{ marginTop: 14 }}>
                  <div className="row" style={{ justifyContent: "space-between", marginBottom: 4 }}>
                    <div className="row">
                      <span style={{ fontSize: 12.5, fontWeight: 600 }}>Principal Notice Draft</span>
                      <div className="seg" role="group" aria-label="Alert preview language">
                        {LANGS.map(([code, label]) => (
                          <button
                            key={code}
                            type="button"
                            className={activeLang === code ? "on" : ""}
                            onClick={() => showAlert(i, code)}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>
                    {alertText && (
                      <button
                        type="button"
                        className="btn small"
                        onClick={() => copyText("alert:" + i.id, alertText)}
                      >
                        <Icon name={copiedKey === "alert:" + i.id ? "check" : "copy"} size={12} />
                        {copiedKey === "alert:" + i.id ? "Copied" : "Copy"}
                      </button>
                    )}
                  </div>
                  <pre>{alertText}</pre>
                </div>
              )}

              {draftText && (
                <div style={{ marginTop: 14 }}>
                  <div className="row" style={{ justifyContent: "space-between", marginBottom: 4 }}>
                    <span style={{ fontSize: 12.5, fontWeight: 600 }}>Regulator Report Draft (Markdown)</span>
                    <button
                      type="button"
                      className="btn small"
                      onClick={() => copyText("draft:" + i.id, draftText)}
                    >
                      <Icon name={copiedKey === "draft:" + i.id ? "check" : "copy"} size={12} />
                      {copiedKey === "draft:" + i.id ? "Copied" : "Copy Markdown"}
                    </button>
                  </div>
                  <pre>{draftText}</pre>
                </div>
              )}
            </Card>
          );
        })
      )}
    </div>
  );
}
