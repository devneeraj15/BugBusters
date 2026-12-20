import React from "react";
import { USER } from "./api.js";
import { placeGroup, placeLabel } from "./labels.js";

export function nodeState(row, before) {
  const was = before ? before[row.location] : null;
  if (row.found > 0 && row.action === "retain") return { key: "kept", label: row.found + " kept (IDs)" };
  if (row.found > 0) return { key: "holds", label: row.found + (row.found === 1 ? " record" : " records") };
  if (was > 0) return { key: "cleared", label: "Cleared (was " + was + ")" };
  return { key: "none", label: "0 found" };
}

const clip = (s, n) => (s.length > n ? s.slice(0, n - 1) + "…" : s);

const COLS = [
  { key: "db", title: "Primary DB (SQLite)", x: 224, w: 182 },
  { key: "logs", title: "Logs & Telemetry", x: 422, w: 182 },
  { key: "files", title: "Exports, Cache & Backups", x: 620, w: 184 },
];

export const LEGEND = [
  ["holds", "Holds personal data"],
  ["kept", "Retained IDs only (tax/audit)"],
  ["cleared", "Cleared by erasure"],
  ["none", "Scanned, 0 found"],
];

export const Legend = () => (
  <ul className="legend" aria-label="Map legend">
    {LEGEND.map(([k, txt]) => (
      <li key={k}><span className={"sw " + k} />{txt}</li>
    ))}
  </ul>
);

export default function LineageMap({ summary, before, subjectId = USER }) {
  const W = 820;
  const H = 372;
  const hub = { x: 18, y: 146, w: 150, h: 78 };
  const hubOutX = hub.x + hub.w;
  const hubOutY = hub.y + hub.h / 2;

  const grouped = COLS.map(col => {
    const items = summary.filter(r => placeGroup(r.location) === col.key);
    const nh = items.length > 4 ? 46 : 54;
    const gap = items.length > 4 ? 10 : 16;
    const nodes = items.map((row, idx) => ({
      row,
      st: nodeState(row, before),
      x: col.x + 12,
      y: 50 + idx * (nh + gap),
      w: col.w - 24,
      h: nh,
    }));
    return { ...col, nodes };
  });

  const allNodes = grouped.flatMap(g => g.nodes);

  return (
    <svg
      viewBox={"0 0 " + W + " " + H}
      className="lmap"
      role="img"
      aria-label={"Architecture data map of " + summary.length + " storage locations scanned for " + subjectId}
    >
      {grouped.map(col => (
        <g key={col.key}>
          <rect x={col.x} y={14} width={col.w} height={H - 28} rx="10" className="col-bg" />
          <text x={col.x + 12} y={34} className="col-hd">{col.title}</text>
        </g>
      ))}

      <g>
        {allNodes.map(({ row, st, x, y, h }) => {
          const ty = y + h / 2;
          const dx = x - hubOutX;
          const c1x = hubOutX + dx * 0.42;
          const c2x = hubOutX + dx * 0.58;
          return (
            <path
              key={"e-" + row.location}
              d={`M ${hubOutX} ${hubOutY} C ${c1x.toFixed(1)} ${hubOutY}, ${c2x.toFixed(1)} ${ty}, ${x} ${ty}`}
              className={"edge " + st.key}
            />
          );
        })}
      </g>

      <g>
        <rect x={hub.x} y={hub.y} width={hub.w} height={hub.h} className="hub-rect" />
        <text x={hub.x + hub.w / 2} y={hub.y + 35} textAnchor="middle" className="hub1">{subjectId}</text>
        <text x={hub.x + hub.w / 2} y={hub.y + 54} textAnchor="middle" className="hub2">Data Principal</text>
      </g>

      <g>
        {allNodes.map(({ row, st, x, y, w, h }) => (
          <g
            key={row.location}
            className={"node " + st.key}
            transform={`translate(${x} ${y})`}
          >
            <title>{row.location + ": " + st.label}</title>
            <rect width={w} height={h} rx="7" />
            <text x={11} y={22} className="n1">{clip(placeLabel(row.location), 21)}</text>
            <text x={11} y={39} className="n2">{st.label}</text>
          </g>
        ))}
      </g>
    </svg>
  );
}
