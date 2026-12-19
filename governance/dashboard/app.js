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

const tabs = {
  async consent(view) {
    const [c, v] = await Promise.all([api("/gov/api/consent/" + USER), api("/gov/api/ledger/verify")]);
    view.append(el("h2", {}, "Consent for " + c.user_id), el("p", { class: "muted" }, "Each purpose is a separate choice. Allow and stop use the same button."));
    view.append(table(["Purpose", "Fields", "State", "Action it controls", ""], c.purposes.map(p => [
      p.purpose, p.fields.join(", ") || "-", p.state, p.enforced_action || "recorded only (nothing in this app to block)",
      el("button", { class: "act" + (p.state === "granted" ? " alt" : ""), onclick: async () => {
        await post("/gov/api/consent/" + USER, { purpose: p.purpose, action: p.state === "granted" ? "withdraw" : "grant", actor: "data_principal", verified_by: "demo_pin" });
        render("consent");
      } }, p.state === "granted" ? "Stop" : "Allow")])));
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
    const [lin, er] = await Promise.all([api("/gov/api/lineage/" + USER), api("/gov/api/erasure")]);
    view.append(el("h2", {}, "Where this person's data lives"),
      table(["Layer", "Location", "Records found", "On erasure"], lin.summary.map(r => [r.layer, r.location, r.found === 0 ? "searched, none found" : r.found, ACTION_LABELS[r.action] || r.action])),
      el("button", { class: "act", onclick: async () => { if (confirm("Erase all personal data for " + USER + "?")) { try { await post("/gov/api/erasure/" + USER, { trigger: "on_demand", dry_run: false, verified_by: "demo_pin" }); } catch (e) { alert("Erasure did not complete: " + e.message); } render("erasure"); } } }, "Erase my data"),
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
    if (lin.possible_matches.length) view.append(el("p", { class: "muted" }, lin.possible_matches.length + " possible name-only matches are listed for human review and are never erased automatically."));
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

async function render(name) {
  const view = document.getElementById("view");
  view.replaceChildren();
  document.querySelectorAll("nav button").forEach(b => b.setAttribute("aria-selected", String(b.dataset.tab === name)));
  try { await tabs[name](view); } catch (e) { view.append(el("p", { class: "bad" }, "Could not load: " + e.message)); }
  view.append(limitsPanel(), el("p", { class: "muted" }, GUIDANCE));
}
document.getElementById("banner").textContent = GUIDANCE + (FIXTURES ? " (Showing sample data.)" : "");
document.querySelectorAll("nav button").forEach(b => b.addEventListener("click", () => render(b.dataset.tab)));
render("consent");
