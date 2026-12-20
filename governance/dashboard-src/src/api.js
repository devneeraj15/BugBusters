// All data comes from the contract endpoints in docs/PLAN.md. With ?fixtures=1 it reads sample JSON instead.
export const USER = "user_402";
export const FIXTURES = new URLSearchParams(location.search).has("fixtures");
export const GUIDANCE = "Guidance only. This tool helps with privacy tasks; it does not make any organisation legally compliant and is not legal advice.";

const FIXTURE_FILES = [
  [/^\/gov\/api\/datamap$/, "datamap"], [/^\/gov\/api\/consent\//, "consent_user_402"],
  [/^\/gov\/api\/ledger\/verify/, "ledger_verify"], [/^\/gov\/api\/ledger/, "ledger"],
  [/^\/gov\/api\/lineage\//, "lineage_user_402"], [/^\/gov\/api\/erasure\/[^/]+\/summary/, "erasure_summary"], [/^\/gov\/api\/legal-hold\//, "legal_hold"],
  [/^\/gov\/api\/vendor\//, "vendor_status"], [/^\/gov\/api\/dpdp-readiness/, "dpdp_readiness"], [/^\/gov\/api\/hold\//, "hold_status"], [/^\/gov\/api\/notice$/, "notice"], [/^\/gov\/api\/erasure$/, "erasure"],
  [/^\/gov\/api\/certificates\/[^/]+\/verify$/, "cert_verify"], [/^\/gov\/api\/minors$/, "minors"],
  [/^\/gov\/api\/at-rest-scan$/, "at_rest_scan"], [/^\/gov\/api\/certificates\//, "certificate"],
  [/^\/gov\/api\/incidents\/[^/]+\/alerts/, "alerts_user_402"],
  [/^\/gov\/api\/incidents\/[^/]+\/regulator-draft/, "regulator_draft"], [/^\/gov\/api\/incidents/, "incidents"],
  [/^\/gov\/api\/outbox/, "outbox"],
];

export async function api(path, opts) {
  if (FIXTURES) {
    if (opts && opts.method === "POST") throw new Error("Actions need the live server (this is sample data).");
    const hit = FIXTURE_FILES.find(([re]) => re.test(path.split("?")[0]));
    if (!hit) throw new Error("No sample data for " + path);
    return (await fetch("/gov/fixtures/" + hit[1] + ".json")).json();
  }
  const r = await fetch(path, opts);
  const data = await r.json().catch(() => ({}));
  if (!r.ok) {
    const err = new Error((data.error || "returned " + r.status) + (data.detail ? ": " + data.detail : ""));
    err.status = r.status; err.data = data;
    throw err;
  }
  return data;
}
export const post = (path, body) => api(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
