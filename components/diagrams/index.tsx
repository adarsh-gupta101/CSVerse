/**
 * Code-drawn SVG diagrams. All are server components (zero JS), theme-aware via CSS vars.
 * Tones: blue | green | amber | rose | violet | cyan | slate
 */
import type { ReactNode } from "react";
import clsx from "clsx";

export type Tone = "blue" | "green" | "amber" | "rose" | "violet" | "cyan" | "slate" | "none";

function Svg({ w, h, children, label, className, maxW }: { w: number; h: number; children: ReactNode; label?: string; className?: string; maxW?: number }) {
  return (
    <div className={clsx("diagram not-prose", className)}>
      <svg viewBox={`0 0 ${w} ${h}`} width="100%" style={{ maxWidth: maxW ?? w }} role="img" aria-label={label} className="diagram-svg">
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" className="d-arrowhead" />
          </marker>
          <marker id="arrow-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" className="d-arrowhead-accent" />
          </marker>
        </defs>
        {children}
      </svg>
      {label && <div className="diagram-caption">{label}</div>}
    </div>
  );
}

/* ───────────────────────── Array ───────────────────────── */
export function ArrayViz({
  values,
  highlight = [],
  dim = [],
  pointers = {},
  window: win,
  indices = true,
  label,
  cell = 46,
  tone = "blue",
  sorted = [],
}: {
  values: (string | number)[];
  highlight?: number[];
  dim?: number[];
  pointers?: Record<number, string>;
  window?: [number, number];
  indices?: boolean;
  label?: string;
  cell?: number;
  tone?: Tone;
  sorted?: number[];
}) {
  const pad = 12;
  const hasPtr = Object.keys(pointers).length > 0;
  const top = win ? 26 : 6;
  const w = values.length * cell + pad * 2;
  const h = top + cell + (indices ? 20 : 4) + (hasPtr ? 38 : 0);
  return (
    <Svg w={w} h={h} label={label}>
      {win && (
        <g className="tone-amber">
          <rect x={pad + win[0] * cell - 3} y={4} width={(win[1] - win[0] + 1) * cell + 6} height={top + cell - 2} rx={9} className="d-window" />
          <text x={pad + ((win[0] + win[1] + 1) / 2) * cell} y={17} className="d-small d-tone-text" textAnchor="middle">
            window
          </text>
        </g>
      )}
      {values.map((v, i) => {
        const x = pad + i * cell;
        const hl = highlight.includes(i);
        return (
          <g key={i} className={clsx(hl && `tone-${tone}`, sorted.includes(i) && "tone-green", dim.includes(i) && "d-dim")}>
            <rect x={x + 2} y={top} width={cell - 4} height={cell - 4} rx={8} className={clsx("d-cell", (hl || sorted.includes(i)) && "d-cell-hl")} />
            <text x={x + cell / 2} y={top + cell / 2 + 3} textAnchor="middle" dominantBaseline="middle" className="d-text d-mono">
              {String(v)}
            </text>
            {indices && (
              <text x={x + cell / 2} y={top + cell + 11} textAnchor="middle" className="d-small d-muted d-mono">
                {i}
              </text>
            )}
          </g>
        );
      })}
      {Object.entries(pointers).map(([k, name], j) => {
        const i = Number(k);
        const x = pad + i * cell + cell / 2;
        const y0 = top + cell + (indices ? 16 : 2);
        return (
          <g key={k + name + j} className="tone-violet">
            <line x1={x} y1={y0 + 16} x2={x} y2={y0 + 3} className="d-edge-accent" markerEnd="url(#arrow-accent)" />
            <text x={x} y={y0 + 30} textAnchor="middle" className="d-small d-tone-text d-bold">
              {name}
            </text>
          </g>
        );
      })}
    </Svg>
  );
}

