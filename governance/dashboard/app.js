// ConsentMesh dashboard (P2). Vanilla JS, no build step. Reads only the contract endpoints
// from docs/PLAN.md. Open it as /gov/ on the live server, or add ?fixtures=1 to read the sample
// JSON in ../fixtures (works without the server). All text is inserted with textContent.
const GUIDANCE = "Guidance only. This tool helps with privacy tasks; it does not make any organisation legally compliant and is not legal advice.";
const USER = "user_402";
const FIXTURES = new URLSearchParams(location.search).has("fixtures") || location.protocol === "file:";
const FIXTURE_FILES = [
  [/^\/gov\/api\/datamap$/, "datamap"], [/^\/gov\/api\/consent\//, "consent_user_402"],
  [/^\/gov\/api\/ledger\/verify/, "ledger_verify"], [/^\/gov\/api\/ledger/, "ledger"],
  [/^\/gov\/api\/lineage\//, "lineage_user_402"], [/^\/gov\/api\/erasure$/, "erasure"],
  [/^\/gov\/api\/certificates\/[^/]+\/verify$/, "cert_verify"], [/^\/gov\/api\/minors$/, "minors"],
  [/^\/gov\/api\/at-rest-scan$/, "at_rest_scan"], [/^\/gov\/api\/certificates\//, "certificate"], [/^\/gov\/api\/incidents\/[^/]+\/alerts/, "alerts_user_402"],
  [/^\/gov\/api\/incidents\/[^/]+\/regulator-draft/, "regulator_draft"], [/^\/gov\/api\/incidents/, "incidents"],
  [/^\/gov\/api\/outbox/, "outbox"],
];

async function api(path, opts) {
  if (FIXTURES) {
    if (opts && opts.method === "POST") throw new Error("Actions need the live server (fixtures mode is read-only).");
    const hit = FIXTURE_FILES.find(([re]) => re.test(path.split("?")[0]));
    if (!hit) throw new Error("No fixture for " + path);
    return (await fetch("../fixtures/" + hit[1] + ".json")).json();
  }
  const r = await fetch(path, opts);
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error((data.error || ("returned " + r.status)) + (data.detail ? ": " + data.detail : ""));
  return data;
}
const post = (path, body) => api(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

function el(tag, attrs, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) k === "onclick" ? n.addEventListener("click", v) : n.setAttribute(k, v);
  for (const c of kids.flat()) n.append(c instanceof Node ? c : document.createTextNode(c ?? ""));
  return n;
}
// Show people-friendly text: ISO timestamps read as "2026-11-20 18:00:00".
const nice = c => (typeof c === "string" && /^\d{4}-\d\d-\d\dT\d\d:\d\d/.test(c)) ? c.replace("T", " ") : c;
const table = (head, rows) => el("table", {}, el("tr", {}, head.map(h => el("th", {}, h))), rows.map(r => el("tr", {}, r.map(c => el("td", {}, nice(c))))));
const ACTION_LABELS = { null_fields: "blank the personal fields", redact_text: "redact in the text", delete_key: "remove the entry", anonymise: "anonymise", delete_row: "delete the row", retain: "keep (not personal enough to erase)" };
const LIMITS = ["Copies held by third parties, for example the SMS provider.", "Exports, screenshots or files copied outside the app.",
  "Backup media other than the backup file in data/backups.", "Direct edits on the host by someone with file access.",
  "The actor is taken from a request header and the data-principal check is a demo PIN, not real sign-in.",
  "Hindi and Kannada notices are first drafts for review. Retention values and tax-record reasons are assumptions."];
const limitsPanel = () => el("section", { class: "limits", "aria-label": "What this tool cannot do" },
  el("h3", {}, "What this tool cannot do"), el("ul", {}, LIMITS.map(x => el("li", {}, x))));

// ---------- language (consent controls only; staff views stay in English) ----------
const STR = {
  en: { tab_consent: "Consent", tab_erasure: "Erasure history", tab_incidents: "Incidents",
    title: u => "Consent for " + u, intro: "Each purpose is a separate choice. Allow and stop use the same button.",
    purpose: "Purpose", fields: "Fields", state: "State", controls: "Action it controls", allow: "Allow", stop: "Stop",
    granted: "granted", withdrawn: "withdrawn", not_recorded: "not recorded",
    recorded_only: "recorded only (nothing in this app to block)",
    draft: "" },
  hi: { tab_consent: "सहमति", tab_erasure: "डेटा मिटाना", tab_incidents: "घटनाएँ",
    title: u => u + " की सहमति", intro: "हर उद्देश्य अलग से चुना जाता है। अनुमति देने और रोकने के लिए एक ही बटन है।",
    purpose: "उद्देश्य", fields: "जानकारी", state: "स्थिति", controls: "यह किस काम को नियंत्रित करता है", allow: "अनुमति दें", stop: "रोकें",
    granted: "अनुमति दी गई", withdrawn: "वापस ली गई", not_recorded: "दर्ज नहीं",
    recorded_only: "सिर्फ़ दर्ज होता है (इस ऐप में रोकने के लिए कुछ नहीं)",
    draft: "हिंदी पाठ पहला मसौदा है और समीक्षा के लिए है। कर्मचारी वाले पन्ने अंग्रेज़ी में रहते हैं।" },
  kn: { tab_consent: "ಒಪ್ಪಿಗೆ", tab_erasure: "ಅಳಿಸುವಿಕೆ", tab_incidents: "ಘಟನೆಗಳು",
    title: u => u + " ಅವರ ಒಪ್ಪಿಗೆ", intro: "ಪ್ರತಿ ಉದ್ದೇಶವನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ಆರಿಸಲಾಗುತ್ತದೆ. ಅನುಮತಿ ನೀಡಲು ಮತ್ತು ನಿಲ್ಲಿಸಲು ಒಂದೇ ಬಟನ್ ಇದೆ.",
    purpose: "ಉದ್ದೇಶ", fields: "ಮಾಹಿತಿ", state: "ಸ್ಥಿತಿ", controls: "ಇದು ನಿಯಂತ್ರಿಸುವ ಕೆಲಸ", allow: "ಅನುಮತಿಸಿ", stop: "ನಿಲ್ಲಿಸಿ",
    granted: "ಅನುಮತಿ ನೀಡಲಾಗಿದೆ", withdrawn: "ಹಿಂಪಡೆಯಲಾಗಿದೆ", not_recorded: "ದಾಖಲಾಗಿಲ್ಲ",
    recorded_only: "ಕೇವಲ ದಾಖಲಾಗುತ್ತದೆ (ಈ ಆ್ಯಪ್‌ನಲ್ಲಿ ತಡೆಯಲು ಏನೂ ಇಲ್ಲ)",
    draft: "ಕನ್ನಡ ಪಠ್ಯ ಮೊದಲ ಕರಡು, ಪರಿಶೀಲನೆಗಾಗಿ. ಸಿಬ್ಬಂದಿ ಪುಟಗಳು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿವೆ." },
};
const PURPOSE_NAMES = {
  marketing_sms: { en: "Marketing SMS", hi: "मार्केटिंग SMS", kn: "ಮಾರ್ಕೆಟಿಂಗ್ SMS" },
  marketing_email: { en: "Marketing email", hi: "मार्केटिंग ईमेल", kn: "ಮಾರ್ಕೆಟಿಂಗ್ ಇಮೇಲ್" },
  analytics: { en: "Analytics", hi: "एनालिटिक्स", kn: "ಅನಾಲಿಟಿಕ್ಸ್" },
};
let lang = (() => { try { return localStorage.getItem("cm_lang") || "en"; } catch (e) { return "en"; } })();
if (!STR[lang]) lang = "en";
const t = k => (STR[lang] && STR[lang][k] != null) ? STR[lang][k] : STR.en[k];
const purposeName = p => (PURPOSE_NAMES[p] && PURPOSE_NAMES[p][lang]) || p;

// ---------- live lineage map ----------
const SVGNS = "http://www.w3.org/2000/svg";
function svg(tag, attrs, ...kids) {
  const n = document.createElementNS(SVGNS, tag);
  for (const [k, v] of Object.entries(attrs || {})) n.setAttribute(k, v);
  for (const c of kids.flat()) n.append(c instanceof Node ? c : document.createTextNode(c ?? ""));
  return n;
}
const BEFORE_KEY = "cm_before_" + USER;
const readBefore = () => { try { return JSON.parse(sessionStorage.getItem(BEFORE_KEY) || "null"); } catch (e) { return null; } };
const clip = (s, n) => s.length > n ? s.slice(0, n - 1) + "…" : s;
const placeName = loc => { const parts = loc.split(/[:\/]/).filter(Boolean); const n = parts[parts.length - 1]; return n.includes("*") ? n : n.replace(/\.json$/, ""); };
function nodeState(row, before) {
  const was = before ? before[row.location] : null;
  if (row.found > 0 && row.action === "retain") return { key: "kept", label: row.found + " kept" };
  if (row.found > 0) return { key: "holds", label: row.found + " found" };
  if (was > 0) return { key: "cleared", label: "cleared (was " + was + ")" };
  return { key: "none", label: "none found" };
}
function lineageMap(summary, before) {
  const W = 720, H = 450, cx = 360, cy = 225, rx = 272, ry = 168, bw = 148, bh = 46;
  const g = svg("svg", { viewBox: "0 0 " + W + " " + H, class: "lmap", role: "img",
    "aria-label": "Map of " + summary.length + " places searched for " + USER + ". The table below lists the same places." });
  const edges = svg("g", {}), nodes = svg("g", {});
  summary.forEach((row, i) => {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / summary.length;
    const x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a);
    const st = nodeState(row, before);
    edges.append(svg("line", { x1: cx, y1: cy, x2: x, y2: y, class: "edge " + st.key }));
    nodes.append(svg("g", { class: "node " + st.key, transform: "translate(" + (x - bw / 2).toFixed(1) + " " + (y - bh / 2).toFixed(1) + ")" },
      svg("title", {}, row.location + ": " + st.label),
      svg("rect", { width: bw, height: bh, rx: 8 }),
      svg("text", { x: bw / 2, y: 19, "text-anchor": "middle", class: "n1" }, clip(placeName(row.location), 23)),
      svg("text", { x: bw / 2, y: 35, "text-anchor": "middle", class: "n2" }, row.layer + " · " + st.label)));
  });
  g.append(edges, nodes,
    svg("circle", { cx, cy, r: 54, class: "hub" }),
    svg("text", { x: cx, y: cy - 2, "text-anchor": "middle", class: "hub1" }, USER),
    svg("text", { x: cx, y: cy + 16, "text-anchor": "middle", class: "hub2" }, "one person"));
  return g;
}
const LEGEND = [["holds", "Still holds this person's data"], ["kept", "Kept on purpose (traffic log)"], ["cleared", "Cleared by erasure"], ["none", "Searched, nothing found"]];
const legend = () => el("ul", { class: "legend", "aria-label": "Map legend" }, LEGEND.map(([k, txt]) => el("li", {}, el("span", { class: "sw " + k }), txt)));
const stamp = () => new Date().toLocaleTimeString();
let lastLin = null, liveOn = false, liveTimer = null;

async function paintLineage(box, stampEl) {
  const lin = await api("/gov/api/lineage/" + USER);
  lastLin = lin;
  const before = readBefore();
  const holding = lin.summary.filter(r => r.found > 0 && r.action !== "retain").length;
  const kept = lin.summary.filter(r => r.found > 0 && r.action === "retain").length;
  box.replaceChildren(
    el("div", { class: "tiles" },
      el("div", { class: "tile" }, el("b", {}, String(lin.summary.length)), "places searched"),
      el("div", { class: "tile" }, el("b", { class: holding ? "bad" : "ok" }, String(holding)), "still hold this person's data"),
      el("div", { class: "tile" }, el("b", {}, String(kept)), "kept on purpose")),
    lineageMap(lin.summary, before), legend(),
    table(["Layer", "Location", "Records found", "On erasure"], lin.summary.map(r => [r.layer, r.location, r.found === 0 ? "searched, none found" : r.found, ACTION_LABELS[r.action] || r.action])));
  if (stampEl) stampEl.textContent = "Last scan " + stamp();
  return lin;
}
function setLive(on, box, stampEl) {
  liveOn = on; clearInterval(liveTimer); liveTimer = null;
  if (on) liveTimer = setInterval(async () => { if (document.hidden) return; try { await paintLineage(box, stampEl); } catch (e) { stampEl.textContent = "Scan failed: " + e.message; } }, 5000);
}


const tabs = {
  async consent(view) {
    const [c, v] = await Promise.all([api("/gov/api/consent/" + USER), api("/gov/api/ledger/verify")]);
    view.append(el("h2", {}, t("title")(c.user_id)), el("p", { class: "muted" }, t("intro")));
    if (t("draft")) view.append(el("p", { class: "muted", lang: lang }, t("draft")));
    view.append(table([t("purpose"), t("fields"), t("state"), t("controls"), ""], c.purposes.map(p => [
      purposeName(p.purpose), p.fields.join(", ") || "-", t(p.state) || p.state, p.enforced_action || t("recorded_only"),
      el("button", { class: "act" + (p.state === "granted" ? " alt" : ""), onclick: async () => {
        await post("/gov/api/consent/" + USER, { purpose: p.purpose, action: p.state === "granted" ? "withdraw" : "grant", actor: "data_principal", verified_by: "demo_pin" });
        render("consent");
      } }, p.state === "granted" ? t("stop") : t("allow"))])));
    const l = await api("/gov/api/ledger?subject=" + USER + "&limit=50");
    view.append(el("h3", {}, "Consent log"), el("p", {}, "Chain check: ", el("span", { class: v.ok ? "ok" : "bad" }, v.ok ? "intact (" + v.length + " events)" : "broken at event " + v.broken_at)),
      table(["#", "Time", "Event", "Purpose", "Hash"], l.events.map(e => [e.seq, e.ts, e.type, e.purpose || "-", e.hash.slice(0, 12) + "..."])));
    const m = await api("/gov/api/minors");
    const shown = m.minors.filter(x => x.in_marketing_list).slice(0, 10);
    view.append(el("h3", {}, "Children's data (under 18)"),
      el("p", {}, String(m.total_minors), " users are under 18. ", String(m.in_marketing_list), " of them are on the marketing list, and ",
        el("strong", { class: m.unverified_in_marketing_list ? "bad" : "ok" }, String(m.unverified_in_marketing_list)),
        " of those have no verified guardian. Marketing to them stays blocked until a guardian is verified."),
      shown.length ? table(["User", "Marketing consent", "Guardian verified", "Marketing allowed", "Reason"],
        shown.map(x => [x.user_id, x.consent_state, x.guardian_verified ? "yes" : "no", x.marketing_allowed ? "yes" : "no", x.block_reason || "-"])) : "",
      m.in_marketing_list > shown.length ? el("p", { class: "muted" }, "Showing " + shown.length + " of " + m.in_marketing_list + ".") : "");
  },
  async erasure(view) {
    const flash = sessionStorage.getItem("cm_flash");
    if (flash) { sessionStorage.removeItem("cm_flash"); view.append(el("p", { class: "flash", role: "status" }, flash)); }
    const er = await api("/gov/api/erasure");
    const alreadyDone = er.requests.some(r => r.status === "completed");
    view.append(el("h2", {}, "Where this person's data lives"));
    const lineBox = el("div", { id: "linebox", "aria-live": "polite" });
    const stampEl = el("span", { class: "muted" });
    const live = el("input", { type: "checkbox", id: "live" });
    live.checked = liveOn;
    live.addEventListener("change", () => setLive(live.checked, lineBox, stampEl));
    view.append(el("div", { class: "controls" },
      el("button", { class: "act alt", onclick: async () => { try { await paintLineage(lineBox, stampEl); } catch (e) { stampEl.textContent = "Scan failed: " + e.message; } } }, "Re-scan now"),
      el("label", {}, live, " Live: re-scan every 5 seconds"), stampEl), lineBox);
    await paintLineage(lineBox, stampEl);
    if (liveOn) setLive(true, lineBox, stampEl);
    const eraseBtn = el("button", { class: "act", onclick: async ev => {
      if (!confirm("Erase all personal data for " + USER + "?")) return;
      const btn = ev.currentTarget; btn.disabled = true;
      const rows = lastLin.summary;
      sessionStorage.setItem(BEFORE_KEY, JSON.stringify(Object.fromEntries(rows.map(r => [r.location, r.found]))));
      const panel = el("div", { class: "working", role: "status" }, el("span", { class: "spin", "aria-hidden": "true" }),
        " Erasing. All or nothing: scan, snapshot, apply, re-scan, check totals, sign. If any step fails, everything is put back.");
      btn.after(panel);
      try {
        const r = await post("/gov/api/erasure/" + USER, { trigger: "on_demand", dry_run: false, verified_by: "demo_pin" });
        const changed = rows.filter(x => x.found > 0 && x.action !== "retain");
        const n = changed.reduce((a, x) => a + x.found, 0), kept = rows.filter(x => x.found > 0 && x.action === "retain").reduce((a, x) => a + x.found, 0);
        sessionStorage.setItem("cm_flash", "Erased " + n + " records in " + changed.length + " places" + (kept ? "; " + kept + " traffic-log line kept on purpose" : "") +
          ". Certificate " + r.cert_id + ". Checks passed: re-scan clean, no orphaned orders or tickets, order totals unchanged.");
      } catch (e) { sessionStorage.removeItem(BEFORE_KEY); alert("Erasure did not complete: " + e.message); }
      render("erasure");
    } }, alreadyDone ? "Already erased" : "Erase my data");
    if (alreadyDone) eraseBtn.disabled = true;
    view.append(eraseBtn,
      el("h3", {}, "Erasure history"),
      table(["Request", "Trigger", "Status", "Completed", "Certificate", "Check"], er.requests.map(r => {
        const result = el("span", { class: "muted", "aria-live": "polite" });
        return [r.request_id, r.trigger, r.status, r.completed_at || "-",
          r.cert_id ? el("a", { href: FIXTURES ? "#" : "/gov/api/certificates/" + r.cert_id + ".html", target: "_blank" }, r.cert_id) : "-",
          r.cert_id ? el("span", {}, el("button", { class: "act alt", onclick: async () => {
            try {
              const v = await api("/gov/api/certificates/" + r.cert_id + "/verify");
              const good = v.valid && v.ledger_ok && v.ledger_anchored;
              result.className = good ? "ok" : "bad";
              result.textContent = " " + (good ? "Signature valid, ledger intact, certificate tied to the log" : "Check failed: signature " + (v.valid ? "ok" : "BAD") + ", ledger " + (v.ledger_ok ? "ok" : "BROKEN") + ", anchored " + (v.ledger_anchored ? "yes" : "NO"));
            } catch (e) { result.className = "bad"; result.textContent = " " + e.message; }
          } }, "Verify"), result) : "-"];
      })));
    const ar = await api("/gov/api/at-rest-scan");
    view.append(el("h3", {}, "Exported file check"),
      ar.exists
        ? el("p", {}, ar.location + ": " + ar.total_rows + " rows. ", el("strong", {}, ar.rows_without_pii + " rows are blanked"), " (people who were erased). The other " + ar.rows_with_pii + " rows belong to customers who have not asked for erasure, so they are kept. Fields checked: " + ar.pii_fields.join(", ") + ".")
        : el("p", { class: "muted" }, "The export file was not found."));
    if (lastLin.possible_matches.length) view.append(el("p", { class: "muted" }, lastLin.possible_matches.length + " possible name-only matches are listed for human review and are never erased automatically."));
  },
  async incidents(view) {
    const d = await api("/gov/api/incidents");
    view.append(el("h2", {}, "Incidents"));
    if (!d.incidents.length) view.append(el("p", {}, "No incidents."));
    for (const i of d.incidents) {
      view.append(el("h3", {}, i.id + " (" + i.severity + ")"),
        el("p", {}, "Actor ", el("strong", {}, i.actor), " at ", i.detected_at, ". People affected: ", String(i.people_count), ". Regulator detailed report due: ", i.board_report_due, "."),
        table(["Rule", "Score", "Why"], i.rules_fired.map(r => [r.rule, r.score, r.why])),
        el("p", {}, "Fields exposed: ", i.fields.join(", ")));
      const lang = el("select", { "aria-label": "Alert language" }, ["en", "hi", "kn"].map(l => el("option", { value: l }, l)));
      const out = el("pre", {}, "Choose a language to preview the alert for " + USER + ".");
      lang.addEventListener("change", async () => { const a = await api("/gov/api/incidents/" + i.id + "/alerts?lang=" + lang.value + "&user=" + USER); out.textContent = typeof a === "string" ? a : (a[lang.value] || a.text || JSON.stringify(a)); });
      view.append(el("label", {}, "Alert preview language: "), lang, out,
        el("button", { class: "act alt", onclick: async () => { const r = await api("/gov/api/incidents/" + i.id + "/regulator-draft"); out.textContent = r.markdown || JSON.stringify(r, null, 1); } }, "Show regulator report draft"));
    }
  },
};

let current = "consent";
function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll("nav button").forEach(b => { b.textContent = t("tab_" + b.dataset.tab); });
  const sel = document.getElementById("lang"); if (sel) sel.value = lang;
}
async function render(name) {
  current = name; clearInterval(liveTimer); liveTimer = null;
  applyLang();
  const view = document.getElementById("view");
  view.replaceChildren();
  document.querySelectorAll("nav button").forEach(b => b.setAttribute("aria-selected", String(b.dataset.tab === name)));
  try { await tabs[name](view); } catch (e) { view.append(el("p", { class: "bad" }, "Could not load: " + e.message)); }
  view.append(limitsPanel(), el("p", { class: "muted" }, GUIDANCE));
}
document.getElementById("banner").textContent = GUIDANCE + (FIXTURES ? " (Showing sample data.)" : "");
document.querySelectorAll("nav button").forEach(b => b.addEventListener("click", () => render(b.dataset.tab)));
render("consent");
document.getElementById("lang").addEventListener("change", e => {
  lang = e.target.value; try { localStorage.setItem("cm_lang", lang); } catch (err) { /* private mode */ }
  render(current);
});
