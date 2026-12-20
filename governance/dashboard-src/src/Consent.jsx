import React, { useCallback, useEffect, useState } from "react";
import { api, post, USER, FIXTURES } from "./api.js";
import { fieldLabel, PURPOSES, eventLabel, blockReason, niceTime } from "./labels.js";
import { useT } from "./i18n.js";
import { Badge, Card, Details, Notice, Spinner, Table, Tile } from "./ui.jsx";

const TONE = { granted: "ok", withdrawn: "bad", not_recorded: "neutral" };

function whatNow(p) {
  if (!p.enforced_action) return "Recorded in the consent log. This shop app has nothing to switch off for this choice, so the record is the proof.";
  return p.state === "granted"
    ? "Promotional texts to this person are allowed."
    : "Promotional texts to this person are blocked until they choose Allow.";
}

function PurposeCard({ p, onChange, onTry }) {
  const { t, purposeName } = useT();
  const info = PURPOSES[p.purpose] || { does: "" };
  const on = p.state === "granted";
  const [busy, setBusy] = useState(false);
  const toggle = async () => {
    setBusy(true);
    try { await onChange(p, on ? "withdraw" : "grant"); } finally { setBusy(false); }
  };
  return (
    <Card title={purposeName(p.purpose)} aside={<Badge tone={TONE[p.state] || "neutral"}>{t(p.state) || p.state}</Badge>}>
      <p className="lead">{info.does}</p>
      <p className="muted">{t("controls")}: {p.enforced_action ? "the shop's marketing text sender. It is blocked when this is stopped and allowed when this is on." : "nothing yet, it is recorded only"}</p>
      <div className="chips" aria-label="Personal details involved">
        {p.fields.map(f => <span className="chip" key={f}>{fieldLabel(f)}</span>)}
      </div>
      <div className="row">
        <button className={"btn " + (on ? "ghost" : "primary")} onClick={toggle} disabled={busy} aria-pressed={on}>
          {busy ? <Spinner /> : null} {on ? t("stop") : t("allow")}
        </button>
        {p.enforced_action && <button className="btn ghost" onClick={() => onTry(p)}>{t("tryit")}</button>}
      </div>
      <Details summary="Technical details">
        <p className="muted">Purpose id <code>{p.purpose}</code>. Enforced action: <code>{p.enforced_action || "none"}</code>. {p.updated_at ? "Last changed " + niceTime(p.updated_at) + "." : "Not changed yet."}</p>
      </Details>
    </Card>
  );
}

function PrivacyNotice() {
  const [n, setN] = useState(null);
  useEffect(() => { api("/gov/api/notice").then(setN).catch(() => setN(false)); }, []);
  if (n === null) return null;
  if (n === false) return <Notice tone="warn">The privacy notice could not be loaded.</Notice>;
  return (
    <Card title="Privacy notice (draft)" aside={<Badge tone="info">Shaped on DPDP Rule 3</Badge>}>
      <p className="muted">{n.status}</p>
      <Details summary={n.title}>
        <Table caption="What we use and why" head={["Use", "Details involved", "Why", "Your choice"]}
          rows={n.purposes.map(p => [p.label, p.data.join(", "), p.why, p.optional ? "Optional: you can stop it" : "Needed to run the service"])} />
        <p><strong>Stopping a choice.</strong> {n.withdraw}</p>
        <p><strong>Your rights.</strong> {n.rights}</p>
        <p><strong>Questions and grievances.</strong> {n.grievance}</p>
        <p><strong>Complaints.</strong> {n.complaint}</p>
        <p><strong>What we keep by law.</strong> {n.kept_by_law}</p>
        <p className="muted">{n.other_languages}</p>
      </Details>
    </Card>
  );
}