/* ───────────────────────── Linked list ───────────────────────── */
export function LinkedListViz({
  nodes,
  doubly = false,
  highlight = [],
  pointers = {},
  cycleTo,
  label,
  head = true,
}: {
  nodes: (string | number)[];
  doubly?: boolean;
  highlight?: number[];
  pointers?: Record<number, string>;
  cycleTo?: number;
  label?: string;
  head?: boolean;
}) {
  const nw = 58, nh = 40, gap = 40, pad = 16;
  const top = 28;
  const w = pad * 2 + nodes.length * (nw + gap) + 30;
  const h = top + nh + (cycleTo !== undefined ? 40 : 0) + (Object.keys(pointers).length ? 40 : 14);
  return (
    <Svg w={w} h={h} label={label}>
      {head && (
        <text x={pad + nw / 2} y={14} textAnchor="middle" className="d-small d-muted">
          head
        </text>
      )}
      {nodes.map((v, i) => {
        const x = pad + i * (nw + gap);
        const hl = highlight.includes(i);
        return (
          <g key={i} className={clsx(hl && "tone-blue")}>
            <rect x={x} y={top} width={nw} height={nh} rx={8} className={clsx("d-cell", hl && "d-cell-hl")} />
            <line x1={x + nw - 16} y1={top} x2={x + nw - 16} y2={top + nh} className="d-divider" />
            <text x={x + (nw - 16) / 2} y={top + nh / 2 + 1} textAnchor="middle" dominantBaseline="middle" className="d-text d-mono">
              {String(v)}
            </text>
            <circle cx={x + nw - 8} cy={top + nh / 2} r={2.6} className="d-dot" />
            {i < nodes.length - 1 ? (
              <>
                <line x1={x + nw - 8} y1={top + nh / 2 - (doubly ? 6 : 0)} x2={x + nw + gap - 2} y2={top + nh / 2 - (doubly ? 6 : 0)} className="d-edge" markerEnd="url(#arrow)" />
                {doubly && <line x1={x + nw + gap} y1={top + nh / 2 + 7} x2={x + nw + 2} y2={top + nh / 2 + 7} className="d-edge" markerEnd="url(#arrow)" />}
              </>
            ) : cycleTo === undefined ? (
              <>
                <line x1={x + nw - 8} y1={top + nh / 2} x2={x + nw + 18} y2={top + nh / 2} className="d-edge" markerEnd="url(#arrow)" />
                <text x={x + nw + 22} y={top + nh / 2 + 4} className="d-small d-muted d-mono">
                  null
                </text>
              </>
            ) : null}
            {pointers[i] && (
              <g className="tone-violet">
                <line x1={x + nw / 2} y1={top + nh + 30} x2={x + nw / 2} y2={top + nh + 6} className="d-edge-accent" markerEnd="url(#arrow-accent)" />
                <text x={x + nw / 2} y={top + nh + 42} textAnchor="middle" className="d-small d-tone-text d-bold">
                  {pointers[i]}
                </text>
              </g>
            )}
          </g>
        );
      })}
      {cycleTo !== undefined && (() => {
        const last = nodes.length - 1;
        const x1 = pad + last * (nw + gap) + nw - 8;
        const x2 = pad + cycleTo * (nw + gap) + nw / 2;
        const y = top + nh + 28;
        return (
          <path
            d={`M${x1},${top + nh / 2} C${x1 + 30},${top + nh / 2} ${x1 + 20},${y} ${x1 - 20},${y} L${x2 + 10},${y} C${x2},${y} ${x2},${y - 10} ${x2},${top + nh + 4}`}
            className="d-edge-accent tone-rose"
            fill="none"
            markerEnd="url(#arrow-accent)"
          />
        );
      })()}
    </Svg>
  );
}

/* ───────────────────────── Trees ───────────────────────── */
type TNode = { v: string | number; c?: (TNode | null)[]; tone?: Tone; note?: string };

function fromLevelOrder(arr: (string | number | null)[]): TNode | null {
  if (!arr.length || arr[0] === null) return null;
  const root: TNode = { v: arr[0]!, c: [] };
  const q: TNode[] = [root];
  let i = 1;
  while (q.length && i < arr.length) {
    const n = q.shift()!;
    const l = arr[i++];
    const r = i < arr.length ? arr[i++] : null;
    const ln = l === null || l === undefined ? null : { v: l, c: [] };
    const rn = r === null || r === undefined ? null : { v: r, c: [] };
    n.c = [ln, rn];
    if (ln) q.push(ln);
    if (rn) q.push(rn);
  }
  return root;
}

