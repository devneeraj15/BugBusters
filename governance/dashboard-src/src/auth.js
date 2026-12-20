// Demo-grade local session management (see docs/LIMITATIONS.md).
// Stores active role & synthetic subject in sessionStorage for offline Phase 2 demos.
const SESSION_KEY = "cm_session_v1";

export const DEMO_PIN = "demo_pin";
export const DEMO_OTP = "402402";

export const SYNTHETIC_SUBJECTS = [
  { id: "user_402", name: "Ananya Kulkarni", contact: "ananya.kulkarni402@example.com", tag: "Primary judge account" },
  { id: "user_401", name: "Divya Naik", contact: "divya.naik401@example.com", tag: "Synthetic seed account" },
  { id: "user_403", name: "Meera Kamat", contact: "meera.kamat403@example.com", tag: "Synthetic seed account" },
];

export const DEMO_ACCOUNTS = {
  principal: {
    role: "principal",
    actorId: "data_principal",
    subjectId: "user_402",
    displayName: "Ananya Kulkarni",
    roleLabel: "Data Principal",
    verifiedBy: DEMO_PIN,
    signedInAt: "",
  },
  operator: {
    role: "operator",
    actorId: "staff_1",
    subjectId: "user_402",
    displayName: "Privacy Operator",
    roleLabel: "Engineer / Auditor",
    verifiedBy: DEMO_PIN,
    signedInAt: "",
  },
};

export function verifyDemoCode(code) {
  const cleaned = String(code || "").trim();
  return cleaned === DEMO_PIN || cleaned === DEMO_OTP;
}

export function getSession() {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || (parsed.role !== "principal" && parsed.role !== "operator")) return null;
    return {
      role: parsed.role,
      actorId: parsed.actorId || (parsed.role === "operator" ? "staff_1" : "data_principal"),
      subjectId: parsed.subjectId || "user_402",
      displayName: parsed.displayName || (parsed.role === "operator" ? "Privacy Operator" : "Data Principal"),
      roleLabel: parsed.role === "operator" ? "Engineer / Auditor" : "Data Principal",
      verifiedBy: DEMO_PIN,
      signedInAt: parsed.signedInAt || new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function setSession(session) {
  const normalized = {
    role: session.role === "operator" ? "operator" : "principal",
    actorId: session.actorId || (session.role === "operator" ? "staff_1" : "data_principal"),
    subjectId: session.subjectId || "user_402",
    displayName: session.displayName || (session.role === "operator" ? "Privacy Operator" : "Ananya Kulkarni"),
    roleLabel: session.role === "operator" ? "Engineer / Auditor" : "Data Principal",
    verifiedBy: DEMO_PIN,
    signedInAt: new Date().toISOString(),
  };
  try {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(normalized));
  } catch {
    /* private mode */
  }
  return normalized;
}

export function clearSession() {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    /* private mode */
  }
}
