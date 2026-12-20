import React from "react";
import { FIXTURES, GUIDANCE } from "../api.js";
import { Badge, Icon } from "../ui.jsx";
import BeforeAfterDiorama3D from "../components/BeforeAfterDiorama3D.jsx";

const LANGS = [
  ["en", "EN"],
  ["hi", "हिन्दी"],
  ["kn", "ಕನ್ನಡ"],
];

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

export default function LandingPage({ lang, setLang, session, onNavigate, onQuickDemo }) {
  // Deep link: /gov/#3d (or #diorama-3d) opens the landing page already scrolled to the 3D section.
  React.useEffect(() => {
    if (!/^#(3d|diorama-3d)$/.test(location.hash)) return;
    const t = setTimeout(() => document.getElementById("diorama-3d")?.scrollIntoView({ block: "start" }), 400);
    return () => clearTimeout(t);
  }, []);

  const scrollTo = id => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="landing-shell">
      <header className="landing-nav">
        <div className="landing-nav-inner">
          <button type="button" className="landing-brand" onClick={() => onNavigate("/")}>
            <span className="brand-mark"><Icon name="shield" size={17} /></span>
            <div>
              <div className="brand-name">ConsentMesh</div>
              <div className="brand-sub">Privacy Governance Sidecar</div>
            </div>
          </button>

          <nav className="landing-links" aria-label="Page sections">
            <button type="button" onClick={() => scrollTo("diorama-3d")}>3D Before vs After</button>
            <button type="button" onClick={() => scrollTo("personas")}>Personas</button>
            <button type="button" onClick={() => scrollTo("how-it-works")}>How It Works</button>
            <button type="button" onClick={() => scrollTo("scope")}>Scope</button>
          </nav>

          <div className="landing-nav-actions">
            <div className="seg" role="group" aria-label="Language">
              {LANGS.map(([code, label]) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={lang === code}
                  className={lang === code ? "on" : ""}
                  onClick={() => setLang(code)}
                >
                  {label}
                </button>
              ))}
            </div>
            <button type="button" className="btn small" onClick={() => onNavigate("/auth")}>
              {session ? "Switch Role" : "Sign In"}
            </button>
            <button
              type="button"
              className="btn small primary"
              onClick={() => onNavigate(session ? "/app/consent" : "/auth")}
            >
              {session ? "Open Workspace" : "Launch Console"}
              <Icon name="arrowRight" size={13} />
            </button>
          </div>
        </div>
      </header>

      <div className="guidance-strip landing-guidance" role="note">
        <Icon name="info" size={14} />
        <span>{GUIDANCE}{FIXTURES ? " (Sample fixture dataset active.)" : ""}</span>
      </div>

      <main>
        <section className="hero">
          <div className="hero-inner">
            <div className="hero-eyebrow">
              <span className="eyebrow-dot" />
              Drop-In Privacy Sidecar · Unmodified Seed App · 100% Local Offline
            </div>

            <h1 className="hero-title">
              One click takes consent.<br />
              One click should <em>govern every copy.</em>
            </h1>

            <p className="hero-sub">
              ConsentMesh wraps the unmodified shop app (<code>app.py</code> SHA-256 verified) to enforce
              per-purpose consent with real <code>HTTP 403</code> blocks, run rollback-safe erasure across
              10 storage locations, preserve business totals, and issue Ed25519 receipts anchored to a
              tamper-evident SHA-256 ledger.
            </p>

            <div className="hero-ctas">
              <button
                type="button"
                className="btn primary btn-lg"
                onClick={() => onNavigate(session ? "/app/consent" : "/auth")}
              >
                {session ? "Enter Active Workspace" : "Sign In & Open Workspace"}
                <Icon name="arrowRight" size={15} />
              </button>
              <button
                type="button"
                className="btn btn-lg"
                onClick={() => scrollTo("diorama-3d")}
              >
                <Icon name="cube" size={15} /> Explore 3D Before vs After
              </button>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => onQuickDemo("principal")}
              >
                Instant Judge Demo (user_402) →
              </button>
            </div>

            <div className="proof-ribbon" role="region" aria-label="Verified system properties">
              <div className="proof-item">
                <div className="proof-val">0 Lines</div>
                <div className="proof-lbl">Edits to seed <code>app.py</code> (SHA-256 verified)</div>
              </div>
              <div className="proof-item">
                <div className="proof-val">10 Stores</div>
                <div className="proof-lbl">SQLite tables, logs, exports, cache &amp; backups</div>
              </div>
              <div className="proof-item">
                <div className="proof-val">Ed25519 + SHA-256</div>
                <div className="proof-lbl">Signed receipts &amp; append-only hash chain</div>
              </div>
              <div className="proof-item">
                <div className="proof-val">EN · हिन्दी · ಕನ್ನಡ</div>
                <div className="proof-lbl">Plain-language notices &amp; regulator drafts</div>
              </div>
            </div>
          </div>
        </section>

        <section id="diorama-3d" className="landing-section">
          <div className="section-head">
            <div className="section-eyebrow">Interactive 3D Studio Diorama</div>
            <h2>Before vs. After ConsentMesh — across all 10 real storage locations</h2>
            <p>
              Switch between unmanaged raw-PII sprawl and the ConsentMesh sidecar architecture.
              Run manual deletion to expose orphaned copies, or test 1-click atomic erasure, the
              HTTP 403 Policy Gate, and fault-injected rollback in real time.
            </p>
          </div>
          <BeforeAfterDiorama3D
            initialMode="before"
            onTryLiveAction={() => onNavigate(session ? "/app/data" : "/auth?next=data")}
          />
        </section>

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
              <h3>Ready to test live enforcement and atomic erasure?</h3>
              <p>Sign in with a synthetic demo account or enter directly through the role gate.</p>
            </div>
            <div className="row">
              <button type="button" className="btn" onClick={() => onNavigate("/auth")}>
                Open Auth Gate
              </button>
              <button type="button" className="btn primary" onClick={() => onQuickDemo("operator")}>
                Launch Live Workspace <Icon name="arrowRight" size={14} />
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="landing-footer">
        <div className="landing-footer-inner">
          <div className="row" style={{ gap: 8 }}>
            <span className="brand-mark small"><Icon name="shield" size={13} /></span>
            <span style={{ fontWeight: 600 }}>ConsentMesh</span>
            <span className="muted">· CodeBharat 2026 · Team Bug Busters (CB26080)</span>
          </div>
          <p className="muted" style={{ fontSize: 12 }}>{GUIDANCE}</p>
        </div>
      </footer>
    </div>
  );
}