export function TreeViz({
  level,
  tree,
  highlight = [],
  label,
  r = 20,
  hgap = 52,
  vgap = 64,
  edgeLabels = false,
}: {
  level?: (string | number | null)[];
  tree?: TNode;
  highlight?: (string | number)[];
  label?: string;
  r?: number;
  hgap?: number;
  vgap?: number;
  edgeLabels?: boolean;
}) {
  const root = tree ?? (level ? fromLevelOrder(level) : null);
  if (!root) return null;
  type P = { n: TNode; x: number; y: number; parent?: P; idx: number };
  const placed: P[] = [];
  let leaf = 0;
  const binary = !!level;
  function layout(n: TNode, depth: number, parent?: P, idx = 0): P {
    const kids = (n.c ?? []);
    const p: P = { n, x: 0, y: depth * vgap + r + 8, parent, idx };
    const childPs: P[] = [];
    if (kids.every((k) => k === null)) {
      p.x = leaf++ * hgap + r + 8;
    } else {
      kids.forEach((k, i) => {
        if (k) childPs.push(layout(k, depth + 1, p, i));
        else if (binary) leaf += 0.5; // reserve space for missing child
      });
      p.x = childPs.length === 1 && binary
        ? childPs[0].x + (childPs[0].idx === 0 ? hgap / 2 : -hgap / 2)
        : (childPs[0].x + childPs[childPs.length - 1].x) / 2;
    }
    placed.push(p);
    return p;
  }
  layout(root, 0);
  const w = Math.max(...placed.map((p) => p.x)) + r + 10;
  const h = Math.max(...placed.map((p) => p.y)) + r + 10;
  return (
    <Svg w={w} h={h} label={label}>
      {placed.filter((p) => p.parent).map((p, i) => (
        <g key={"e" + i}>
          <line x1={p.parent!.x} y1={p.parent!.y} x2={p.x} y2={p.y} className="d-edge" />
          {edgeLabels && binary && (
            <text x={(p.parent!.x + p.x) / 2 + (p.idx === 0 ? -8 : 8)} y={(p.parent!.y + p.y) / 2} className="d-small d-muted" textAnchor="middle">
              {p.idx === 0 ? "L" : "R"}
            </text>
          )}
        </g>
      ))}
      {placed.map((p, i) => {
        const hl = highlight.includes(p.n.v);
        const tone = p.n.tone ?? (hl ? "blue" : undefined);
        return (
          <g key={"n" + i} className={clsx(tone && `tone-${tone}`)}>
            <circle cx={p.x} cy={p.y} r={r} className={clsx("d-node", tone && "d-cell-hl")} />
            <text x={p.x} y={p.y + 1} textAnchor="middle" dominantBaseline="middle" className="d-text d-mono">
              {String(p.n.v)}
            </text>
            {p.n.note && (
              <text x={p.x + r + 4} y={p.y - r + 4} className="d-small d-muted">
                {p.n.note}
              </text>
            )}
          </g>
        );
      })}
    </Svg>
  );
}

/* ───────────────────────── Graph ───────────────────────── */
type GNode = string | { id: string; x: number; y: number; tone?: Tone; label?: string };
export function GraphViz({
  nodes,
  edges,
  directed = false,
  highlight = [],
  highlightEdges = [],
  label,
  width = 420,
  height = 260,
  r = 20,
}: {
  nodes: GNode[];
  edges: [string, string, (string | number)?][];
  directed?: boolean;
  highlight?: string[];
  highlightEdges?: [string, string][];
  label?: string;
  width?: number;
  height?: number;
  r?: number;
}) {
  const n = nodes.length;
  const pos = new Map<string, { x: number; y: number; tone?: Tone; label?: string }>();
  nodes.forEach((node, i) => {
    if (typeof node === "string") {
      const a = (2 * Math.PI * i) / n - Math.PI / 2;
      pos.set(node, { x: width / 2 + Math.cos(a) * (width / 2 - r - 14), y: height / 2 + Math.sin(a) * (height / 2 - r - 14) });
    } else pos.set(node.id, { x: node.x, y: node.y, tone: node.tone, label: node.label });
  });
  const isHE = (a: string, b: string) => highlightEdges.some(([x, y]) => (x === a && y === b) || (!directed && x === b && y === a));
  return (
    <Svg w={width} h={height} label={label}>
      {edges.map(([a, b, wgt], i) => {
        const p = pos.get(a)!, q = pos.get(b)!;
        const dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy) || 1;
        const x1 = p.x + (dx / d) * r, y1 = p.y + (dy / d) * r;
        const x2 = q.x - (dx / d) * (r + (directed ? 3 : 0)), y2 = q.y - (dy / d) * (r + (directed ? 3 : 0));
        const hl = isHE(a, b);
        return (
          <g key={i} className={clsx(hl && "tone-blue")}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} className={hl ? "d-edge-accent" : "d-edge"} markerEnd={directed ? (hl ? "url(#arrow-accent)" : "url(#arrow)") : undefined} />
            {wgt !== undefined && (
              <g>
                <rect x={(x1 + x2) / 2 - 11} y={(y1 + y2) / 2 - 9} width={22} height={17} rx={5} className="d-weight-bg" />
                <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 + 1} textAnchor="middle" dominantBaseline="middle" className="d-small d-mono">
                  {wgt}
                </text>
              </g>
            )}
          </g>
        );
      })}
      {[...pos.entries()].map(([id, p]) => {
        const tone = p.tone ?? (highlight.includes(id) ? "blue" : undefined);
        return (
          <g key={id} className={clsx(tone && `tone-${tone}`)}>
            <circle cx={p.x} cy={p.y} r={r} className={clsx("d-node", tone && "d-cell-hl")} />
            <text x={p.x} y={p.y + 1} textAnchor="middle" dominantBaseline="middle" className="d-text d-mono">
              {p.label ?? id}
            </text>
          </g>
        );
      })}
    </Svg>
  );
}

