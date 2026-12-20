import React from "react";
import { Badge, Icon } from "../ui.jsx";

// Page 3 extras: the parts of the overview that pages 1 (story) and 2 (3D tour) do not cover.
const PIPELINE = [
  {
    step: "01",
    icon: "shield",
    title: "Non-Invasive Hook & Consent Gate",
    body: "Wraps the unmodified seed app (app.py SHA-256 verified) in-process. Withdrawing consent blocks POST /api/marketing/send/<id> immediately with HTTP 403 and logs the event.",
  },
  {
    step: "02",
    icon: "layers",
    title: "10-Store Lineage Discovery",
    body: "Scans shop.db (users, orders, tickets, marketing_list), flat logs, JSON exports, session cache, analytics events, and backups using governance/config/data_map.json.",
  },
  {
    step: "03",
    icon: "refresh",
    title: "Rollback-Safe Erasure & Restore Guard",
    body: "Snapshots files before erasing, keeps order totals and security IDs intact (0 orphans), scrubs new log writes for erased IDs, and prevents old backups from resurrecting erased people.",
  },
  {
    step: "04",
    icon: "fileCheck",
    title: "Ed25519 Receipts & Breach Alerts",
    body: "Issues signed erasure certificates anchored to the append-only SHA-256 ledger. Flags bulk exports with rule scores, EN / HI / KN principal alerts, and Markdown regulator drafts.",
  },
];

const LIMITS = [
  "Third-party copies (such as an external SMS gateway) remain outside local erasure.",
  "Manual exports, screenshots, or files copied outside runtime folders are not tracked.",
  "Offline backup media outside data/backups is not scanned or modified.",
  "Privileged OS users editing host files directly bypass application-layer hooks.",
  "Identity verification uses a demo-grade local PIN/OTP gate rather than production SSO or MFA.",
  "Hindi and Kannada templates are first drafts for fluent review; retention windows are configurable assumptions.",
];

export default function InfoSections({ onQuickDemo }) {
  return (
    <div className="landing-shell info-sections">
      <main>
        <section id="personas" className="landing-section">
          <div className="section-head">
            <div className="section-eyebrow">Two Dedicated Portals</div>
            <h2>Built for both the customer withdrawing consent and the engineer proving it</h2>
            <p>
              Each role enters a tailored Architectural Daylight workspace backed by the exact same
              live SQLite runtime and append-only audit ledger.
            </p>
          </div>

          <div className="persona-grid">
            <article className="persona-card">
              <div className="persona-top">
                <span className="persona-icon principal"><Icon name="user" size={18} /></span>
                <Badge tone="info">Data Principal · user_402</Badge>
              </div>
              <h3>Ananya Kulkarni (End Customer)</h3>
              <p className="persona-contrast">
                <strong>Before:</strong> Granting takes one tap, withdrawing is buried, and copies survive in logs, exports, caches, and backups.
              </p>
              <ul className="persona-list">
                <li>Symmetric 1-click Allow / Withdraw toggles per purpose</li>
                <li>Immediate live <code>HTTP 403</code> test against the SMS route</li>
                <li>See all 10 scanned stores and trigger atomic erasure with a signed receipt</li>
                <li>Read plain-language notices in English, Hindi, or Kannada</li>
              </ul>
              <button type="button" className="btn" onClick={() => onQuickDemo("principal")}>
                Enter Customer Portal <Icon name="arrowRight" size={13} />
              </button>
            </article>

            <article className="persona-card featured">
              <div className="persona-top">
                <span className="persona-icon operator"><Icon name="shield" size={18} /></span>
                <Badge tone="ok">Operator / Auditor · staff_1</Badge>
              </div>
              <h3>Privacy Engineer &amp; Startup Auditor</h3>
              <p className="persona-contrast">
                <strong>Before:</strong> Manual SQL deletes, grepped log files, accidental broken joins, stale backup resurrections, and no proof trail.
              </p>
              <ul className="persona-list">
                <li>Zero-edit sidecar wrapper with SHA-256 verification of <code>app.py</code></li>
                <li>Rollback-protected erasure preserving all 1,037 order totals &amp; 0 orphans</li>
                <li>Under-18 minor guardian gate monitor &amp; at-rest export coverage meter</li>
                <li>Rule-scored breach triage with Markdown regulator report drafts</li>
              </ul>
              <button type="button" className="btn primary" onClick={() => onQuickDemo("operator")}>
                Enter Operator Console <Icon name="arrowRight" size={13} />
              </button>
            </article>
          </div>
        </section>

        <section id="how-it-works" className="landing-section">
          <div className="section-head">
            <div className="section-eyebrow">Architecture Pipeline</div>
            <h2>Four verifiable stages on a single offline Python process</h2>
            <p>
              No cloud services, no external databases, and no runtime LLMs — deterministic privacy
              operations executing directly against synthetic local data.
            </p>
          </div>

          <div className="pipeline-grid">
            {PIPELINE.map(item => (
              <div className="pipeline-card" key={item.step}>
                <div className="pipeline-top">
                  <span className="pipeline-step mono">{item.step}</span>
                  <span className="pipeline-ico"><Icon name={item.icon} size={16} /></span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="scope" className="landing-section">
          <div className="limits landing-limits">
            <div className="row" style={{ justifyContent: "space-between", marginBottom: 6 }}>
              <h3 style={{ fontSize: 15, fontWeight: 700 }}>Transparent Scope &amp; Boundaries</h3>
              <Badge tone="warn">Guidance Only</Badge>
            </div>
            <p className="muted" style={{ fontSize: 13 }}>
              ConsentMesh discloses every mock, assumption, and boundary openly in both the dashboard
              and every signed erasure certificate.
            </p>
            <ul className="limits-grid">
              {LIMITS.map(x => <li key={x}>{x}</li>)}
            </ul>
          </div>

          <div className="footer-cta">
            <div>
              <h3>Ready to try it?</h3>
              <p>Pick a demo account at the top of this page, or jump straight into the workspace.</p>
            </div>
            <div className="row">
              <button type="button" className="btn primary" onClick={() => onQuickDemo("operator")}>
                Launch Live Workspace <Icon name="arrowRight" size={14} />
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
