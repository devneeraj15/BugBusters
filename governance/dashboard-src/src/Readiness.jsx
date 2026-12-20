import React, { useCallback, useEffect, useState } from "react";
import { api, FIXTURES } from "./api.js";
import { Badge, Card, Notice, Spinner, Tile } from "./ui.jsx";

const STATUS = { built: ["ok", "Built"], partial: ["warn", "Partly built"], gap: ["bad", "Gap"], not_applicable: ["neutral", "Does not apply"] };
const FILTERS = [["all", "All"], ["todo", "Needs work"], ["built", "Built"], ["not_applicable", "Does not apply"]];
const pretty = iso => new Date(iso + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

export default function Readiness() {
  const [d, setD] = useState(null);
  const [err, setErr] = useState(null);
  const [asOf, setAsOf] = useState("");
  const [filter, setFilter] = useState("all");
  const load = useCallback(async v => {
    try { setD(await api("/gov/api/dpdp-readiness" + (v ? "?as_of=" + v : ""))); setErr(null); } catch (e) { setErr(e.message); }
  }, []);
  useEffect(() => { load(""); }, [load]);
  const pick = v => { setAsOf(v); load(v); };

  if (err && !d) return <Notice tone="bad" role="alert">Could not load this page: {err}</Notice>;
  if (!d) return <p className="muted"><Spinner /> Loading…</p>;
  const shown = d.rules.filter(r => filter === "all" || (filter === "todo" ? r.status === "gap" || r.status === "partial" : r.status === filter));
  const todo = (d.counts.gap || 0) + (d.counts.partial || 0);
  return (
    <div className="stack">
      <div>
        <h2>DPDP readiness</h2>
        <p className="muted">India's Digital Personal Data Protection Rules, 2025 start binding the shop's own duties on a fixed date. This page shows what is already built, what is partly built and what is still missing, so the shop can prepare before then.</p>
      </div>

      <Card title="Countdown" aside={d.as_of !== new Date().toISOString().slice(0, 10) && <Badge tone="info">Showing {pretty(d.as_of)}</Badge>}>
        <div className="countdown">
          <div className="big" aria-live="polite">{d.deadline_passed ? "In force" : d.days_left}</div>
          <div>
            <strong>{d.deadline_passed ? "The shop's duties have started" : "days until " + pretty(d.deadline)}</strong>
            <div className="muted">{d.deadline_passed ? "Rules 3, 5 to 16, 22 and 23 apply from " + pretty(d.deadline) + "." : "That is when Rules 3, 5 to 16, 22 and 23 start to apply."}</div>
          </div>
        </div>
        <ol className="timeline">
          {d.timeline.map(t => (
            <li key={t.date} className={t.in_force ? "on" : ""}>
              <strong>{pretty(t.date)}</strong> <Badge tone={t.in_force ? "ok" : "neutral"}>{t.in_force ? "in force" : "not yet"}</Badge>
              <div className="muted">{t.what}</div>
            </li>
          ))}
        </ol>
        <div className="row tight">
          <label htmlFor="asof">Check how ready we are on</label>
          <input id="asof" type="date" value={asOf || d.as_of} disabled={FIXTURES} onChange={e => e.target.value && pick(e.target.value)} />
          <button className="btn ghost small" disabled={FIXTURES} onClick={() => pick(d.deadline)}>Jump to {pretty(d.deadline)}</button>
          <button className="btn ghost small" disabled={FIXTURES || !asOf} onClick={() => pick("")}>Back to today</button>
        </div>
        <p className="muted">{d.date_note}</p>
      </Card>

      <div className="tiles">
        <Tile value={d.counts.built || 0} tone="ok" label="built" />
        <Tile value={d.counts.partial || 0} label="partly built" />
        <Tile value={d.counts.gap || 0} tone={d.counts.gap ? "bad" : "ok"} label="gaps" />
        <Tile value={d.counts.not_applicable || 0} label="do not apply to a shop" />
      </div>
      {todo > 0 && <Notice tone="warn"><strong>{todo} rules {d.deadline_passed ? "still need work." : "need work before " + pretty(d.deadline) + "."}</strong> Each one below says what is missing and what the shop has to do.</Notice>}

      <div className="seg" role="tablist" aria-label="Filter rules">
        {FILTERS.map(([k, name]) => <button key={k} role="tab" aria-selected={filter === k} className={filter === k ? "on" : ""} onClick={() => setFilter(k)}>{name}</button>)}
      </div>

      <div className="rules">
        {shown.map(r => {
          const [tone, text] = STATUS[r.status];
          return (
            <section className={"rule " + r.status} key={r.rule} aria-label={"Rule " + r.rule}>
              <header>
                <h3>Rule {r.rule}: {r.title}</h3>
                <span><Badge tone={tone}>{text}</Badge> <Badge tone={r.in_force ? "ok" : "neutral"}>{r.in_force ? "in force" : "from " + pretty(r.in_force_from)}</Badge></span>
              </header>
              {r.build && <p><strong>What the app does.</strong> {r.build}</p>}
              {r.gap && <p><strong>{r.status === "not_applicable" ? "Why it does not apply." : "What is missing."}</strong> {r.gap}</p>}
              {r.status !== "not_applicable" && <p><strong>What the shop must do.</strong> {r.action}</p>}
            </section>
          );
        })}
      </div>
      <p className="muted">{d.not_covered} Source: {d.source}</p>
      {FIXTURES && <Notice>You are looking at sample data. The date picker needs the live server.</Notice>}
    </div>
  );
}