/* ───────────────────────── Box & arrow diagram ───────────────────────── */
type BNode = { id: string; label: string; sub?: string; x: number; y: number; w?: number; h?: number; tone?: Tone; shape?: "rect" | "db" | "pill" | "circle" };
type BEdge = { from: string; to: string; label?: string; dashed?: boolean; both?: boolean; curve?: number; tone?: Tone };

export function BoxDiagram({
  nodes,
  edges = [],
  width = 640,
  height = 300,
  label,
  groups = [],
}: {
  nodes: BNode[];
  edges?: BEdge[];
  width?: number;
  height?: number;
  label?: string;
  groups?: { label: string; x: number; y: number; w: number; h: number; tone?: Tone }[];
}) {
  const map = new Map(nodes.map((n) => [n.id, { ...n, w: n.w ?? 120, h: n.h ?? (n.sub ? 54 : 42) }]));
  function clip(n: { x: number; y: number; w: number; h: number }, tx: number, ty: number) {
    const dx = tx - n.x, dy = ty - n.y;
    if (dx === 0 && dy === 0) return { x: n.x, y: n.y };
    const sx = n.w / 2 / Math.abs(dx || 1e-9), sy = n.h / 2 / Math.abs(dy || 1e-9);
    const s = Math.min(sx, sy);
    return { x: n.x + dx * s, y: n.y + dy * s };
  }
  return (
    <Svg w={width} h={height} label={label}>
      {groups.map((g, i) => (
        <g key={"g" + i} className={`tone-${g.tone ?? "slate"}`}>
          <rect x={g.x} y={g.y} width={g.w} height={g.h} rx={12} className="d-group" />
          <text x={g.x + 10} y={g.y + 16} className="d-small d-tone-text d-bold">
            {g.label}
          </text>
        </g>
      ))}
      {edges.map((e, i) => {
        const a = map.get(e.from)!, b = map.get(e.to)!;
        if (!a || !b) return null;
        const p1 = clip(a, b.x, b.y), p2 = clip(b, a.x, a.y);
        const mx = (p1.x + p2.x) / 2, my = (p1.y + p2.y) / 2;
        const c = e.curve ?? 0;
        const nx = -(p2.y - p1.y), ny = p2.x - p1.x, nl = Math.hypot(nx, ny) || 1;
        const cx = mx + (nx / nl) * c, cy = my + (ny / nl) * c;
        const accent = !!e.tone;
        return (
          <g key={"e" + i} className={clsx(e.tone && `tone-${e.tone}`)}>
            <path
              d={c ? `M${p1.x},${p1.y} Q${cx},${cy} ${p2.x},${p2.y}` : `M${p1.x},${p1.y} L${p2.x},${p2.y}`}
              fill="none"
              className={clsx(accent ? "d-edge-accent" : "d-edge", e.dashed && "d-dashed")}
              markerEnd={accent ? "url(#arrow-accent)" : "url(#arrow)"}
              markerStart={e.both ? (accent ? "url(#arrow-accent)" : "url(#arrow)") : undefined}
            />
            {e.label && (
              <g>
                <rect x={(c ? cx : mx) - e.label.length * 3.3 - 6} y={(c ? cy : my) - 10} width={e.label.length * 6.6 + 12} height={19} rx={6} className="d-label-bg" />
                <text x={c ? cx : mx} y={(c ? cy : my) + 1} textAnchor="middle" dominantBaseline="middle" className="d-small">
                  {e.label}
                </text>
              </g>
            )}
          </g>
        );
      })}
      {[...map.values()].map((n) => (
        <g key={n.id} className={`tone-${n.tone ?? "slate"}`}>
          {n.shape === "db" ? (
            <g>
              <path
                d={`M${n.x - n.w / 2},${n.y - n.h / 2 + 8} v${n.h - 16} a${n.w / 2},8 0 0 0 ${n.w},0 v${-(n.h - 16)}`}
                className="d-box"
              />
              <ellipse cx={n.x} cy={n.y - n.h / 2 + 8} rx={n.w / 2} ry={8} className="d-box" />
            </g>
          ) : n.shape === "circle" ? (
            <circle cx={n.x} cy={n.y} r={n.h / 2} className="d-box" />
          ) : (
            <rect x={n.x - n.w / 2} y={n.y - n.h / 2} width={n.w} height={n.h} rx={n.shape === "pill" ? n.h / 2 : 10} className="d-box" />
          )}
          {n.label.includes("\n") ? (
            <MultiLineLabel n={n} />
          ) : (
            <text x={n.x} y={n.y + (n.sub ? -7 : 1) + (n.shape === "db" ? 4 : 0)} textAnchor="middle" dominantBaseline="middle" className="d-text d-bold">
              {n.label}
            </text>
          )}
          {n.sub && !n.label.includes("\n") && (
            <text x={n.x} y={n.y + 11 + (n.shape === "db" ? 4 : 0)} textAnchor="middle" dominantBaseline="middle" className="d-small d-muted">
              {n.sub}
            </text>
          )}
        </g>
      ))}
    </Svg>
  );
}

