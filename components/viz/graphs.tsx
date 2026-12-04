"use client";
import { useMemo, useState } from "react";
import { VizShell, useStepper } from "./shell";

const NODES: Record<string, [number, number]> = {
  A: [60, 60], B: [190, 40], C: [130, 160], D: [310, 70], E: [260, 180], F: [420, 140], G: [380, 240], H: [160, 260],
};
const EDGES: [string, string, number][] = [
  ["A", "B", 4], ["A", "C", 2], ["B", "C", 1], ["B", "D", 5], ["C", "E", 8], ["C", "H", 3], ["D", "E", 2], ["D", "F", 6], ["E", "F", 3], ["E", "G", 4], ["F", "G", 1], ["H", "E", 2],
];

type GStep = { visited: string[]; frontier: string[]; current?: string; edge?: [string, string]; dist?: Record<string, number>; tree: [string, string][]; msg: string };

function adj() {
  const m = new Map<string, [string, number][]>();
  Object.keys(NODES).forEach((k) => m.set(k, []));
  EDGES.forEach(([a, b, w]) => {
    m.get(a)!.push([b, w]);
    m.get(b)!.push([a, w]);
  });
  m.forEach((v) => v.sort((x, y) => x[0].localeCompare(y[0])));
  return m;
}

function bfs(start: string): GStep[] {
  const g = adj(), s: GStep[] = [], visited = [start], q = [start], tree: [string, string][] = [];
  s.push({ visited: [...visited], frontier: [...q], tree: [], msg: `Enqueue start ${start}, mark visited` });
  while (q.length) {
    const u = q.shift()!;
    s.push({ visited: [...visited], frontier: [...q], current: u, tree: [...tree], msg: `Dequeue ${u} (FIFO) and scan its neighbours` });
    for (const [v] of g.get(u)!) {
      if (!visited.includes(v)) {
        visited.push(v);
        q.push(v);
        tree.push([u, v]);
        s.push({ visited: [...visited], frontier: [...q], current: u, edge: [u, v], tree: [...tree], msg: `${v} unvisited → mark visited & enqueue (the frontier grows one level at a time)` });
      }
    }
  }
  s.push({ visited, frontier: [], tree, msg: `✓ BFS order: ${visited.join(" → ")}. Highlighted edges form the shortest-path tree (unweighted).` });
  return s;
}

function dfs(start: string): GStep[] {
  const g = adj(), s: GStep[] = [], visited: string[] = [], stack: string[] = [start], tree: [string, string][] = [];
  const parent: Record<string, string> = {};
  s.push({ visited: [], frontier: [...stack], tree: [], msg: `Push ${start} onto the stack` });
  while (stack.length) {
    const u = stack.pop()!;
    if (visited.includes(u)) {
      s.push({ visited: [...visited], frontier: [...stack], current: u, tree: [...tree], msg: `${u} already visited → skip` });
      continue;
    }
    visited.push(u);
    if (parent[u]) tree.push([parent[u], u]);
    s.push({ visited: [...visited], frontier: [...stack], current: u, tree: [...tree], msg: `Pop ${u} (LIFO), visit it — go deep before wide` });
    const nb = [...g.get(u)!].reverse();
    for (const [v] of nb)
      if (!visited.includes(v)) {
        stack.push(v);
        parent[v] = u;
      }
    s.push({ visited: [...visited], frontier: [...stack], current: u, tree: [...tree], msg: `Push unvisited neighbours of ${u}: stack = [${stack.join(", ")}]` });
  }
  s.push({ visited, frontier: [], tree, msg: `✓ DFS order: ${visited.join(" → ")}` });
  return s;
}

function dijkstra(start: string): GStep[] {
  const g = adj(), s: GStep[] = [];
  const dist: Record<string, number> = {};
  const prev: Record<string, string> = {};
  Object.keys(NODES).forEach((k) => (dist[k] = Infinity));
  dist[start] = 0;
  const done: string[] = [];
  const pq = new Set([start]);
  const tree = () => Object.entries(prev).map(([v, u]) => [u, v] as [string, string]);
  s.push({ visited: [], frontier: [...pq], dist: { ...dist }, tree: [], msg: `dist[${start}] = 0, everything else ∞` });
  while (pq.size) {
    const u = [...pq].sort((a, b) => dist[a] - dist[b])[0];
    pq.delete(u);
    done.push(u);
    s.push({ visited: [...done], frontier: [...pq], current: u, dist: { ...dist }, tree: tree(), msg: `Extract min: ${u} (dist ${dist[u]}) — its distance is now final` });
    for (const [v, w] of g.get(u)!) {
      if (done.includes(v)) continue;
      if (dist[u] + w < dist[v]) {
        const old = dist[v];
        dist[v] = dist[u] + w;
        prev[v] = u;
        pq.add(v);
        s.push({ visited: [...done], frontier: [...pq], current: u, edge: [u, v], dist: { ...dist }, tree: tree(), msg: `Relax ${u}→${v}: ${dist[u]} + ${w} = ${dist[v]} < ${old === Infinity ? "∞" : old} → update` });
      }
    }
  }
  s.push({ visited: done, frontier: [], dist: { ...dist }, tree: tree(), msg: "✓ Shortest-path tree from the source is highlighted" });
  return s;
}

