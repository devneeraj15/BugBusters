/* Dual-mode API connector for ConsentMesh Page 1 (The story).
 * Probes ?api=<url> or http://127.0.0.1:8000/api/health with an 800 ms timeout.
 * Falls back cleanly to STATIC DEMO MODE on GitHub Pages when no backend is running.
 */
(function () {
  "use strict";

  var DEFAULT_API = "http://127.0.0.1:8000";

  function sanitizeBase(raw) {
    if (!raw || typeof raw !== "string") return "";
    var trimmed = raw.trim().replace(/\/+$/, "");
    return /^https?:\/\/[^/\s]+/i.test(trimmed) ? trimmed : "";
  }

  function resolveCandidate() {
    try {
      var qp = new URLSearchParams(location.search).get("api");
      var safeQp = sanitizeBase(qp);
      if (safeQp) return safeQp;
    } catch (_) {
      /* ignore URLSearchParams errors */
    }
    if (location.protocol === "http:" || location.protocol === "https:") {
      if (location.hostname === "127.0.0.1" || location.hostname === "localhost") {
        if (location.port === "8000") return location.origin;
      }
    }
    return DEFAULT_API;
  }

  var state = {
    live: false,
    baseUrl: resolveCandidate(),
    health: null,
  };

  async function req(path, opts) {
    var r = await fetch(state.baseUrl + path, opts);
    var data = await r.json().catch(function () { return {}; });
    if (!r.ok) {
      var err = new Error(data.error || ("HTTP " + r.status));
      err.status = r.status;
      err.data = data;
      throw err;
    }
    return data;
  }

  async function detect() {
    var candidate = resolveCandidate();
    state.baseUrl = candidate;
    // Skip slow cross-origin probes only if explicitly disabled via ?static=1
    try {
      if (new URLSearchParams(location.search).get("static") === "1") {
        state.live = false;
        state.health = null;
        return state;
      }
    } catch (_) { /* ignore */ }

    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 800) : null;
    try {
      var r = await fetch(candidate + "/api/health", {
        method: "GET",
        signal: ctrl ? ctrl.signal : undefined,
        cache: "no-store",
      });
      if (!r.ok) throw new Error("not ok");
      var data = await r.json();
      if (data && data.ok === true && data.mode === "live") {
        state.live = true;
        state.health = data;
        return state;
      }
    } catch (_) {
      /* unreachable -> fall back cleanly to static demo mode */
    } finally {
      if (timer) clearTimeout(timer);
    }
    state.live = false;
    state.health = null;
    return state;
  }

  window.ConsentMeshLive = {
    detect: detect,
    isLive: function () { return state.live; },
    baseUrl: function () { return state.baseUrl; },
    getHealth: function () { return req("/api/health"); },
    getCustomers: function () { return req("/api/demo/customers"); },
    getLocations: function (id) { return req("/api/demo/customer/" + encodeURIComponent(id || "Ananya") + "/locations"); },
    getConsent: function (id) { return req("/api/consent/" + encodeURIComponent(id || "Ananya")); },
    setConsent: function (id, purpose, action) {
      return req("/api/consent/" + encodeURIComponent(id || "Ananya"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ purpose: purpose, action: action }),
      });
    },
    erase: function (id) {
      return req("/api/erase/" + encodeURIComponent(id || "Ananya"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });
    },
    simulateLeak: function () {
      return req("/api/demo/simulate-leak", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });
    },
    getReceipts: function () { return req("/api/receipts"); },
    getPublicKey: function () { return req("/api/receipts/public-key"); },
    verifyReceipt: function (receipt) {
      return req("/api/receipts/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ receipt: receipt }),
      });
    },
    resetDemo: function () {
      return req("/api/demo/reset", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });
    },
  };
})();