/** A node label written with "\n": first line bold, later lines (and any sub) smaller, stacked and centred. */
function MultiLineLabel({ n }: { n: BNode & { w: number; h: number } }) {
  const rows = [
    ...n.label.split("\n").map((t, i) => ({ t, cls: i === 0 ? "d-text d-bold" : "d-small", h: i === 0 ? 17 : 15 })),
    ...(n.sub ? [{ t: n.sub, cls: "d-small d-muted", h: 15 }] : []),
  ];
  const total = rows.reduce((s, r) => s + r.h, 0);
  let y = n.y - total / 2 + 1 + (n.shape === "db" ? 4 : 0);
  return (
    <>
      {rows.map((r, i) => {
        const cy = y + r.h / 2;
        y += r.h;
        return (
          <text key={i} x={n.x} y={cy} textAnchor="middle" dominantBaseline="middle" className={r.cls}>
            {r.t}
          </text>
        );
      })}
    </>
  );
}

/* ───────────────────────── Layers / stack of boxes ───────────────────────── */
export function Layers({
  layers,
  pyramid = false,
  label,
  width = 560,
  arrows,
}: {
  layers: { label: string; sub?: string; right?: string; tone?: Tone }[];
  pyramid?: boolean;
  label?: string;
  width?: number;
  arrows?: { top: string; bottom: string };
}) {
  const lh = 46, gap = 6, pad = 8;
  const rightW = layers.some((l) => l.right) ? 150 : 0;
  const leftW = arrows ? 50 : 0;
  const boxW = width - rightW - leftW - pad * 2;
  const h = layers.length * (lh + gap) + pad * 2;
  const tones: Tone[] = ["blue", "violet", "cyan", "green", "amber", "rose", "slate"];
  return (
    <Svg w={width} h={h} label={label}>
      {arrows && (
        <g>
          <line x1={pad + 18} y1={h - pad - 4} x2={pad + 18} y2={pad + 4} className="d-edge" markerEnd="url(#arrow)" />
          <text x={pad + 30} y={pad + 12} className="d-small d-muted">{arrows.top}</text>
          <text x={pad + 30} y={h - pad - 4} className="d-small d-muted">{arrows.bottom}</text>
        </g>
      )}
      {layers.map((l, i) => {
        const y = pad + i * (lh + gap);
        const inset = pyramid ? ((layers.length - 1 - i) * boxW) / (layers.length * 2.4) : 0;
        const x = pad + leftW + inset;
        const w = boxW - inset * 2;
        return (
          <g key={i} className={`tone-${l.tone ?? tones[i % tones.length]}`}>
            <rect x={x} y={y} width={w} height={lh} rx={9} className="d-box" />
            <text x={x + w / 2} y={y + (l.sub ? lh / 2 - 7 : lh / 2 + 1)} textAnchor="middle" dominantBaseline="middle" className="d-text d-bold">
              {l.label}
            </text>
            {l.sub && (
              <text x={x + w / 2} y={y + lh / 2 + 11} textAnchor="middle" dominantBaseline="middle" className="d-small d-muted">
                {l.sub}
              </text>
            )}
            {l.right && (
              <text x={pad + leftW + boxW + 14} y={y + lh / 2 + 1} dominantBaseline="middle" className="d-small d-muted">
                {l.right}
              </text>
            )}
          </g>
        );
      })}
    </Svg>
  );
}

