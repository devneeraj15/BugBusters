import React, { useEffect, useState } from "react";
import { FIXTURES, GUIDANCE, STORY_URL, USER, api, getActiveUser } from "./api.js";
import { clearSession, getSession, setSession } from "./auth.js";
import { LangContext, STR } from "./i18n.js";
import { applyDomLanguage } from "./i18nDom.js";
import { Icon, Badge } from "./ui.jsx";
import LandingPage from "./pages/LandingPage.jsx";
import AuthPage from "./pages/AuthPage.jsx";
import TopologyView from "./pages/TopologyView.jsx";
import Consent from "./Consent.jsx";
import Data from "./Data.jsx";
import Incidents from "./Incidents.jsx";
import Readiness from "./Readiness.jsx";

const TABS = [
  ["consent", "sliders", Consent],
  ["data", "database", Data],
  ["topology", "cube", TopologyView],
  ["incidents", "alert", Incidents],
  ["readiness", "fileCheck", Readiness],
];

const LANGS = [
  ["en", "EN"],
  ["hi", "हिन्दी"],
  ["kn", "ಕನ್ನಡ"],
];

const LIMITS = [
  "Third-party copies (for example, an external SMS gateway) sit outside local erasure.",
  "Manual exports, screenshots, or files copied outside the workspace are not tracked.",
  "Offline backup media outside data/backups is not scanned or modified.",
  "Direct host filesystem edits by a privileged OS user bypass application interceptors.",
  "Identity checks use a demo PIN/OTP gate rather than production SSO or MFA.",
  "Hindi and Kannada translations are initial drafts for review; retention defaults are configurable assumptions.",
];

