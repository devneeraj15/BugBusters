import React, { useCallback, useEffect, useState } from "react";
import { FIXTURES, USER, api, getActiveUser, getVerifiedBy, post } from "./api.js";
import { useT } from "./i18n.js";
import { blockReason, eventLabel, fieldLabel, niceTime, PURPOSES } from "./labels.js";
import { Badge, Card, Details, HashPill, Icon, Notice, Spinner, Table, Tile, ToggleSwitch } from "./ui.jsx";

function PrivacyNotice() {
  const [n, setN] = useState(null);
  useEffect(() => {
    api("/gov/api/notice").then(setN).catch(() => setN(false));
  }, []);
  if (n === null) return null;
  if (n === false) return <Notice tone="warn">The privacy notice draft could not be loaded.</Notice>;
  return (
    <Card
      title="Privacy notice (draft)"
      subtitle={n.status}
      aside={<Badge tone="info">Shaped on DPDP Rule 3</Badge>}
    >
      <Details summary={n.title}>
        <div className="stack" style={{ gap: 10, marginTop: 8 }}>
          <Table
            caption="What we use and why"
            head={["Use", "Details involved", "Why", "Your choice"]}
            rows={n.purposes.map(p => [
              p.label,
              p.data.join(", "),
              p.why,
              p.optional ? "Optional: you can stop it" : "Needed to run the service",
            ])}
          />
          <p style={{ fontSize: 13 }}><strong>Stopping a choice.</strong> {n.withdraw}</p>
          <p style={{ fontSize: 13 }}><strong>Your rights.</strong> {n.rights}</p>
          <p style={{ fontSize: 13 }}><strong>Questions and grievances.</strong> {n.grievance}</p>
          <p style={{ fontSize: 13 }}><strong>Complaints.</strong> {n.complaint}</p>
          <p style={{ fontSize: 13 }}><strong>What we keep by law.</strong> {n.kept_by_law}</p>
          <p className="muted" style={{ fontSize: 12 }}>{n.other_languages}</p>
        </div>
      </Details>
    </Card>
  );
}