/* ───────────────────────── Sequence diagram ───────────────────────── */
export function Sequence({
  actors,
  messages,
  label,
  width,
}: {
  actors: string[];
  messages: { from: number; to: number; label: string; dashed?: boolean; tone?: Tone; note?: string }[];
  label?: string;
  width?: number;
}) {
  const colW = 170, pad = 20, top = 46, row = 40;
  const w = width ?? Math.max(360, (actors.length - 1) * colW + pad * 2 + 120);
  const span = (w - pad * 2 - 120) / Math.max(1, actors.length - 1);
  const xs = actors.map((_, i) => pad + 60 + i * span);
  const h = top + messages.length * row + 30;
  return (
    <Svg w={w} h={h} label={label}>
      {actors.map((a, i) => (
        <g key={a} className="tone-slate">
          <rect x={xs[i] - 56} y={6} width={112} height={30} rx={8} className="d-box" />
          <text x={xs[i]} y={22} textAnchor="middle" dominantBaseline="middle" className="d-text d-bold">
            {a}
          </text>
          <line x1={xs[i]} y1={36} x2={xs[i]} y2={h - 8} className="d-lifeline" />
        </g>
      ))}
      {messages.map((m, i) => {
        const y = top + i * row + 16;
        const x1 = xs[m.from], x2 = xs[m.to];
        const self = m.from === m.to;
        return (
          <g key={i} className={clsx(m.tone && `tone-${m.tone}`)}>
            {self ? (
              <path d={`M${x1},${y} h34 v14 h-32`} fill="none" className={clsx(m.tone ? "d-edge-accent" : "d-edge", m.dashed && "d-dashed")} markerEnd={m.tone ? "url(#arrow-accent)" : "url(#arrow)"} />
            ) : (
              <line x1={x1} y1={y} x2={x2 + (x2 > x1 ? -3 : 3)} y2={y} className={clsx(m.tone ? "d-edge-accent" : "d-edge", m.dashed && "d-dashed")} markerEnd={m.tone ? "url(#arrow-accent)" : "url(#arrow)"} />
            )}
            <text x={self ? x1 + 40 : (x1 + x2) / 2} y={y - 7} textAnchor={self ? "start" : "middle"} className={clsx("d-small d-bold", m.tone && "d-tone-text")}>
              {m.label}
            </text>
            {m.note && (
              <text x={Math.max(x1, x2) + 10} y={y + 4} className="d-small d-muted">
                {m.note}
              </text>
            )}
          </g>
        );
      })}
    </Svg>
  );
}

/* ───────────────────────── Vertical stack ───────────────────────── */
export function StackViz({ items, label, top = "top", highlightTop = true, width = 180 }: { items: (string | number)[]; label?: string; top?: string; highlightTop?: boolean; width?: number }) {
  const ch = 36, pad = 10;
  const h = items.length * (ch + 4) + pad * 2 + 10;
  const bw = width - 70;
  return (
    <Svg w={width} h={h} label={label}>
      <path d={`M${pad},${pad} V${h - pad} H${pad + bw + 12} V${pad}`} fill="none" className="d-edge" />
      {[...items].reverse().map((v, i) => {
        const isTop = i === 0 && highlightTop;
        return (
          <g key={i} className={clsx(isTop && "tone-blue")}>
            <rect x={pad + 6} y={h - pad - 6 - (items.length - i) * (ch + 4) + 4} width={bw} height={ch} rx={7} className={clsx("d-cell", isTop && "d-cell-hl")} />
            <text x={pad + 6 + bw / 2} y={h - pad - 6 - (items.length - i) * (ch + 4) + 4 + ch / 2 + 1} textAnchor="middle" dominantBaseline="middle" className="d-text d-mono">
              {String(v)}
            </text>
            {isTop && (
              <text x={pad + bw + 20} y={h - pad - 6 - (items.length - i) * (ch + 4) + 4 + ch / 2 + 1} dominantBaseline="middle" className="d-small d-tone-text d-bold">
                ← {top}
              </text>
            )}
          </g>
        );
      })}
    </Svg>
  );
}

/* ───────────────────────── Matrix / DP table ───────────────────────── */
export function Matrix({
  data,
  rowLabels,
  colLabels,
  highlight = [],
  path = [],
  label,
  cell = 40,
}: {
  data: (string | number)[][];
  rowLabels?: (string | number)[];
  colLabels?: (string | number)[];
  highlight?: [number, number][];
  path?: [number, number][];
  label?: string;
  cell?: number;
}) {
  const ox = rowLabels ? 34 : 6, oy = colLabels ? 26 : 6;
  const w = ox + data[0].length * cell + 8, h = oy + data.length * cell + 8;
  const has = (arr: [number, number][], r: number, c: number) => arr.some(([a, b]) => a === r && b === c);
  return (
    <Svg w={w} h={h} label={label}>
      {colLabels?.map((c, j) => (
        <text key={"c" + j} x={ox + j * cell + cell / 2} y={16} textAnchor="middle" className="d-small d-muted d-mono">
          {String(c)}
        </text>
      ))}
      {rowLabels?.map((r, i) => (
        <text key={"r" + i} x={ox - 10} y={oy + i * cell + cell / 2 + 4} textAnchor="end" className="d-small d-muted d-mono">
          {String(r)}
        </text>
      ))}
      {data.map((row, i) =>
        row.map((v, j) => {
          const hl = has(highlight, i, j), p = has(path, i, j);
          return (
            <g key={i + "-" + j} className={clsx(hl && "tone-blue", p && "tone-green")}>
              <rect x={ox + j * cell} y={oy + i * cell} width={cell} height={cell} className={clsx("d-grid", (hl || p) && "d-cell-hl")} />
              <text x={ox + j * cell + cell / 2} y={oy + i * cell + cell / 2 + 1} textAnchor="middle" dominantBaseline="middle" className="d-text d-mono">
                {String(v)}
              </text>
            </g>
          );
        }),
      )}
    </Svg>
  );
}

