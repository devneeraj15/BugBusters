import React, { useEffect, useRef } from "react";

export const Badge = ({ tone = "neutral", children }) => <span className={"badge " + tone}>{children}</span>;

export function Card({ title, aside, children, tone }) {
  return (
    <section className={"card" + (tone ? " " + tone : "")}>
      {(title || aside) && <header className="card-h">{title && <h3>{title}</h3>}{aside}</header>}
      {children}
    </section>
  );
}

export const Tile = ({ value, label, tone }) => (
  <div className="tile"><b className={tone || ""}>{value}</b><span>{label}</span></div>
);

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

export const Details = ({ summary, children }) => <details className="details"><summary>{summary}</summary>{children}</details>;

export const Notice = ({ tone = "info", children, role }) => <div className={"notice " + tone} role={role}>{children}</div>;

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
