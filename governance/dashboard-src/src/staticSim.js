// Browser-only stand-in for the governance server, used by the static GitHub Pages build (and ?fixtures=1).
// It starts from the synthetic fixture files and keeps changes in this tab only (sessionStorage), so every
// switch on the sample site really updates: consent, the blocked-send test, the ledger chain, the one-time code,
// erasure, the provider outage and retry, and the Rule 8(3) demo switch. Nothing is sent anywhere.
// The real server remains the source of truth; this only exists so a visitor can click around without one.

const KEY = "cm_static_sim_v1";
const GENESIS = "0".repeat(64);
const DEMO_CODE = "402402";
const USER = "user_402";

let fx = null;      // fixtures, loaded once
let st = null;      // mutable state

const clone = x => JSON.parse(JSON.stringify(x));
const nowIso = (ms = Date.now()) => {
  // local time with its UTC offset, like the server writes (e.g. 2026-12-20T11:20:05+05:30)
  const d = new Date(ms), off = -d.getTimezoneOffset(), p = n => String(Math.floor(Math.abs(n))).padStart(2, "0");
  const local = new Date(ms + off * 60000).toISOString().slice(0, 19);
  return local + (off >= 0 ? "+" : "-") + p(off / 60) + ":" + p(off % 60);
};
const simNow = () => Date.now() + (st ? st.clockDays : 0) * 864e5;
const day = ms => nowIso(ms).slice(0, 10);

async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
}

async function loadFixtures(fixtureUrl) {
  if (fx) return;
  const names = ["consent_user_402", "ledger", "lineage_user_402", "vendor_status", "hold_status", "erasure",
    "legal_hold", "certificate", "erasure_summary", "dpdp_readiness", "cert_verify"];
  const got = await Promise.all(names.map(n => fetch(fixtureUrl(n + ".json")).then(r => r.json())));
  fx = Object.fromEntries(names.map((n, i) => [n, got[i]]));
  try { st = JSON.parse(sessionStorage.getItem(KEY) || "null"); } catch { st = null; }
  if (!st) {
    st = {
      consent: Object.fromEntries(fx.consent_user_402.purposes.map(p => [p.purpose, { state: p.state, at: p.updated_at }])),
      events: clone(fx.ledger.events),
      erased: false, outage: false, vendor: clone(fx.vendor_status), cert: null, requests: [], rule83: "auto", clockDays: 0, holds: [],
    };
  }
}

const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(st)); } catch { /* private mode */ } };

async function addEvent(type, purpose, details) {
  const prev = st.events.length ? st.events[st.events.length - 1] : null;
  const seq = prev ? prev.seq + 1 : 1;
  const ref = (prev && prev.subject_ref) || (fx.ledger.events[0] && fx.ledger.events[0].subject_ref) || "";
  const ts = nowIso();
  const body = { actor: "data_principal", details: details || {}, purpose: purpose || null, sim_ts: ts.slice(0, 19), subject_ref: ref, ts, type };
  const payload_json = JSON.stringify(body); // keys already in sorted order
  const prev_hash = prev ? prev.hash : GENESIS;
  const hash = await sha256(prev_hash + payload_json);
  const ev = { ...body, seq, payload_json, prev_hash, hash };
  st.events.push(ev);
  return ev;
}

async function verifyChain() {
  let prev = GENESIS, head = GENESIS;
  for (const e of st.events) {
    // fixture rows were hashed by the real server with the same rule, so one check covers both
    if (e.prev_hash !== prev || (await sha256(prev + e.payload_json)) !== e.hash) {
      return { ok: false, length: st.events.length, head, broken_at: e.seq };
    }
    prev = head = e.hash;
  }
  return { ok: true, length: st.events.length, head, broken_at: null };
}

function err(msg, status, data) { const e = new Error(msg); e.status = status; e.data = data || {}; return e; }

