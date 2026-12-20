import React, { useEffect, useRef, useState } from "react";

const PATHS = {
  shield: "M12 2L4 5v6c0 5.5 3.4 10.6 8 12 4.6-1.4 8-6.5 8-12V5l-8-3z",
  sliders: "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
  database: "M12 5c4.4 0 8-1.3 8-3s-3.6-3-8-3-8 1.3-8 3 3.6 3 8 3zM4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  alert: "M10.3 3.9L1.8 18a2 2 0 001.7 3h17a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0zM12 9v4M12 17h.01",
  check: "M20 6L9 17l-5-5",
  copy: "M9 9h11v11H9zM5 15H4a1 1 0 01-1-1V4a1 1 0 011-1h10a1 1 0 011 1v1",
  refresh: "M23 4v6h-6M1 20v-6h6M3.5 9a9 9 0 0114.9-3.4L23 10M1 14l4.6 4.4A9 9 0 0020.5 15",
  external: "M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3",
  info: "M12 16v-4M12 8h.01M22 12a10 10 0 11-20 0 10 10 0 0120 0z",
  trash: "M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14",
  lock: "M5 11h14v10H5zM8 11V7a4 4 0 018 0v4",
  user: "M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z",
  users: "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75",
  cube: "M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16zM3.27 6.96L12 12.01l8.73-5.05M12 22.08V12",
  arrowRight: "M5 12h14M13 6l6 6-6 6",
  arrowLeft: "M19 12H5M11 18l-6-6 6-6",
  logOut: "M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9",
  layers: "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
  key: "M21 2l-2 2m-7.61 7.61a5.5 5.5 0 11-7.778 7.778 5.5 5.5 0 017.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4",
  eye: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 15a3 3 0 100-6 3 3 0 000 6z",
  rotateCcw: "M3 12a9 9 0 109-9 9.75 9.75 0 00-6.74 2.74L3 8M3 3v5h5",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  play: "M6 4l14 8-14 8V4z",
  activity: "M22 12h-4l-3 9L9 3l-3 9H2",
  fileCheck: "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M9 15l2 2 4-4",
  globe: "M12 22a10 10 0 100-20 10 10 0 000 20zM2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z",
  swap: "M16 3l4 4-4 4M20 7H4M8 21l-4-4 4-4M4 17h16",
};

export function Icon({ name, size = 15 }) {
  const d = PATHS[name];
  if (!d) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path d={d} />
    </svg>
  );
}

export const Badge = ({ tone = "neutral", children }) => <span className={"badge " + tone}>{children}</span>;

export function Card({ title, subtitle, aside, children, tone }) {
  return (
    <section className={"card" + (tone ? " " + tone : "")}>
      {(title || aside || subtitle) && (
        <header className="card-h">
          <div>
            {title && <h3 className="card-title">{title}</h3>}
            {subtitle && <p className="card-sub">{subtitle}</p>}
          </div>
          {aside}
        </header>
      )}
      {children}
    </section>
  );
}

export const Tile = ({ value, label, tone }) => (
  <div className="tile">
    <div className={"tile-val " + (tone || "")}>{value}</div>
    <div className="tile-lbl">{label}</div>
  </div>
);

export function HashPill({ value, head = 8, tail = 6 }) {
  const [copied, setCopied] = useState(false);
  if (!value) return <span className="muted">-</span>;
  const short = value.length > head + tail + 3 ? value.slice(0, head) + "…" + value.slice(-tail) : value;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch { /* clipboard unavailable */ }
  };
  return (
    <span className="hash-pill" title={value}>
      <span>{short}</span>
      <button type="button" className="copy-btn" onClick={copy} aria-label="Copy hash">
        <Icon name={copied ? "check" : "copy"} size={12} />
        {copied ? "Copied" : ""}
      </button>
    </span>
  );
}

export function ToggleSwitch({ checked, disabled, busy, label, onChange }) {
  return (
    <span className="switch-wrap">
      <button type="button" role="switch" className="switch" aria-checked={checked}
        aria-label={label} disabled={disabled || busy} onClick={onChange}>
        <span className="switch-thumb" />
      </button>
      {busy && <Spinner />}
    </span>
  );
}

export function Table({ head, rows, caption }) {
  return (
    <div className="table-wrap">
      <table>
        {caption && <caption className="sr">{caption}</caption>}
        <thead><tr>{head.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export const Details = ({ summary, children }) => (
  <details className="details"><summary>{summary}</summary>{children}</details>
);

export const Notice = ({ tone = "info", children, role }) => (
  <div className={"notice " + tone} role={role}>{children}</div>
);

export function Modal({ title, children, actions, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const prev = document.activeElement;
    ref.current && ref.current.focus();
    const onKey = e => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); prev && prev.focus && prev.focus(); };
  }, [onClose]);
  return (
    <div className="modal-back" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={title} tabIndex={-1} ref={ref}>
        <h3>{title}</h3>
        {children}
        <div className="modal-actions">{actions}</div>
      </div>
    </div>
  );
}

export const Spinner = () => <span className="spin" aria-hidden="true" />;