export function GraphTraversalViz({ algorithm = "bfs", choose = true }: { algorithm?: "bfs" | "dfs" | "dijkstra"; choose?: boolean }) {
  const [algo, setAlgo] = useState(algorithm);
  const steps = useMemo(() => (algo === "bfs" ? bfs("A") : algo === "dfs" ? dfs("A") : dijkstra("A")), [algo]);
  const st = useStepper(steps, 850);
  const s = st.step;
  const inTree = (a: string, b: string) => s.tree.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
  const isEdge = (a: string, b: string) => s.edge && ((s.edge[0] === a && s.edge[1] === b) || (s.edge[0] === b && s.edge[1] === a));
  return (
    <VizShell
      title={algo === "bfs" ? "Breadth-first search" : algo === "dfs" ? "Depth-first search" : "Dijkstra's shortest paths"}
      stepper={st}
      message={s.msg}
      toolbar={
        choose ? (
          <select className="viz-select" value={algo} onChange={(e) => setAlgo(e.target.value as typeof algo)}>
            <option value="bfs">BFS</option>
            <option value="dfs">DFS</option>
            <option value="dijkstra">Dijkstra</option>
          </select>
        ) : null
      }
      legend={[
        { label: "current", tone: "amber" },
        { label: algo === "bfs" ? "in queue" : algo === "dfs" ? "on stack" : "in priority queue", tone: "violet" },
        { label: "visited / final", tone: "green" },
      ]}
    >
      <svg viewBox="0 0 480 300" width="100%" style={{ maxWidth: 520 }} className="diagram-svg">
        {EDGES.map(([a, b, w]) => {
          const [x1, y1] = NODES[a], [x2, y2] = NODES[b];
          const tone = isEdge(a, b) ? "amber" : inTree(a, b) ? "green" : "";
          return (
            <g key={a + b} className={tone ? `tone-${tone}` : ""}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} className={tone ? "d-edge-accent d-thick" : "d-edge"} />
              {algo === "dijkstra" && (
                <g>
                  <rect x={(x1 + x2) / 2 - 9} y={(y1 + y2) / 2 - 9} width={18} height={17} rx={5} className="d-weight-bg" />
                  <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 + 1} textAnchor="middle" dominantBaseline="middle" className="d-small d-mono">
                    {w}
                  </text>
                </g>
              )}
            </g>
          );
        })}
        {Object.entries(NODES).map(([k, [x, y]]) => {
          const tone = s.current === k ? "amber" : s.visited.includes(k) ? "green" : s.frontier.includes(k) ? "violet" : "";
          return (
            <g key={k} className={tone ? `tone-${tone}` : ""}>
              <circle cx={x} cy={y} r={19} className={`d-node ${tone ? "d-cell-hl" : ""}`} />
              <text x={x} y={y + 1} textAnchor="middle" dominantBaseline="middle" className="d-text d-bold">
                {k}
              </text>
              {s.dist && (
                <text x={x} y={y - 26} textAnchor="middle" className="d-small d-mono d-tone-text">
                  {s.dist[k] === Infinity ? "∞" : s.dist[k]}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <div className="viz-row">
        <div>
          <div className="viz-sub">{algo === "bfs" ? "queue (front → back)" : algo === "dfs" ? "stack (bottom → top)" : "priority queue"}</div>
          <div className="mini-stack">{s.frontier.length ? s.frontier.map((k, i) => <span key={k + i}>{k}</span>) : <em>empty</em>}</div>
        </div>
        <div>
          <div className="viz-sub">visited order</div>
          <div className="mini-stack">{s.visited.length ? s.visited.map((k) => <span key={k}>{k}</span>) : <em>none</em>}</div>
        </div>
      </div>
    </VizShell>
  );
}

/* ───────────── BST playground ───────────── */
type BNode = { v: number; l: BNode | null; r: BNode | null };
function insert(n: BNode | null, v: number): BNode {
  if (!n) return { v, l: null, r: null };
  if (v < n.v) return { ...n, l: insert(n.l, v) };
  if (v > n.v) return { ...n, r: insert(n.r, v) };
  return n;
}
function minNode(n: BNode): BNode {
  return n.l ? minNode(n.l) : n;
}
function remove(n: BNode | null, v: number): BNode | null {
  if (!n) return null;
  if (v < n.v) return { ...n, l: remove(n.l, v) };
  if (v > n.v) return { ...n, r: remove(n.r, v) };
  if (!n.l) return n.r;
  if (!n.r) return n.l;
  const s = minNode(n.r);
  return { v: s.v, l: n.l, r: remove(n.r, s.v) };
}
function height(n: BNode | null): number {
  return n ? 1 + Math.max(height(n.l), height(n.r)) : 0;
}

export function BSTPlayground({ initial = [50, 30, 70, 20, 40, 60, 80] }: { initial?: number[] }) {
  const [root, setRoot] = useState<BNode | null>(() => initial.reduce<BNode | null>((t, v) => insert(t, v), null));
  const [val, setVal] = useState("45");
  const [path, setPath] = useState<number[]>([]);
  const [msg, setMsg] = useState("Insert, delete or search for a value. Watch the path the comparison takes.");

  const trace = (v: number) => {
    const p: number[] = [];
    let n = root;
    while (n) {
      p.push(n.v);
      if (v === n.v) break;
      n = v < n.v ? n.l : n.r;
    }
    return p;
  };

  type P = { v: number; x: number; y: number; px?: number; py?: number };
  const placed: P[] = [];
  let idx = 0;
  const walk = (n: BNode | null, d: number, parent?: P) => {
    if (!n) return;
    walk(n.l, d + 1, undefined);
    const p: P = { v: n.v, x: 30 + idx++ * 44, y: 30 + d * 58 };
    placed.push(p);
    walk(n.r, d + 1, undefined);
    void parent;
  };
  walk(root, 0);
  const pos = new Map(placed.map((p) => [p.v, p]));
  const edges: [P, P][] = [];
  const collect = (n: BNode | null) => {
    if (!n) return;
    if (n.l) edges.push([pos.get(n.v)!, pos.get(n.l.v)!]);
    if (n.r) edges.push([pos.get(n.v)!, pos.get(n.r.v)!]);
    collect(n.l);
    collect(n.r);
  };
  collect(root);
  const w = Math.max(200, idx * 44 + 20), h = Math.max(80, height(root) * 58 + 10);
  const num = Number(val);
  const ok = val.trim() !== "" && Number.isFinite(num);

  return (
    <div className="viz not-prose">
      <div className="viz-head">
        <span className="viz-badge">Interactive</span>
        <span className="viz-title">Binary search tree playground</span>
        <div className="viz-toolbar">
          <input className="viz-input" value={val} onChange={(e) => setVal(e.target.value)} aria-label="Value" />
          <button className="viz-pill" disabled={!ok} onClick={() => { const p = trace(num); setPath(p); setRoot(insert(root, num)); setMsg(`Insert ${num}: path ${p.join(" → ")} → attach as leaf`); }}>Insert</button>
          <button className="viz-pill" disabled={!ok} onClick={() => { const p = trace(num); setPath(p); const found = p[p.length - 1] === num; setMsg(found ? `Found ${num} after ${p.length} comparisons: ${p.join(" → ")}` : `${num} not found. Path: ${p.join(" → ")} → null`); }}>Search</button>
          <button className="viz-pill" disabled={!ok} onClick={() => { setPath([]); setRoot(remove(root, num)); setMsg(`Delete ${num}: leaf → remove; one child → splice; two children → replace with inorder successor`); }}>Delete</button>
          <button className="viz-pill" onClick={() => { const vals = [10, 20, 30, 40, 50, 60]; setRoot(vals.reduce<BNode | null>((t, v) => insert(t, v), null)); setPath([]); setMsg("Inserting sorted data degenerates the BST into a linked list → O(n) operations. This is why balanced trees (AVL, Red-Black) exist."); }}>Sorted insert</button>
        </div>
      </div>
      <div className="viz-stage">
        <svg viewBox={`0 0 ${w} ${h}`} width="100%" style={{ maxWidth: w }} className="diagram-svg">
          {edges.map(([a, b], i) => (
            <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} className={path.includes(a.v) && path.includes(b.v) ? "d-edge-accent d-thick tone-amber" : "d-edge"} />
          ))}
          {placed.map((p) => {
            const on = path.includes(p.v);
            return (
              <g key={p.v} className={on ? "tone-amber" : ""}>
                <circle cx={p.x} cy={p.y} r={17} className={`d-node ${on ? "d-cell-hl" : ""}`} />
                <text x={p.x} y={p.y + 1} textAnchor="middle" dominantBaseline="middle" className="d-small d-mono d-bold">
                  {p.v}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="viz-message">{msg}</div>
      <div className="viz-meta">
        <span>Nodes: <b>{placed.length}</b></span>
        <span>Height: <b>{height(root)}</b></span>
        <span>In-order: <b className="font-mono">{placed.map((p) => p.v).join(" ")}</b></span>
      </div>
    </div>
  );
}