/* ───────────────────────── Gantt (CPU scheduling etc.) ───────────────────────── */
export function Gantt({ items, label, unit = 28 }: { items: { label: string; start: number; end: number; tone?: Tone }[]; label?: string; unit?: number }) {
  const pad = 10;
  const end = Math.max(...items.map((i) => i.end));
  const w = end * unit + pad * 2 + 4, h = 70;
  const tones: Tone[] = ["blue", "violet", "green", "amber", "rose", "cyan"];
  const toneOf = new Map<string, Tone>();
  items.forEach((i) => !toneOf.has(i.label) && toneOf.set(i.label, i.tone ?? tones[toneOf.size % tones.length]));
  const ticks = [...new Set(items.flatMap((i) => [i.start, i.end]))].sort((a, b) => a - b);
  return (
    <Svg w={w} h={h} label={label}>
      {items.map((it, i) => (
        <g key={i} className={`tone-${toneOf.get(it.label)}`}>
          <rect x={pad + it.start * unit} y={8} width={(it.end - it.start) * unit} height={34} className="d-box" rx={3} />
          <text x={pad + ((it.start + it.end) / 2) * unit} y={26} textAnchor="middle" dominantBaseline="middle" className="d-text d-bold">
            {it.label}
          </text>
        </g>
      ))}
      {ticks.map((t) => (
        <text key={t} x={pad + t * unit} y={58} textAnchor="middle" className="d-small d-muted d-mono">
          {t}
        </text>
      ))}
    </Svg>
  );
}

