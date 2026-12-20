// Plain-language names so a non-engineer can read the screen. Raw names stay available under "Technical details".
export const FIELD_LABELS = {
  "users.name": "Name", "users.phone": "Phone number", "users.email": "Email address", "users.address": "Home address",
  "users.city": "City", "users.dob": "Date of birth", "users.pincode": "PIN code",
  "marketing_list.name": "Name (marketing list)", "marketing_list.phone": "Phone number (marketing list)", "marketing_list.email": "Email (marketing list)",
  name: "Name", phone: "Phone number", email: "Email address", address: "Home address", city: "City", dob: "Date of birth", pincode: "PIN code",
  ship_address: "Delivery address", ship_phone: "Delivery phone",
};
export const fieldLabel = f => {
  if (FIXTURE_ANALYTICS.test(f)) return "Analytics event: " + f.split(".").pop().replace(/_/g, " ");
  return FIELD_LABELS[f] || f;
};
const FIXTURE_ANALYTICS = /^data\/analytics\//;

export const PURPOSES = {
  marketing_sms: { name: "Marketing text messages", does: "Lets the shop send this person promotional SMS." },
  marketing_email: { name: "Marketing emails", does: "Lets the shop send this person promotional email." },
  analytics: { name: "Usage analytics", does: "Lets the shop count this person's activity in its analytics." },
};

export const EVENT_LABELS = {
  "consent.granted": "Consent given", "consent.withdrawn": "Consent withdrawn", "action.blocked": "Action blocked (no consent)",
  "erasure.requested": "Deletion requested", "erasure.completed": "Deletion completed", "erasure.failed": "Deletion failed and was undone",
  "erasure.notice_sent": "Advance notice sent", "certificate.issued": "Deletion certificate issued",
  "incident.detected": "Possible data leak detected", "incident.alerts_drafted": "Alerts drafted", "incident.regulator_draft": "Regulator report drafted",
};
export const eventLabel = t => EVENT_LABELS[t] || t;

export const BLOCK_REASONS = {
  not_recorded: "no consent has been recorded yet", consent_withdrawn: "consent was withdrawn",
  minor_no_guardian: "this person is under 18 and has no verified guardian",
  minor_tracking_barred: "analytics tracking of anyone under 18 is not allowed, even with a guardian",
};
export const blockReason = r => BLOCK_REASONS[r] || r;

export const ACTION_LABELS = {
  null_fields: "blank the personal fields", redact_text: "redact in the text", delete_key: "remove the entry", anonymise: "anonymise",
  delete_row: "delete the row", retain: "keep (not personal enough to erase)",
  vendor_delete: "ask the provider to delete it (can fail and be retried)",
};

// The five kinds of place from the product story, plus files and backups. Rows are ordered by this list.
export const SINKS = ["Database", "Cache", "Analytics", "Logs", "Third party", "Files and backups"];
export const sinkOf = loc => {
  if (loc.startsWith("shop.db:")) return "Database";
  if (loc.startsWith("data/cache/")) return "Cache";
  if (loc.startsWith("data/analytics/")) return "Analytics";
  if (loc.startsWith("logs/")) return "Logs";
  if (loc.startsWith("vendor:")) return "Third party";
  return "Files and backups";
};
export const sortBySink = rows => [...rows].sort((a, b) => SINKS.indexOf(sinkOf(a.location)) - SINKS.indexOf(sinkOf(b.location)));
export const PLACE_LABELS = {
  "shop.db:users": "Customer accounts", "shop.db:orders": "Orders", "shop.db:tickets": "Support tickets", "shop.db:marketing_list": "Marketing list",
  "logs/app.log": "Application log", "logs/access.log": "Access log", "data/exports/orders_export_2026-11.json": "November orders export",
  "vendor:sms_provider": "SMS provider (mock)", "data/cache/session_cache.json": "Session cache", "data/backups/users_backup_2026-10-31.json": "Customer backup file", "data/analytics/events_*.json": "Analytics events",
};
export const placeLabel = loc => PLACE_LABELS[loc] || loc;

export const RULE_HELP = {
  "R-EXPORT": "Someone not on the approved list used the bulk-export feature.",
  "R-BULK": "A single request returned an unusually large number of records.",
  "R-NEWACTOR": "This account has never been seen in the access history before.",
  "R-OFFHOURS": "The access happened outside normal working hours.",
  "R-VELOCITY": "Many different people's records were read within a few minutes.",
};
export const SEVERITY = { high: "High", medium: "Medium", low: "Low" };

export const niceTime = ts => (typeof ts === "string" ? ts.replace("T", " ").replace(/\+\d\d:\d\d$/, "") : ts);