export default function Consent() {
  const { t, lang } = useT();
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);   // what just happened, shown after Allow / Stop / test message
  const load = useCallback(async () => {
    try {
      const [c, v, l, m] = await Promise.all([
        api("/gov/api/consent/" + USER), api("/gov/api/ledger/verify"),
        api("/gov/api/ledger?subject=" + USER + "&limit=50"), api("/gov/api/minors"),
      ]);
      setData({ c, v, events: l.events, m }); setError(null);
    } catch (e) { setError(e.message); }
  }, []);
  useEffect(() => { load(); }, [load]);

  const change = async (p, action) => {
    try {
      await post("/gov/api/consent/" + USER, { purpose: p.purpose, action, actor: "data_principal", verified_by: "demo_pin" });
      const l = await api("/gov/api/ledger?subject=" + USER + "&limit=50");
      const last = l.events[l.events.length - 1];
      setResult({
        tone: action === "grant" ? "ok" : "warn", title: (action === "grant" ? "Allowed: " : "Stopped: ") + (PURPOSES[p.purpose]?.name || p.purpose),
        body: [whatNow({ ...p, state: action === "grant" ? "granted" : "withdrawn" }),
          last ? "Saved in the consent log as entry #" + last.seq + " at " + niceTime(last.ts) + ". You can undo this with one click." : ""].filter(Boolean),
      });
    } catch (e) { setResult({ tone: "bad", title: "That did not go through", body: [e.message] }); }
    load();
  };
  const tryIt = async p => {
    try {
      const r = await fetch("/api/marketing/send/" + USER, { method: "POST" });
      const body = await r.json().catch(() => ({}));
      if (r.ok) setResult({ tone: "ok", title: "Test message went through (200)", body: ["Consent is on, so the shop is allowed to send marketing texts to this person."] });
      else setResult({ tone: "warn", title: "Test message was blocked (" + r.status + ")", body: ["The shop is not allowed to text this person because " + blockReason(body.reason) + ".",
        body.ledger_seq ? "The block was recorded in the log as entry #" + body.ledger_seq + "." : ""].filter(Boolean) });
    } catch (e) { setResult({ tone: "bad", title: "Test could not run", body: [e.message] }); }
    load();
  };

  if (error) return <Notice tone="bad" role="alert">Could not load this page: {error}</Notice>;
  if (!data) return <p className="muted"><Spinner /> Loading…</p>;
  const { c, v, events, m } = data;
  const shown = m.minors.filter(x => x.in_marketing_list).slice(0, 8);
  return (
    <div className="stack">
      <div>
        <h2>{t("title")(c.user_id)}</h2>
        <p className="muted">{t("intro")}</p>
        {t("draft") && <p className="muted" lang={lang}>{t("draft")}</p>}
      </div>

      {result && (
        <Notice tone={result.tone} role="status">
          <button className="x" onClick={() => setResult(null)} aria-label="Dismiss">×</button>
          <strong>{result.title}</strong>
          {result.body.map((b, i) => <div key={i}>{b}</div>)}
        </Notice>
      )}

      <div className="grid">{c.purposes.map(p => <PurposeCard key={p.purpose} p={p} onChange={change} onTry={tryIt} />)}</div>

      <PrivacyNotice />

      <Card title="Consent log" aside={<Badge tone={v.ok ? "ok" : "bad"}>{v.ok ? "Intact: " + v.length + " entries" : "Broken at entry " + v.broken_at}</Badge>}>
        <p className="muted">Every choice is written to a log in which each entry is locked to the one before it. If someone edits an old entry, this check fails and shows where.</p>
        {events.length === 0
          ? <p>No entries yet. Choose Allow or Stop above to create the first one.</p>
          : <Table caption="Consent log" head={["#", "When", "What happened", "Choice"]}
              rows={[...events].reverse().map(e => [e.seq, niceTime(e.ts), eventLabel(e.type), (PURPOSES[e.purpose]?.name) || e.purpose || "-"])} />}
        <Details summary="Technical details (hashes)">
          <Table head={["#", "Event id", "Hash"]} rows={events.map(e => [e.seq, e.type, e.hash.slice(0, 16) + "…"])} />
        </Details>
      </Card>

      <Card title="Children's data (under 18)">
        <div className="tiles">
          <Tile value={m.total_minors} label="users under 18" />
          <Tile value={m.in_marketing_list} label="are on the marketing list" />
          <Tile value={m.unverified_in_marketing_list} tone={m.unverified_in_marketing_list ? "bad" : "ok"} label="have no verified guardian" />
        </div>
        <p className="muted">Marketing to someone under 18 stays blocked until a guardian is verified, even if they pressed Allow.</p>
        {shown.length > 0 && (
          <Details summary={"Show " + shown.length + " of " + m.in_marketing_list}>
            <Table head={["User", "Marketing choice", "Guardian verified", "Can we market?", "Why not"]}
              rows={shown.map(x => [x.user_id, t(x.consent_state) || x.consent_state, x.guardian_verified ? "Yes" : "No", x.marketing_allowed ? "Yes" : "No", x.block_reason ? blockReason(x.block_reason) : "-"])} />
          </Details>
        )}
      </Card>
      {FIXTURES && <Notice>You are looking at sample data. Buttons that change things need the live server.</Notice>}
    </div>
  );
}