export default function Consent({ session }) {
  const activeUser = getActiveUser(session) || USER;
  const verifiedBy = getVerifiedBy(session);
  const isOperator = !session || session.role === "operator";
  const { t, purposeName } = useT();
  const [data, setData] = useState(null);
  const [err, setErr] = useState(null);
  const [busy, setBusy] = useState(null);
  const [testing, setTesting] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [msg, setMsg] = useState(null);
  const [smsResult, setSmsResult] = useState(null);

  const load = useCallback(() => {
    setErr(null);
    Promise.all([
      api("/gov/api/consent/" + activeUser),
      api("/gov/api/ledger/verify"),
      api("/gov/api/ledger?subject=" + activeUser + "&limit=50"),
      api("/gov/api/minors"),
    ])
      .then(([c, v, l, m]) => setData({ c, v, l, m }))
      .catch(e => setErr(e.message));
  }, [activeUser]);

  useEffect(load, [load]);

  async function change(p, action) {
    setBusy(p.purpose);
    setMsg(null);
    try {
      const r = await post("/gov/api/consent/" + activeUser, {
        purpose: p.purpose,
        action,
        actor: "data_principal",
        verified_by: verifiedBy,
      });
      setMsg({
        tone: action === "grant" ? "ok" : "warn",
        text: purposeName(p.purpose) + ": " + (action === "grant" ? t("granted") : t("withdrawn")) + " (ledger #" + r.seq + ")",
      });
      load();
    } catch (e) {
      setMsg({ tone: "bad", text: e.message });
    } finally {
      setBusy(null);
    }
  }

  async function tryIt() {
    setTesting(true);
    setSmsResult(null);
    try {
      const r = await fetch("/api/marketing/send/" + activeUser, { method: "POST" });
      const b = await r.json().catch(() => ({}));
      if (r.ok) {
        const text = "HTTP 200 Allowed · Delivery permitted (" + (b.status || "sent") + ")";
        setSmsResult({ tone: "ok", text });
        setMsg({ tone: "ok", text });
      } else {
        const reason = b.blocked ? blockReason(b.reason) : b.error || r.statusText;
        const seqPart = b.ledger_seq ? " · logged at #" + b.ledger_seq : "";
        const text = "HTTP " + r.status + " Blocked · " + reason + seqPart;
        setSmsResult({ tone: "bad", text });
        setMsg({ tone: "warn", text });
      }
      load();
    } catch (e) {
      setSmsResult({ tone: "bad", text: "Request failed: " + e.message });
    } finally {
      setTesting(false);
    }
  }

  async function verifyLedger() {
    setVerifying(true);
    try {
      const v = await api("/gov/api/ledger/verify");
      setData(prev => (prev ? { ...prev, v } : prev));
      setMsg({
        tone: v.ok ? "ok" : "bad",
        text: v.ok
          ? "Hash chain verified across all " + v.length + " ledger entries."
          : "Ledger integrity check failed at entry #" + v.broken_at + ".",
      });
    } catch (e) {
      setMsg({ tone: "bad", text: e.message });
    } finally {
      setVerifying(false);
    }
  }

  if (err) {
    return (
      <Notice tone="bad" role="alert">
        Could not load consent workspace: {err}
      </Notice>
    );
  }
  if (!data) {
    return <p className="row muted"><Spinner /> Loading consent controls…</p>;
  }

  const { c, v, l, m } = data;
  const events = (l.events || []).slice().reverse();

  return (
    <div className="stack">
      <div className="page-head">
        <div>
          <h1>{t("title")(activeUser)}</h1>
          <p>{t("intro")}</p>
        </div>
        <button type="button" className="btn" onClick={load}>
          <Icon name="refresh" size={14} /> Refresh
        </button>
      </div>

      {t("draft") && <Notice tone="info">{t("draft")}</Notice>}

      {msg && (
        <Notice tone={msg.tone} role="status">
          {msg.text}
          <button type="button" className="x" aria-label="Dismiss" onClick={() => setMsg(null)}>×</button>
        </Notice>
      )}

      <div className="grid-3">
        {c.purposes.map(p => {
          const on = p.state === "granted";
          const info = PURPOSES[p.purpose] || { name: p.purpose, does: "" };
          const stateTone = on ? "ok" : p.state === "withdrawn" ? "warn" : "neutral";
          return (
            <Card
              key={p.purpose}
              title={purposeName(p.purpose)}
              subtitle={info.does}
              aside={<Badge tone={stateTone}>{t(p.state)}</Badge>}
            >
              <div className="chips">
                {p.fields.map(f => <span className="chip" key={f}>{fieldLabel(f)}</span>)}
              </div>

              <div className="row" style={{ justifyContent: "space-between", marginTop: 12 }}>
                <span className="muted" style={{ fontSize: 12 }}>
                  {p.updated_at ? "Updated " + niceTime(p.updated_at) : "Never recorded"}
                </span>
                <ToggleSwitch
                  checked={on}
                  busy={busy === p.purpose}
                  label={purposeName(p.purpose) + " consent"}
                  onChange={() => change(p, on ? "withdraw" : "grant")}
                />
              </div>

              {p.enforced_action && (
                <div className="sandbox-bar">
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                      {t("controls")}
                    </div>
                    <div className="mono" style={{ fontSize: 12, color: "var(--ink-2)" }}>{p.enforced_action}</div>
                  </div>
                  <button
                    type="button"
                    className="btn small"
                    disabled={testing || FIXTURES}
                    title={FIXTURES ? "Live governed runtime required to send test requests" : "Send live request to test enforcement"}
                    onClick={tryIt}
                  >
                    {testing ? <Spinner /> : null}
                    {t("tryit")}
                  </button>
                  {smsResult && (
                    <div style={{ width: "100%", marginTop: 2 }}>
                      <Badge tone={smsResult.tone}>{smsResult.text}</Badge>
                    </div>
                  )}
                </div>
              )}
            </Card>
          );
        })}
      </div>

      <PrivacyNotice />

      {isOperator ? (
        <Card
          title="Children's data protection (under 18)"
          subtitle="Minor consent and verifiable guardian approval checks before marketing outreach"
          aside={
            <Badge tone={m.unverified_in_marketing_list > 0 ? "bad" : "ok"}>
              <Icon name={m.unverified_in_marketing_list > 0 ? "alert" : "check"} size={12} />
              {m.unverified_in_marketing_list > 0
                ? m.unverified_in_marketing_list + " unverified in marketing"
                : "No unverified minors"}
            </Badge>
          }
        >
          <div className="tiles">
            <Tile value={m.total_minors} label="Under-18 accounts" />
            <Tile
              value={m.in_marketing_list}
              label="In marketing table"
              tone={m.in_marketing_list > 0 ? "warn" : "ok"}
            />
            <Tile
              value={m.unverified_in_marketing_list}
              label="Unverified guardian check"
              tone={m.unverified_in_marketing_list > 0 ? "bad" : "ok"}
            />
          </div>

          <Details summary={"Inspect " + m.minors.length + " under-18 account records"}>
            <div style={{ marginTop: 8 }}>
              <Table
                caption="Under-18 accounts and marketing gate status"
                head={["Account", "Marketing List", "Consent State", "Guardian Check", "SMS Gate"]}
                rows={m.minors.map(r => [
                  <span className="mono">{r.user_id}</span>,
                  r.in_marketing_list ? <Badge tone="warn">Present</Badge> : <span className="muted">Not present</span>,
                  t(r.consent_state),
                  r.guardian_verified ? <Badge tone="ok">Verified</Badge> : <Badge tone="bad">Unverified</Badge>,
                  r.marketing_allowed
                    ? <Badge tone="ok">Allowed</Badge>
                    : <Badge tone="bad">Blocked ({blockReason(r.block_reason)})</Badge>,
                ])}
              />
            </div>
          </Details>
        </Card>
      ) : (
        <Notice tone="info">
          Guardian safeguard active: under-18 accounts remain blocked from promotional outreach unless verifiable guardian approval is recorded. Switch to <strong>Operator / Auditor</strong> to inspect the full minor cohort report.
        </Notice>
      )}

      <Card
        title="Tamper-evident audit ledger"
        subtitle="Append-only hash-chained consent and enforcement events"
        aside={
          <div className="row">
            <Badge tone={v.ok ? "ok" : "bad"}>
              <Icon name={v.ok ? "check" : "alert"} size={12} />
              {v.ok ? "Chain intact · " + v.length + " entries" : "Broken at #" + v.broken_at}
            </Badge>
            <button type="button" className="btn small" onClick={verifyLedger} disabled={verifying}>
              {verifying ? <Spinner /> : <Icon name="refresh" size={13} />}
              Verify Chain
            </button>
          </div>
        }
      >
        <div className="row" style={{ marginBottom: 10, fontSize: 12.5 }}>
          <span className="muted">Head hash:</span>
          <HashPill value={v.head} />
        </div>

        <Table
          caption="Recent audit ledger events"
          head={["Seq", "Timestamp", "Event", "Purpose", "Entry Hash"]}
          rows={events.slice(0, 10).map(e => [
            <span className="mono num">#{e.seq}</span>,
            <span className="num muted">{niceTime(e.ts)}</span>,
            eventLabel(e.type),
            e.purpose ? purposeName(e.purpose) : <span className="muted">-</span>,
            <HashPill value={e.hash} />,
          ])}
        />

        {events.length > 10 && (
          <Details summary={"Show all " + events.length + " recorded entries"}>
            <div style={{ marginTop: 8 }}>
              <Table
                caption="Complete audit ledger events"
                head={["Seq", "Timestamp", "Event", "Purpose", "Entry Hash"]}
                rows={events.map(e => [
                  <span className="mono num">#{e.seq}</span>,
                  <span className="num muted">{niceTime(e.ts)}</span>,
                  eventLabel(e.type),
                  e.purpose ? purposeName(e.purpose) : <span className="muted">-</span>,
                  <HashPill value={e.hash} />,
                ])}
              />
            </div>
          </Details>
        )}
      </Card>
    </div>
  );
}