/* ───────────────────────── Hash table ───────────────────────── */
export function HashTableViz({ buckets, label, highlight }: { buckets: (string | number)[][]; label?: string; highlight?: number }) {
  const bh = 34, pad = 10, iw = 70;
  const maxLen = Math.max(1, ...buckets.map((b) => b.length));
  const w = pad * 2 + 60 + maxLen * (iw + 26) + 20;
  const h = pad * 2 + buckets.length * (bh + 6);
  return (
    <Svg w={w} h={h} label={label}>
      {buckets.map((b, i) => {
        const y = pad + i * (bh + 6);
        const hl = highlight === i;
        return (
          <g key={i} className={clsx(hl && "tone-blue")}>
            <rect x={pad} y={y} width={44} height={bh} rx={6} className={clsx("d-cell", hl && "d-cell-hl")} />
            <text x={pad + 22} y={y + bh / 2 + 1} textAnchor="middle" dominantBaseline="middle" className="d-small d-mono d-bold">
              {i}
            </text>
            {b.length === 0 && (
              <text x={pad + 56} y={y + bh / 2 + 4} className="d-small d-muted d-mono">∅</text>
            )}
            {b.map((v, j) => {
              const x = pad + 60 + j * (iw + 26);
              return (
                <g key={j}>
                  <line x1={j === 0 ? pad + 44 : x - 26} y1={y + bh / 2} x2={x - 2} y2={y + bh / 2} className="d-edge" markerEnd="url(#arrow)" />
                  <rect x={x} y={y} width={iw} height={bh} rx={6} className="d-cell" />
                  <text x={x + iw / 2} y={y + bh / 2 + 1} textAnchor="middle" dominantBaseline="middle" className="d-small d-mono">
                    {String(v)}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}
    </Svg>
  );
}

/* ───────────────────────── Bits ───────────────────────── */
export function Bits({ bits, groups, label, showIndex = true }: { bits: string; groups?: { len: number; label: string; tone?: Tone }[]; label?: string; showIndex?: boolean }) {
  const cw = 26, pad = 8;
  const n = bits.length;
  const w = n * cw + pad * 2, h = 34 + (showIndex ? 16 : 0) + (groups ? 24 : 0) + pad;
  const toneAt: (Tone | undefined)[] = [];
  const gs: { start: number; len: number; label: string; tone: Tone }[] = [];
  if (groups) {
    let s = 0;
    groups.forEach((g, gi) => {
      const tone = g.tone ?? (["rose", "amber", "blue", "green", "violet"] as Tone[])[gi % 5];
      for (let k = 0; k < g.len; k++) toneAt[s + k] = tone;
      gs.push({ start: s, len: g.len, label: g.label, tone });
      s += g.len;
    });
  }
  return (
    <Svg w={w} h={h} label={label}>
      {bits.split("").map((b, i) => (
        <g key={i} className={clsx(toneAt[i] && `tone-${toneAt[i]}`)}>
          <rect x={pad + i * cw + 1} y={pad} width={cw - 2} height={30} rx={4} className={clsx("d-cell", toneAt[i] && "d-cell-hl")} />
          <text x={pad + i * cw + cw / 2} y={pad + 16} textAnchor="middle" dominantBaseline="middle" className="d-text d-mono">
            {b}
          </text>
          {showIndex && (
            <text x={pad + i * cw + cw / 2} y={pad + 44} textAnchor="middle" className="d-tiny d-muted d-mono">
              {n - 1 - i}
            </text>
          )}
        </g>
      ))}
      {gs.map((g, i) => (
        <text key={i} x={pad + (g.start + g.len / 2) * cw} y={h - 6} textAnchor="middle" className={`d-small d-bold d-tone-text tone-${g.tone}`}>
          {g.label}
        </text>
      ))}
    </Svg>
  );
}

/* ───────────────────────── Big-O growth chart ───────────────────────── */
export function BigOChart({ label = "How runtime grows with input size n" }: { label?: string }) {
  const W = 560, H = 320, L = 50, B = 36, T = 14, R = 110;
  const pw = W - L - R, ph = H - T - B;
  const maxN = 20, maxY = 60;
  const fns: { name: string; f: (n: number) => number; tone: Tone }[] = [
    { name: "O(1)", f: () => 2, tone: "green" },
    { name: "O(log n)", f: (n) => Math.log2(Math.max(n, 1)) * 2, tone: "cyan" },
    { name: "O(n)", f: (n) => n, tone: "blue" },
    { name: "O(n log n)", f: (n) => n * Math.log2(Math.max(n, 1)), tone: "violet" },
    { name: "O(n²)", f: (n) => n * n, tone: "amber" },
    { name: "O(2ⁿ)", f: (n) => 2 ** n, tone: "rose" },
  ];
  const sx = (n: number) => L + (n / maxN) * pw;
  const sy = (y: number) => T + ph - (Math.min(y, maxY) / maxY) * ph;
  return (
    <Svg w={W} h={H} label={label}>
      <line x1={L} y1={T} x2={L} y2={T + ph} className="d-axis" />
      <line x1={L} y1={T + ph} x2={L + pw} y2={T + ph} className="d-axis" />
      <text x={L + pw / 2} y={H - 6} textAnchor="middle" className="d-small d-muted">input size n →</text>
      <text x={14} y={T + ph / 2} textAnchor="middle" className="d-small d-muted" transform={`rotate(-90 14 ${T + ph / 2})`}>operations →</text>
      {fns.map((fn) => {
        const pts: string[] = [];
        let lastX = 0, lastY = 0;
        for (let n = 0; n <= maxN; n += 0.25) {
          const y = fn.f(n);
          if (y > maxY) { pts.push(`${sx(n)},${sy(maxY)}`); lastX = sx(n); lastY = sy(maxY); break; }
          pts.push(`${sx(n)},${sy(y)}`);
          lastX = sx(n); lastY = sy(y);
        }
        return (
          <g key={fn.name} className={`tone-${fn.tone}`}>
            <polyline points={pts.join(" ")} fill="none" className="d-curve" />
            <text x={Math.min(lastX + 6, L + pw + 6)} y={lastY + 4} className="d-small d-bold d-tone-text">
              {fn.name}
            </text>
          </g>
        );
      })}
    </Svg>
  );
}

/* ───────────────────────── Memory / labeled row of boxes ───────────────────────── */
export function MemoryRow({ cells, label, startAddr, step = 1, cell = 64 }: { cells: { v: string; tone?: Tone; w?: number }[]; label?: string; startAddr?: number; step?: number; cell?: number }) {
  const pad = 10;
  let x = pad;
  const xs = cells.map((c) => { const cx = x; x += (c.w ?? 1) * cell; return cx; });
  const w = x + pad, h = startAddr !== undefined ? 70 : 52;
  return (
    <Svg w={w} h={h} label={label}>
      {cells.map((c, i) => (
        <g key={i} className={clsx(c.tone && `tone-${c.tone}`)}>
          <rect x={xs[i]} y={pad} width={(c.w ?? 1) * cell} height={34} className={clsx("d-grid", c.tone && "d-cell-hl")} />
          <text x={xs[i] + ((c.w ?? 1) * cell) / 2} y={pad + 18} textAnchor="middle" dominantBaseline="middle" className="d-small d-mono">
            {c.v}
          </text>
          {startAddr !== undefined && (
            <text x={xs[i] + 3} y={pad + 50} className="d-tiny d-muted d-mono">
              0x{(startAddr + i * step).toString(16).toUpperCase()}
            </text>
          )}
        </g>
      ))}
    </Svg>
  );
}
