import React from "react";
import { USER } from "./api.js";
import { placeLabel } from "./labels.js";

export function nodeState(row, before) {
  const was = before ? before[row.location] : null;
  if (row.found > 0 && row.action === "retain") return { key: "kept", label: row.found + " kept" };
  if (row.found > 0) return { key: "holds", label: row.found + " found" };
  if (was > 0) return { key: "cleared", label: "cleared (was " + was + ")" };
  return { key: "none", label: "none found" };
}
const clip = (s, n) => (s.length > n ? s.slice(0, n - 1) + "…" : s);

export const LEGEND = [["holds", "Still holds this person's data"], ["kept", "Kept on purpose (traffic log)"], ["cleared", "Cleared by erasure"], ["none", "Searched, nothing found"]];
export const Legend = () => (
  <ul className="legend" aria-label="Map legend">{LEGEND.map(([k, txt]) => <li key={k}><span className={"sw " + k} />{txt}</li>)}</ul>
);

export default function LineageMap({ summary, before }) {
  const W = 720, H = 450, cx = 360, cy = 225, rx = 272, ry = 168, bw = 148, bh = 46;
  return (
    <svg viewBox={"0 0 " + W + " " + H} className="lmap" role="img"
      aria-label={"Map of " + summary.length + " places searched for " + USER + ". The table below lists the same places."}>
      <g>{summary.map((row, i) => {
        const a = -Math.PI / 2 + (2 * Math.PI * i) / summary.length;
        const st = nodeState(row, before);
        return <line key={"e" + i} x1={cx} y1={cy} x2={cx + rx * Math.cos(a)} y2={cy + ry * Math.sin(a)} className={"edge " + st.key} />;
      })}</g>
      <g>{summary.map((row, i) => {
        const a = -Math.PI / 2 + (2 * Math.PI * i) / summary.length;
        const x = cx + rx * Math.cos(a) - bw / 2, y = cy + ry * Math.sin(a) - bh / 2;
        const st = nodeState(row, before);
        return (
          <g key={row.location} className={"node " + st.key} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
            <title>{row.location + ": " + st.label}</title>
            <rect width={bw} height={bh} rx="8" />
            <text x={bw / 2} y="19" textAnchor="middle" className="n1">{clip(placeLabel(row.location), 22)}</text>
            <text x={bw / 2} y="35" textAnchor="middle" className="n2">{st.label}</text>
          </g>
        );
      })}</g>
      <circle cx={cx} cy={cy} r="54" className="hub" />
      <text x={cx} y={cy - 2} textAnchor="middle" className="hub1">{USER}</text>
      <text x={cx} y={cy + 16} textAnchor="middle" className="hub2">one person</text>
    </svg>
  );
}
