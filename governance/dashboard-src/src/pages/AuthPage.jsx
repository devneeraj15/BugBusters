import React, { useEffect, useState } from "react";
import { FIXTURES, GUIDANCE, api } from "../api.js";
import { DEMO_OTP, DEMO_PIN, SYNTHETIC_SUBJECTS, setSession, verifyDemoCode } from "../auth.js";
import { Badge, HashPill, Icon, Notice } from "../ui.jsx";
import InfoSections from "./InfoSections.jsx";

export default function AuthPage({ onAuthenticated, onBack, nextTab = "consent" }) {
  const [role, setRole] = useState("principal");
  const [subjectId, setSubjectId] = useState("user_402");
  const [actorId, setActorId] = useState("staff_1");
  const [code, setCode] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [err, setErr] = useState("");
  const [telemetry, setTelemetry] = useState({ ledger: null, pubkey: null });

  useEffect(() => {
    let alive = true;
    Promise.all([
      api("/gov/api/ledger/verify").catch(() => null),
      api("/gov/api/pubkey").catch(() => null),
    ]).then(([ledger, pubkey]) => {
      if (alive) setTelemetry({ ledger, pubkey });
    });
    return () => { alive = false; };
  }, []);

  const submitPrincipal = e => {
    e.preventDefault();
    setErr("");
    if (!verifyDemoCode(code)) {
      setErr(`Invalid demo verification code. Use offline OTP "${DEMO_OTP}" or "${DEMO_PIN}".`);
      return;
    }
    const subj = SYNTHETIC_SUBJECTS.find(s => s.id === subjectId) || SYNTHETIC_SUBJECTS[0];
    const sess = setSession({
      role: "principal",
      actorId: "data_principal",
      subjectId: subj.id,
      displayName: subj.name,
    });
    onAuthenticated(sess, nextTab);
  };

  const submitOperator = e => {
    e.preventDefault();
    setErr("");
    if (!actorId.trim()) {
      setErr("Enter an operator ID (for example staff_1).");
      return;
    }
    if (!verifyDemoCode(code)) {
      setErr(`Invalid access PIN. Use "${DEMO_PIN}" or offline OTP "${DEMO_OTP}".`);
      return;
    }
    const sess = setSession({
      role: "operator",
      actorId: actorId.trim(),
      subjectId: "user_402",
      displayName: "Privacy Operator (" + actorId.trim() + ")",
    });
    onAuthenticated(sess, nextTab);
  };

  const quickEnter = targetRole => {
    setErr("");
    const sess = targetRole === "operator"
      ? setSession({ role: "operator", actorId: "staff_1", subjectId: "user_402", displayName: "Privacy Operator (staff_1)" })
      : setSession({ role: "principal", actorId: "data_principal", subjectId: "user_402", displayName: "Ananya Kulkarni" });
    onAuthenticated(sess, nextTab);
  };

  return (
    <>
    <div className="auth-shell">
      <aside className="auth-dossier" aria-label="System trust telemetry">
        <div>
          <button type="button" className="auth-back-link" onClick={onBack}>
            <Icon name="arrowLeft" size={14} /> Back to the 3D tour
          </button>

          <div className="auth-dossier-brand">
            <span className="brand-mark"><Icon name="shield" size={18} /></span>
            <div>
              <div className="brand-name">ConsentMesh</div>
              <div className="brand-sub">Role-Gated Local Governance</div>
            </div>
          </div>

          <h1 className="auth-dossier-title">
            Verified access before every consent or erasure change.
          </h1>
          <p className="auth-dossier-copy">
            Preventing unverified callers from wiping another person’s records starts with role
            separation. Choose the Customer Privacy Portal or the Startup Operator Console.
          </p>

          <div className="telemetry-panel">
            <div className="telemetry-head">
              <span className="mono" style={{ fontSize: 11.5, letterSpacing: "0.05em", textTransform: "uppercase" }}>
                Live Runtime Telemetry
              </span>
              <Badge tone={FIXTURES ? "warn" : "ok"}>{FIXTURES ? "STATIC DEMO MODE" : "LIVE BACKEND"}</Badge>
            </div>
            <div className="telemetry-row">
              <span className="muted">Audit Hash Chain</span>
              {telemetry.ledger ? (
                <Badge tone={telemetry.ledger.ok ? "ok" : "bad"}>
                  {telemetry.ledger.ok ? `Intact · ${telemetry.ledger.length} entries` : `Broken #${telemetry.ledger.broken_at}`}
                </Badge>
              ) : (
                <span className="muted mono" style={{ fontSize: 12 }}>checking…</span>
              )}
            </div>
            <div className="telemetry-row">
              <span className="muted">Signing Key (Ed25519)</span>
              {telemetry.pubkey && telemetry.pubkey.fingerprint ? (
                <HashPill value={telemetry.pubkey.fingerprint} head={8} tail={6} />
              ) : (
                <span className="muted mono" style={{ fontSize: 12 }}>offline key</span>
              )}
            </div>
            <div className="telemetry-row">
              <span className="muted">Ledger Head</span>
              {telemetry.ledger && telemetry.ledger.head ? (
                <HashPill value={telemetry.ledger.head} head={8} tail={6} />
              ) : (
                <span className="muted mono" style={{ fontSize: 12 }}>genesis</span>
              )}
            </div>
          </div>
        </div>

        <div className="auth-disclosure">
          <Icon name="info" size={14} />
          <span>
            <strong>Demo-grade stand-in:</strong> As disclosed in <code>docs/LIMITATIONS.md</code>,
            this offline prototype uses a local synthetic OTP/PIN gate (<code>{DEMO_OTP}</code> or{" "}
            <code>{DEMO_PIN}</code>) rather than production SSO/MFA.
          </span>
        </div>
      </aside>

      <main className="auth-panel">
        <div className="auth-card">
          <div className="auth-card-head">
            <h2>Sign in to ConsentMesh</h2>
            <p>Select a persona role to unlock the live governance workspace.</p>
          </div>

          <div className="auth-role-tabs" role="tablist" aria-label="Account role">
            <button
              type="button"
              role="tab"
              aria-selected={role === "principal"}
              className={role === "principal" ? "on" : ""}
              onClick={() => { setRole("principal"); setErr(""); setCode(""); }}
            >
              <Icon name="user" size={15} />
              <span>Data Principal</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={role === "operator"}
              className={role === "operator" ? "on" : ""}
              onClick={() => { setRole("operator"); setErr(""); setCode(""); }}
            >
              <Icon name="shield" size={15} />
              <span>Operator / Auditor</span>
            </button>
          </div>

          {err && (
            <div style={{ marginBottom: 14 }}>
              <Notice tone="bad" role="alert">{err}</Notice>
            </div>
          )}

          {role === "principal" ? (
            <form className="auth-form" onSubmit={submitPrincipal}>
              <label className="field">
                <span>Synthetic customer account</span>
                <select value={subjectId} onChange={e => setSubjectId(e.target.value)}>
                  {SYNTHETIC_SUBJECTS.map(s => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.id}) — {s.contact}
                    </option>
                  ))}
                </select>
              </label>

              <div className="field">
                <div className="row" style={{ justifyContent: "space-between" }}>
                  <label htmlFor="otp-input">6-digit verification OTP (offline)</label>
                  <button
                    type="button"
                    className="btn small"
                    onClick={() => { setOtpSent(true); setCode(DEMO_OTP); setErr(""); }}
                  >
                    <Icon name="key" size={12} /> Send Demo OTP
                  </button>
                </div>
                <input
                  id="otp-input"
                  type="text"
                  inputMode="text"
                  autoComplete="one-time-code"
                  placeholder={`Enter ${DEMO_OTP} or ${DEMO_PIN}`}
                  value={code}
                  onChange={e => setCode(e.target.value)}
                />
                {otpSent && (
                  <div className="otp-hint">
                    <Icon name="check" size={13} />
                    <span>Offline synthetic OTP generated: <code className="mono">{DEMO_OTP}</code> (pre-filled)</span>
                  </div>
                )}
              </div>

              <button type="submit" className="btn primary auth-submit">
                Verify &amp; Open My Privacy Portal <Icon name="arrowRight" size={14} />
              </button>
            </form>
          ) : (
            <form className="auth-form" onSubmit={submitOperator}>
              <label className="field">
                <span>Operator / Auditor ID</span>
                <input
                  type="text"
                  placeholder="staff_1"
                  value={actorId}
                  onChange={e => setActorId(e.target.value)}
                />
              </label>

              <label className="field">
                <span>Workspace Access PIN</span>
                <input
                  type="password"
                  placeholder={`Enter ${DEMO_PIN} (or ${DEMO_OTP})`}
                  value={code}
                  onChange={e => setCode(e.target.value)}
                />
              </label>

              <div className="otp-hint neutral">
                <Icon name="lock" size={13} />
                <span>Offline demo access PIN: <code>{DEMO_PIN}</code></span>
              </div>

              <button type="submit" className="btn primary auth-submit">
                Open Compliance &amp; Sidecar Console <Icon name="arrowRight" size={14} />
              </button>
            </form>
          )}

          <div className="auth-divider"><span>Instant Offline Demo Accounts</span></div>

          <div className="demo-quick-grid">
            <button type="button" className="demo-quick-btn" onClick={() => quickEnter("principal")}>
              <span className="dq-ico principal"><Icon name="user" size={15} /></span>
              <div>
                <strong>Enter as Ananya</strong>
                <span>user_402 · Customer Portal</span>
              </div>
            </button>
            <button type="button" className="demo-quick-btn" onClick={() => quickEnter("operator")}>
              <span className="dq-ico operator"><Icon name="shield" size={15} /></span>
              <div>
                <strong>Enter as Operator</strong>
                <span>staff_1 · Full Console</span>
              </div>
            </button>
          </div>

          <p className="auth-guidance">{GUIDANCE}</p>
        </div>
      </main>
    </div>
    <InfoSections onQuickDemo={quickEnter} />
    </>
  );
}
