import React, { useEffect, useState } from "react";
import { FIXTURES, GUIDANCE, STORY_URL, USER, api } from "../api.js";
import { Badge, Icon } from "../ui.jsx";
import BeforeAfterDiorama3D from "../components/BeforeAfterDiorama3D.jsx";

const LANGS = [
  ["en", "EN"],
  ["hi", "हिन्दी"],
  ["kn", "ಕನ್ನಡ"],
];

export default function LandingPage({ lang, setLang, session, onNavigate, onQuickDemo }) {
  const [liveSummary, setLiveSummary] = useState(null);

  // Hydrate the 3D diorama with live lineage counts (falls back quietly if unavailable).
  useEffect(() => {
    let alive = true;
    const uid = (session && session.subjectId) || USER;
    api("/gov/api/lineage/" + uid)
      .then(d => {
        if (alive && d && Array.isArray(d.summary)) setLiveSummary(d.summary);
      })
      .catch(() => { /* static fallback remains intact */ });
    return () => { alive = false; };
  }, [session && session.subjectId]); // eslint-disable-line react-hooks/exhaustive-deps

  // Deep link: /gov/#3d (or #diorama-3d) opens the landing page already scrolled to the 3D section.
  useEffect(() => {
    if (!/^#(3d|diorama-3d)$/.test(location.hash)) return;
    const t = setTimeout(() => document.getElementById("diorama-3d")?.scrollIntoView({ block: "start" }), 400);
    return () => clearTimeout(t);
  }, []);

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

          <nav className="landing-links" aria-label="Pages">
            <a href={STORY_URL}>1 · The story</a>
            <button type="button" className="step-on" aria-current="page">2 · 3D database tour</button>
            <button type="button" onClick={() => onNavigate("/auth")}>3 · Sign in</button>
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
        <span>{GUIDANCE}{FIXTURES ? " (Sample data: a synthetic server runs in your browser; nothing leaves this tab.)" : ""}</span>
        <Badge tone={FIXTURES ? "warn" : "ok"}>{FIXTURES ? "STATIC DEMO MODE" : "LIVE BACKEND"}</Badge>
      </div>

      <main>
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
            liveSummary={liveSummary}
            onTryLiveAction={() => onNavigate(session ? "/app/data" : "/auth?next=data")}
          />
        </section>

        <section className="landing-section next-step" aria-label="Next step">
          <div className="footer-cta">
            <div>
              <h3>Next: sign in and try it live</h3>
              <p>Page 3 has the login, the two roles (customer and engineer), how the four stages work, and what is out of scope.</p>
            </div>
            <div className="row">
              <button type="button" className="btn primary" onClick={() => onNavigate(session ? "/app/consent" : "/auth")}>
                {session ? "Open workspace" : "Go to sign in (page 3)"} <Icon name="arrowRight" size={14} />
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
