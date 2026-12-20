import React, { useEffect, useState } from "react";
import { FIXTURES, GUIDANCE } from "./api.js";
import { LangContext, STR } from "./i18n.js";
import Consent from "./Consent.jsx";
import Data from "./Data.jsx";
import Incidents from "./Incidents.jsx";
import Readiness from "./Readiness.jsx";

const TABS = [["consent", Consent], ["data", Data], ["incidents", Incidents], ["readiness", Readiness]];
const LIMITS = ["Copies held by third parties, for example the SMS provider.", "Exports, screenshots or files copied outside the app.",
  "Backup media other than the backup file in data/backups.", "Direct edits on the host by someone with file access.",
  "The actor is taken from a request header and the data-principal check is a demo PIN, not real sign-in.",
  "Hindi and Kannada notices are first drafts for review. Retention values and tax-record reasons are assumptions."];

export default function App() {
  const [tab, setTab] = useState(() => (location.hash.replace("#", "") || "consent"));
  const [lang, setLang] = useState(() => { try { return localStorage.getItem("cm_lang") || "en"; } catch { return "en"; } });
  if (!STR[lang]) setLang("en");
  useEffect(() => { document.documentElement.lang = lang; try { localStorage.setItem("cm_lang", lang); } catch { /* private mode */ } }, [lang]);
  useEffect(() => { location.hash = tab; }, [tab]);
  const View = (TABS.find(([k]) => k === tab) || TABS[0])[1];
  const L = STR[lang] || STR.en;
  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <strong>ConsentMesh</strong><span className="muted"> privacy control panel for a shop</span>
        <span className="spacer" />
        <label className="muted" htmlFor="lang">Language</label>
        <select id="lang" value={lang} onChange={e => setLang(e.target.value)}>
          <option value="en">English</option><option value="hi">हिन्दी</option><option value="kn">ಕನ್ನಡ</option>
        </select>
      </header>
      <div className="banner" role="note">{GUIDANCE}{FIXTURES ? " (Showing sample data.)" : ""}</div>
      <nav role="tablist" aria-label="Sections">
        {TABS.map(([k]) => (
          <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{L["tab_" + k]}</button>
        ))}
      </nav>
      <main id="main" role="tabpanel"><View key={tab} />
        <section className="limits" aria-label="What this tool cannot do">
          <h3>What this tool cannot do</h3>
          <ul>{LIMITS.map(x => <li key={x}>{x}</li>)}</ul>
          <p className="muted">{GUIDANCE}</p>
        </section>
      </main>
    </LangContext.Provider>
  );
}