function consentView() {
  const c = clone(fx.consent_user_402);
  c.purposes.forEach(p => { const s = st.consent[p.purpose]; if (s) { p.state = s.state; p.updated_at = s.at; } });
  return c;
}

function lineageView() {
  const l = clone(fx.lineage_user_402);
  if (!st.erased) return l;
  l.summary.forEach(r => {
    if (r.action === "retain") return;
    if (r.layer === "third_party") { r.found = st.vendor.status === "acknowledged" ? 0 : r.found; return; }
    r.found = 0;
  });
  l.findings = l.findings.filter(f => f.location.startsWith("logs/access") || f.layer === "third_party" && st.vendor.status !== "acknowledged");
  return l;
}

function holdView() {
  const h = clone(fx.hold_status);
  const on = st.rule83 === "on";
  h.rule_8_3 = { ...h.rule_8_3, mode: st.rule83, override: on ? "on" : null, active: on || day(simNow()) >= h.rule_8_3.effective_from, as_of: day(simNow()) };
  h.holds = clone(st.holds);
  return h;
}

export async function simApi(path, opts, fixtureUrl) {
  await loadFixtures(fixtureUrl);
  const method = (opts && opts.method) || "GET";
  const clean = path.split("?")[0];
  const q = new URLSearchParams(path.split("?")[1] || "");
  let body = {};
  try { body = opts && opts.body ? JSON.parse(opts.body) : {}; } catch { body = {}; }
  const m = re => clean.match(re);

  if (method === "POST") {
    if (m(/^\/gov\/api\/consent\//)) {
      const purpose = body.purpose, grant = body.action === "grant";
      st.consent[purpose] = { state: grant ? "granted" : "withdrawn", at: nowIso() };
      const ev = await addEvent(grant ? "consent.granted" : "consent.withdrawn", purpose);
      save();
      return { ok: true, seq: ev.seq, purpose, state: st.consent[purpose].state };
    }
    if (clean === "/gov/api/otp/request") return { demo_code: DEMO_CODE, expires_in_s: 300, mock: true };
    if (m(/^\/gov\/api\/erasure\/[^/]+\/vendor-retry$/)) {
      st.outage = false;
      st.vendor = { ...st.vendor, status: "acknowledged", attempts: (st.vendor.attempts || 0) + 1, last_error: null, next_retry_at: null, fail_next: 0 };
      st.requests.forEach(r => { r.vendor_status = "acknowledged"; });
      await addEvent("vendor.acknowledged", null);
      save();
      return st.vendor;
    }
    if (m(/^\/gov\/api\/erasure\/[^/]+$/)) {
      if (String(body.otp || "") !== DEMO_CODE) throw err("one-time code not accepted", 403);
      if (st.erased) throw err("this person was already erased in this demo", 409);
      st.erased = true;
      let hold = null;
      if (st.rule83 === "on") {
        const del = day(simNow() + 365 * 864e5);
        st.holds = [{ sealed_at: nowIso(simNow()), categories: { db: 5, log: 9 }, items_total: 14, items_remaining: 14,
          next_delete_after: del, last_delete_after: del, status: "held", purged_at: null, integrity_ok: true }];
        hold = { items: 14, first_delete_after: del, last_delete_after: del };
      }
      st.vendor = st.outage
        ? { ...st.vendor, status: "pending", attempts: 1, last_error: "HTTP 503 from sms_provider (mock)", next_retry_at: nowIso(), fail_next: 0 }
        : { ...st.vendor, status: "acknowledged", attempts: 1, last_error: null, next_retry_at: null };
      const id = "req_" + (await sha256(nowIso())).slice(0, 10);
      const cert_id = "cert_" + (await sha256(id)).slice(0, 12);
      st.cert = cert_id;
      st.requests.unshift({ request_id: id, subject_ref: st.events[0].subject_ref, trigger: "on_demand", status: "completed", vendor_status: st.vendor.status, requested_at: nowIso(), completed_at: nowIso(), cert_id });
      await addEvent("erasure.completed", null, { request_id: id });
      save();
      return { request_id: id, cert_id, duration_ms: 1100 + Math.round(Math.random() * 400), hold, status: st.requests[0].status };
    }
    if (clean === "/gov/api/demo/rule-8-3") { st.rule83 = body.mode === "on" ? "on" : "auto"; save(); return holdView().rule_8_3; }
    if (clean === "/gov/api/demo/vendor-fault") { st.outage = !!body.fail_next; save(); return { fail_next: st.outage ? 1 : 0 }; }
    if (clean === "/gov/api/clock") { st.clockDays = body.reset ? 0 : st.clockDays + (body.advance_days || 0); save(); return { sim_now: nowIso(simNow()) }; }
    if (clean === "/gov/api/hold/purge") {
      let purged = 0;
      st.holds.forEach(h => {
        if (h.status === "held" && day(simNow()) >= h.last_delete_after) {
          purged += h.items_remaining; h.items_remaining = 0; h.status = "purged"; h.purged_at = day(simNow()); h.integrity_ok = null;
        }
      });
      if (purged) await addEvent("hold.purged", null, { items: purged });
      save();
      return { purged_items: purged, as_of: day(simNow()) };
    }
    throw err("This action is not available in the sample site: " + path, 400);
  }

  // GET
  if (m(/^\/gov\/api\/consent\//)) return consentView();
  if (clean === "/gov/api/ledger/verify") return verifyChain();
  if (clean === "/gov/api/ledger") return { events: clone(st.events) };
  if (m(/^\/gov\/api\/lineage\//)) return lineageView();
  if (m(/^\/gov\/api\/vendor\//)) return clone(st.vendor);
  if (m(/^\/gov\/api\/hold\//)) return holdView();
  // only this visitor's own requests, so the sample person can be erased once per browser tab
  if (clean === "/gov/api/erasure") return { requests: clone(st.requests) };
  if (clean === "/gov/api/dpdp-readiness") {
    const d = clone(fx.dpdp_readiness), asOf = q.get("as_of") || day(Date.now());
    d.as_of = asOf;
    d.days_left = Math.max(0, Math.round((Date.parse(d.deadline) - Date.parse(asOf)) / 864e5));
    d.deadline_passed = asOf >= d.deadline;
    return d;
  }
  if (m(/^\/gov\/api\/erasure\/[^/]+\/summary$/)) { const s = clone(fx.erasure_summary); s.vendor_status = st.vendor.status; return s; }
  if (m(/^\/gov\/api\/certificates\/[^/]+\/verify$/)) {
    const v = clone(fx.cert_verify); v.cert_id = clean.split("/")[4]; v.ledger_head_hash = st.events[st.events.length - 1].hash; return v;
  }
  if (m(/^\/gov\/api\/certificates\//)) { const c = clone(fx.certificate); if (st.cert) c.body.cert_id = st.cert; return c; }
  return null; // not handled here: caller falls back to the plain fixture files
}

// The two places the UI used to call the shop server directly with fetch().
export async function simRaw(url, opts, fixtureUrl) {
  await loadFixtures(fixtureUrl);
  const mk = (status, json) => ({ ok: status >= 200 && status < 300, status, statusText: String(status), json: async () => json });
  const sms = url.match(/^\/api\/marketing\/send\//);
  if (sms) {
    const state = st.consent.marketing_sms && st.consent.marketing_sms.state;
    if (state === "granted") return mk(200, { status: "queued (mock provider)" });
    const ev = await addEvent("send.blocked", "marketing_sms", { reason: state || "not_recorded" });
    save();
    return mk(403, { blocked: true, reason: state === "withdrawn" ? "consent_withdrawn" : "not_recorded", ledger_seq: ev.seq });
  }
  if (url.startsWith("/api/admin/export")) return mk(200, { ok: true, rows: 500, note: "sample incident already listed" });
  return mk(404, { error: "not available in the sample site" });
}

export const SIM_USER = USER;
