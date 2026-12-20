// All data comes from the contract endpoints in docs/PLAN.md. With ?fixtures=1 it reads sample JSON instead.
import { simApi, simRaw } from "./staticSim.js";
export const USER = "user_402";
const DEFAULT_CLOUD_API = "https://consentmesh-app-production.up.railway.app";
const qp = new URLSearchParams(location.search);
const rawApi = (qp.get("api") || "").trim().replace(/\/+$/, "");
const explicitApi = /^https?:\/\/[^/\s]+/i.test(rawApi) ? rawApi : "";
const forceStatic = qp.has("fixtures") || qp.get("static") === "1";
export const API_BASE = forceStatic
  ? ""
  : explicitApi || (import.meta.env.VITE_STATIC_MODE === "1" ? DEFAULT_CLOUD_API : "");
export const FIXTURES = forceStatic
  ? true
  : API_BASE
    ? false
    : import.meta.env.VITE_STATIC_MODE === "1";
export const assetUrl = path => API_BASE + path;
export const STORY_URL = (() => {
  const base = import.meta.env.VITE_STATIC_MODE === "1"
    ? (import.meta.env.BASE_URL || "/")
    : "/story/";
  if (explicitApi) return base + "?api=" + encodeURIComponent(explicitApi);
  if (forceStatic) return base + "?static=1";
  return base;
})();
export const fixtureUrl = name => (import.meta.env.BASE_URL || "/gov/").replace(/\/?$/, "/") + "fixtures/" + name;
export const GUIDANCE = "Guidance only. This tool helps with privacy tasks; it does not make any organisation legally compliant and is not legal advice.";

const FIXTURE_FILES = [
  [/^\/gov\/api\/datamap$/, "datamap"], [/^\/gov\/api\/consent\//, "consent_user_402"],
  [/^\/gov\/api\/ledger\/verify/, "ledger_verify"], [/^\/gov\/api\/ledger/, "ledger"],
  [/^\/gov\/api\/lineage\//, "lineage_user_402"], [/^\/gov\/api\/erasure\/[^/]+\/summary/, "erasure_summary"],
  [/^\/gov\/api\/legal-hold\//, "legal_hold"], [/^\/gov\/api\/vendor\//, "vendor_status"],
  [/^\/gov\/api\/dpdp-readiness/, "dpdp_readiness"], [/^\/gov\/api\/hold\//, "hold_status"],
  [/^\/gov\/api\/notice$/, "notice"], [/^\/gov\/api\/erasure$/, "erasure"],
  [/^\/gov\/api\/certificates\/[^/]+\/verify$/, "cert_verify"], [/^\/gov\/api\/minors$/, "minors"],
  [/^\/gov\/api\/at-rest-scan$/, "at_rest_scan"], [/^\/gov\/api\/certificates\//, "certificate"],
  [/^\/gov\/api\/incidents\/[^/]+\/alerts/, "alerts_user_402"],
  [/^\/gov\/api\/incidents\/[^/]+\/regulator-draft/, "regulator_draft"], [/^\/gov\/api\/incidents/, "incidents"],
  [/^\/gov\/api\/outbox/, "outbox"],
];

export const getActiveUser = session => (session && session.subjectId) || USER;
export const getVerifiedBy = session => (session && session.verifiedBy) || "demo_pin";

export async function api(path, opts) {
  if (FIXTURES) {
    const simmed = await simApi(path, opts, fixtureUrl);
    if (simmed !== null) return simmed;
    const clean = path.split("?")[0];
    if (clean === "/gov/api/health") return { ok: true, guidance: GUIDANCE };
    if (clean === "/gov/api/pubkey") return { algorithm: "Ed25519", fingerprint: "fixture-demo-key", public_key_b64: "" };
    const hit = FIXTURE_FILES.find(([re]) => re.test(clean));
    if (!hit) throw new Error("No sample data for " + path);
    return (await fetch(fixtureUrl(hit[1] + ".json"))).json();
  }
  const r = await fetch(API_BASE + path, opts);
  const data = await r.json().catch(() => ({}));
  if (!r.ok) {
    const err = new Error((data.error || "returned " + r.status) + (data.detail ? ": " + data.detail : ""));
    err.status = r.status; err.data = data;
    throw err;
  }
  return data;
}
export const post = (path, body) => api(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

// Direct calls to the shop server (SMS send test, sandbox export). In sample mode they run in the browser.
export const rawFetch = (url, opts) => (FIXTURES ? simRaw(url, opts, fixtureUrl) : fetch(API_BASE + url, opts));