function parseRoute() {
  const raw = (location.hash || "").replace(/^#/, "");
  if (!raw || raw === "/") return { view: "landing", tab: "consent", next: "consent" };
  const [pathPart, queryPart] = raw.split("?");
  const params = new URLSearchParams(queryPart || "");
  if (pathPart === "/auth") {
    const nxt = params.get("next");
    return {
      view: "auth",
      tab: "consent",
      next: TABS.some(([k]) => k === nxt) ? nxt : "consent",
    };
  }
  if (pathPart.startsWith("/app/")) {
    const t = pathPart.slice(5);
    const valid = TABS.some(([k]) => k === t) ? t : "consent";
    return { view: "app", tab: valid, next: valid };
  }
  // Support legacy direct hashes (#consent, #data, #incidents)
  if (TABS.some(([k]) => k === pathPart)) {
    return { view: "app", tab: pathPart, next: pathPart };
  }
  return { view: "landing", tab: "consent", next: "consent" };
}

export default function App() {
  const [route, setRoute] = useState(parseRoute);
  const [session, setSessionState] = useState(getSession);
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem("cm_lang") || "en"; } catch { return "en"; }
  });
  const [incidentCount, setIncidentCount] = useState(0);

  if (!STR[lang]) setLang("en");

  useEffect(() => {
    document.documentElement.lang = lang;
    applyDomLanguage(lang);
    try { localStorage.setItem("cm_lang", lang); } catch { /* private mode */ }
  }, [lang]);

  useEffect(() => {
    const onHash = () => setRoute(parseRoute());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const navigate = path => {
    const nextHash = path.startsWith("#") ? path : "#" + path;
    if (location.hash !== nextHash) location.hash = nextHash;
    setRoute(parseRoute());
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  // Protect /app/* workspace routes behind the local role gate
  useEffect(() => {
    if (route.view === "app" && !session) {
      navigate("/auth?next=" + route.tab);
    }
  }, [route.view, route.tab, session]);

  useEffect(() => {
    if (route.view !== "app" || !session) return undefined;
    let alive = true;
    api("/gov/api/incidents")
      .then(d => {
        if (alive && d && Array.isArray(d.incidents)) setIncidentCount(d.incidents.length);
      })
      .catch(() => { /* optional badge */ });
    return () => { alive = false; };
  }, [route.view, route.tab, session]);

  const handleAuthenticated = (sess, targetTab = "consent") => {
    setSessionState(sess);
    navigate("/app/" + (TABS.some(([k]) => k === targetTab) ? targetTab : "consent"));
  };

  const handleQuickDemo = targetRole => {
    const sess = targetRole === "operator"
      ? setSession({ role: "operator", actorId: "staff_1", subjectId: "user_402", displayName: "Privacy Operator (staff_1)" })
      : setSession({ role: "principal", actorId: "data_principal", subjectId: "user_402", displayName: "Ananya Kulkarni" });
    setSessionState(sess);
    navigate("/app/consent");
  };

  const switchRole = () => {
    if (!session) return;
    const next = session.role === "operator"
      ? setSession({ role: "principal", actorId: "data_principal", subjectId: session.subjectId || USER, displayName: "Ananya Kulkarni" })
      : setSession({ role: "operator", actorId: "staff_1", subjectId: session.subjectId || USER, displayName: "Privacy Operator (staff_1)" });
    setSessionState(next);
  };

  const handleSignOut = () => {
    clearSession();
    setSessionState(null);
    navigate("/");
  };

  const L = STR[lang] || STR.en;

  if (route.view === "landing") {
    return (
      <LangContext.Provider value={{ lang, setLang }}>
        <LandingPage
          lang={lang}
          setLang={setLang}
          session={session}
          onNavigate={navigate}
          onQuickDemo={handleQuickDemo}
        />
      </LangContext.Provider>
    );
  }

  if (route.view === "auth" || !session) {
    return (
      <LangContext.Provider value={{ lang, setLang }}>
        <AuthPage
          onAuthenticated={handleAuthenticated}
          onBack={() => navigate("/")}
          nextTab={route.next || "consent"}
        />
      </LangContext.Provider>
    );
  }

  const active = TABS.find(([k]) => k === route.tab) || TABS[0];
  const View = active[2];
  const activeUser = getActiveUser(session);
  const isPrincipal = session.role === "principal";
  const tabLabel = k => (isPrincipal && L["ptab_" + k] ? L["ptab_" + k] : L["tab_" + k]);

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <a className="skip" href="#main">Skip to content</a>
      <div className="shell">
        <aside className="sidebar" aria-label="Workspace navigation">
          <button type="button" className="brand brand-btn" onClick={() => navigate("/")}>
            <span className="brand-mark"><Icon name="shield" size={18} /></span>
            <div style={{ textAlign: "left" }}>
              <div className="brand-name">ConsentMesh</div>
              <div className="brand-sub">{isPrincipal ? "Customer Portal" : "Operator Console"}</div>
            </div>
          </button>

          <div className="side-label">{isPrincipal ? "Privacy Controls" : "Governance"}</div>
          <nav className="side-nav" role="tablist" aria-label="Sections">
            {TABS.map(([k, icon]) => (
              <button
                key={k}
                type="button"
                role="tab"
                aria-selected={route.tab === k}
                className={"nav-item" + (route.tab === k ? " on" : "")}
                onClick={() => navigate("/app/" + k)}
              >
                <Icon name={icon} size={16} />
                <span>{tabLabel(k)}</span>
                {k === "incidents" && incidentCount > 0 && (
                  <span className="nav-count" aria-label={incidentCount + " open incidents"}>{incidentCount}</span>
                )}
              </button>
            ))}
          </nav>

          <div className="side-spacer" />

          <div className="side-foot-links">
            <a className="side-link" href={STORY_URL}>
              <Icon name="arrowLeft" size={14} /> 1 · The Story
            </a>
            <button type="button" className="side-link" onClick={() => navigate("/")}>
              <Icon name="globe" size={14} /> Overview &amp; 3D Landing
            </button>
            <button type="button" className="side-link" onClick={handleSignOut}>
              <Icon name="logOut" size={14} /> Sign Out
            </button>
          </div>

          <div className="subject-box">
            <div className="subject-top">
              <span className="muted" style={{ fontSize: 11.5 }}>Active Subject</span>
              <span className="subject-id">{activeUser}</span>
            </div>
            <div className="subject-top">
              <span className="muted" style={{ fontSize: 11.5 }}>Role</span>
              <Badge tone={isPrincipal ? "info" : "ok"}>{session.roleLabel}</Badge>
            </div>
            <div className="status-dot">
              <span className={"dot" + (FIXTURES ? " warn" : "")} />
              <span>{FIXTURES ? "Static Demo Mode" : "Live Backend"}</span>
            </div>
          </div>
        </aside>

        <div className="workspace">
          <header className="topbar">
            <div className="topbar-left">
              <span className="crumb">{tabLabel(active[0])}</span>
              <span className="crumb-sep" aria-hidden="true">/</span>
              <span className="crumb-sub">{L["sub_" + active[0]]}</span>
            </div>
            <div className="topbar-right">
              <button
                type="button"
                className="btn small"
                onClick={switchRole}
                title="Switch between Data Principal and Operator / Auditor views"
              >
                <Icon name="swap" size={13} />
                {isPrincipal ? "Switch to Operator" : "Switch to Customer"}
              </button>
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
              <button type="button" className="btn small mobile-only" onClick={handleSignOut} aria-label="Sign out">
                <Icon name="logOut" size={13} />
              </button>
            </div>
          </header>

          <div className="guidance-strip" role="note">
            <Icon name="info" size={14} />
            <span>{GUIDANCE}{FIXTURES ? " (Sample data: a synthetic server runs in your browser; nothing leaves this tab.)" : ""}</span>
          </div>

          <main id="main" className="content" role="tabpanel">
            <View
              key={route.tab + "_" + activeUser + "_" + session.role}
              session={session}
              onOpenData={() => navigate("/app/data")}
            />
            <section className="limits" aria-label="Scope and boundaries">
              <h3 style={{ fontSize: 13.5, fontWeight: 600 }}>Scope &amp; Boundaries</h3>
              <ul className="limits-grid">
                {LIMITS.map(x => <li key={x}>{x}</li>)}
              </ul>
              <p className="muted">{GUIDANCE}</p>
            </section>
          </main>
        </div>
      </div>
    </LangContext.Provider>
  );
}
