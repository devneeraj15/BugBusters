export const FIELD_LABELS = {
  "users.name": "Name", "users.phone": "Phone", "users.email": "Email", "users.address": "Address",
  "users.city": "City", "users.dob": "Date of birth", "users.pincode": "PIN code",
  "marketing_list.name": "Marketing name", "marketing_list.phone": "Marketing phone", "marketing_list.email": "Marketing email",
  name: "Name", phone: "Phone", email: "Email", address: "Address", city: "City", dob: "Date of birth", pincode: "PIN code",
  ship_address: "Shipping address", ship_phone: "Shipping phone",
};

const ANALYTICS_RE = /^data\/analytics\//;
export const fieldLabel = f => {
  if (ANALYTICS_RE.test(f)) return "Event: " + f.split(".").pop().replace(/_/g, " ");
  return FIELD_LABELS[f] || f;
};

export const PURPOSES = {
  marketing_sms: { name: "Promotional SMS", does: "Send promotional offers and sale reminders by text message." },
  marketing_email: { name: "Marketing Email", does: "Send product announcements and seasonal campaigns by email." },
  analytics: { name: "Usage Analytics", does: "Include browsing, cart, and checkout events in store telemetry." },
};

export const EVENT_LABELS = {
  "consent.granted": "Consent allowed",
  "consent.withdrawn": "Consent withdrawn",
  "action.blocked": "Delivery blocked",
  "erasure.requested": "Erasure requested",
  "erasure.completed": "Erasure completed",
  "erasure.failed": "Erasure rolled back",
  "erasure.notice_sent": "Retention notice sent",
  "certificate.issued": "Certificate signed",
  "incident.detected": "Incident opened",
  "incident.alerts_drafted": "Alerts drafted",
  "incident.regulator_draft": "Regulator draft prepared",
};
export const eventLabel = t => EVENT_LABELS[t] || t;

export const BLOCK_REASONS = {
  not_recorded: "no consent recorded",
  consent_withdrawn: "consent withdrawn",
  minor_no_guardian: "under 18 without guardian verification",
  minor_tracking_barred: "analytics tracking of anyone under 18 is not allowed, even with a guardian",
};
export const blockReason = r => BLOCK_REASONS[r] || r;

export const ACTION_LABELS = {
  null_fields: "Blank PII fields",
  redact_text: "Scrub PII in text",
  delete_key: "Delete cache key",
  anonymise: "Anonymise row",
  delete_row: "Delete record",
  retain: "Retain (IDs only)",
  vendor_delete: "Request provider deletion (retryable)",
};

// The five kinds of place from the product story, plus files and backups.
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

export const PLACE_META = {
  "shop.db:users": { label: "Users table", group: "db" },
  "shop.db:orders": { label: "Orders table", group: "db" },
  "shop.db:tickets": { label: "Support tickets", group: "db" },
  "shop.db:marketing_list": { label: "Marketing list", group: "db" },
  "logs/app.log": { label: "App log", group: "logs" },
  "logs/access.log": { label: "Access log", group: "logs" },
  "vendor:sms_provider": { label: "SMS provider (mock)", group: "files" },
  "data/exports/orders_export_2026-11.json": { label: "Orders export", group: "files" },
  "data/cache/session_cache.json": { label: "Session cache", group: "files" },
  "data/backups/users_backup_2026-10-31.json": { label: "Users backup", group: "files" },
  "data/analytics/events_*.json": { label: "Analytics events", group: "files" },
};
export const placeLabel = loc => (PLACE_META[loc] && PLACE_META[loc].label) || loc;
export const placeGroup = loc => (PLACE_META[loc] && PLACE_META[loc].group) || "files";

export const RULE_HELP = {
  "R-EXPORT": "Bulk export endpoint invoked by an actor not on the allowlist.",
  "R-BULK": "Single response exceeded row threshold (>= 50 rows).",
  "R-NEWACTOR": "Actor has no prior reads in the access-log baseline.",
  "R-OFFHOURS": "Request executed outside Mon-Fri 09:00-18:00 window.",
  "R-VELOCITY": "Actor read > 30 distinct customer records within 10 minutes.",
};
export const SEVERITY = { high: "High", med: "Medium", medium: "Medium", low: "Low" };

export const niceTime = ts => (typeof ts === "string" ? ts.replace("T", " ").replace(/\+\d\d:\d\d$/, "") : ts);
