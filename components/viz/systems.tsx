"use client";
import { useMemo, useState } from "react";
import { VizShell, useStepper } from "./shell";

/* ───────────── 5-stage CPU pipeline ───────────── */
type Instr = { text: string; dst?: string; src: string[]; load?: boolean };
const PROGRAM: Instr[] = [
  { text: "lw   x1, 0(x2)", dst: "x1", src: ["x2"], load: true },
  { text: "add  x3, x1, x4", dst: "x3", src: ["x1", "x4"] },
  { text: "sub  x5, x3, x6", dst: "x5", src: ["x3", "x6"] },
  { text: "and  x7, x8, x9", dst: "x7", src: ["x8", "x9"] },
  { text: "or   x10, x5, x7", dst: "x10", src: ["x5", "x7"] },
];

export function PipelineViz() {
  const [fwd, setFwd] = useState(true);
  const sched = useMemo(() => {
    const ex: number[] = [], id: number[] = [], f: number[] = [];
    PROGRAM.forEach((ins, k) => {
      let e = k === 0 ? 2 : ex[k - 1] + 1;
      PROGRAM.slice(0, k).forEach((p, pi) => {
        if (!p.dst || !ins.src.includes(p.dst)) return;
        if (fwd) e = Math.max(e, p.load ? ex[pi] + 2 : ex[pi] + 1);
        else e = Math.max(e, ex[pi] + 3); // wait until producer's WB (reg file written 1st half, read 2nd half)
      });
      ex.push(e);
      id.push(k === 0 ? 1 : Math.max(k + 1, ex[k - 1]));
      f.push(k === 0 ? 0 : id[k - 1]);
    });
    const cycles = Math.max(...ex) + 3;
    const grid = PROGRAM.map((_, k) => {
      const row: string[] = Array(cycles).fill("");
      for (let c = f[k]; c < id[k]; c++) row[c] = c === id[k] - 1 ? "IF" : "IF·";
      for (let c = id[k]; c < ex[k]; c++) row[c] = c === ex[k] - 1 ? "ID" : "stall";
      row[ex[k]] = "EX";
      row[ex[k] + 1] = "MEM";
      row[ex[k] + 2] = "WB";
      return row;
    });
    return { grid, cycles, stalls: cycles - (PROGRAM.length + 4) };
  }, [fwd]);
  const steps = useMemo(() => Array.from({ length: sched.cycles }, (_, c) => c), [sched.cycles]);
  const st = useStepper(steps, 800);
  const cyc = st.step;
  const ideal = PROGRAM.length + 4;
  return (
    <VizShell
      title="5-stage RISC pipeline"
      stepper={st}
      toolbar={
        <label className="viz-inline">
          <input type="checkbox" checked={fwd} onChange={(e) => setFwd(e.target.checked)} /> forwarding
        </label>
      }
      message={
        <>
          Cycle <b>{cyc + 1}</b>. Total {sched.cycles} cycles (ideal {ideal}) → <b>{sched.stalls}</b> stall cycle{sched.stalls === 1 ? "" : "s"}.{" "}
          {fwd ? "With forwarding only the load-use hazard (lw → add) costs a bubble." : "Without forwarding, every RAW dependency waits for write-back."}
        </>
      }
      legend={[{ label: "IF", tone: "blue" }, { label: "ID", tone: "violet" }, { label: "EX", tone: "amber" }, { label: "MEM", tone: "cyan" }, { label: "WB", tone: "green" }, { label: "stall", tone: "rose" }]}
    >
      <div className="pipe-wrap">
        <table className="pipe">
          <thead>
            <tr>
              <th>instruction</th>
              {Array.from({ length: sched.cycles }, (_, c) => (
                <th key={c} className={c === cyc ? "pipe-now" : ""}>{c + 1}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PROGRAM.map((ins, k) => (
              <tr key={k}>
                <td className="pipe-ins">{ins.text}</td>
                {sched.grid[k].map((s, c) => {
                  const tone = s.startsWith("IF") ? "blue" : s === "ID" ? "violet" : s === "EX" ? "amber" : s === "MEM" ? "cyan" : s === "WB" ? "green" : s === "stall" ? "rose" : "";
                  return (
                    <td key={c} className={`${c === cyc ? "pipe-now" : ""} ${c > cyc ? "pipe-future" : ""}`}>
                      {s && <span className={`pipe-cell tone-${tone}`}>{s === "IF·" ? "IF" : s}</span>}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </VizShell>
  );
}

/* ───────────── Cache simulator ───────────── */
export function CacheSimulator() {
  const [ways, setWays] = useState(1);
  const LINES = 8, BLOCK = 16;
  const addrs = [0x00, 0x04, 0x10, 0x84, 0x00, 0x104, 0x14, 0x80, 0x00, 0x90, 0x04, 0x184];
  const steps = useMemo(() => {
    const sets = LINES / ways;
    const offBits = Math.log2(BLOCK), idxBits = Math.log2(sets);
    const cache: { tag: number; valid: boolean; lru: number }[][] = Array.from({ length: sets }, () => Array.from({ length: ways }, () => ({ tag: -1, valid: false, lru: 0 })));
    const out: { addr: number; tag: number; idx: number; off: number; hit: boolean; way: number; snap: typeof cache; hits: number; msg: string }[] = [];
    let hits = 0;
    addrs.forEach((a, t) => {
      const off = a & (BLOCK - 1), idx = (a >> offBits) & (sets - 1), tag = a >> (offBits + idxBits);
      const set = cache[idx];
      let way = set.findIndex((l) => l.valid && l.tag === tag);
      const hit = way >= 0;
      let msg = "";
      if (hit) {
        hits++;
        msg = `Hit! set ${idx} already holds tag ${tag}`;
      } else {
        const empty = set.findIndex((l) => !l.valid);
        way = empty >= 0 ? empty : set.reduce((m, l, i) => (l.lru < set[m].lru ? i : m), 0);
        msg = empty >= 0 ? `Miss (compulsory) → load block into set ${idx}, way ${way}` : `Miss (conflict) → evict LRU tag ${set[way].tag} from set ${idx}`;
        set[way] = { tag, valid: true, lru: 0 };
      }
      set[way].lru = t + 1;
      out.push({ addr: a, tag, idx, off, hit, way, snap: cache.map((s) => s.map((l) => ({ ...l }))), hits, msg });
    });
    return { out, offBits, idxBits };
  }, [ways]);
  const st = useStepper(steps.out, 1100);
  const s = st.step;
  const bits = 10;
  const bin = s.addr.toString(2).padStart(bits, "0");
  const tagBits = bits - steps.idxBits - steps.offBits;
  return (
    <VizShell
      title={`Cache: ${LINES} lines × ${BLOCK}-byte blocks`}
      stepper={st}
      toolbar={
        <select className="viz-select" value={ways} onChange={(e) => setWays(Number(e.target.value))}>
          <option value={1}>direct-mapped</option>
          <option value={2}>2-way set associative</option>
          <option value={4}>4-way set associative</option>
          <option value={8}>fully associative</option>
        </select>
      }
      message={
        <>
          Access <b className="font-mono">0x{s.addr.toString(16).padStart(3, "0")}</b> → <b className={s.hit ? "text-ok" : "text-bad"}>{s.hit ? "HIT" : "MISS"}</b>. {s.msg}. Hit rate so far: {s.hits}/{st.i + 1}
        </>
      }
    >
      <div className="addr-split">
        <span className="tone-violet"><i>tag</i><b>{bin.slice(0, tagBits)}</b><small>{s.tag}</small></span>
        {steps.idxBits > 0 && <span className="tone-blue"><i>index</i><b>{bin.slice(tagBits, tagBits + steps.idxBits)}</b><small>{s.idx}</small></span>}
        <span className="tone-slate"><i>offset</i><b>{bin.slice(bits - steps.offBits)}</b><small>{s.off}</small></span>
      </div>
      <table className="cache-table">
        <thead>
          <tr>
            <th>set</th>
            {Array.from({ length: ways }, (_, w) => (
              <th key={w}>way {w}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {s.snap.map((set, i) => (
            <tr key={i} className={i === s.idx ? "cache-active" : ""}>
              <td>{i}</td>
              {set.map((l, w) => (
                <td key={w} className={i === s.idx && w === s.way ? (s.hit ? "tone-green cache-hit" : "tone-rose cache-miss") : ""}>
                  {l.valid ? <span className="font-mono">tag {l.tag}</span> : <span className="opacity-40">—</span>}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </VizShell>
  );
}

/* ───────────── TCP lifecycle ───────────── */
const TCP = [
  { from: 0, label: "SYN  seq=100", c: "SYN_SENT", s: "LISTEN", msg: "Client picks a random initial sequence number (ISN) and sends SYN." },
  { from: 1, label: "SYN-ACK  seq=300 ack=101", c: "SYN_SENT", s: "SYN_RCVD", msg: "Server acknowledges client ISN+1 and sends its own ISN." },
  { from: 0, label: "ACK  ack=301", c: "ESTABLISHED", s: "ESTABLISHED", msg: "Client acks the server ISN. Connection established after 1 RTT (1.5 trips)." },
  { from: 0, label: "DATA  seq=101 len=500", c: "ESTABLISHED", s: "ESTABLISHED", msg: "Bytes are numbered; the receiver acks the next byte it expects." },
  { from: 1, label: "ACK  ack=601", c: "ESTABLISHED", s: "ESTABLISHED", msg: "Cumulative ACK: 'I have everything up to byte 600'." },
  { from: 0, label: "FIN", c: "FIN_WAIT_1", s: "ESTABLISHED", msg: "Client is done sending → FIN (half-close)." },
  { from: 1, label: "ACK", c: "FIN_WAIT_2", s: "CLOSE_WAIT", msg: "Server acks the FIN; it may still send remaining data." },
  { from: 1, label: "FIN", c: "FIN_WAIT_2", s: "LAST_ACK", msg: "Server finishes and sends its own FIN." },
  { from: 0, label: "ACK", c: "TIME_WAIT", s: "CLOSED", msg: "Client acks and waits 2×MSL in TIME_WAIT so stray packets die out." },
];
export function TcpHandshakeViz() {
  const steps = useMemo(() => TCP.map((_, i) => i), []);
  const st = useStepper(steps, 1300);
  const cur = TCP[st.step];
  return (
    <VizShell title="TCP: handshake → data → teardown" stepper={st} message={cur.msg}>
      <div className="tcp">
        <div className="tcp-head">
          <div><b>Client</b><span className="tcp-state">{cur.c}</span></div>
          <div><b>Server</b><span className="tcp-state">{cur.s}</span></div>
        </div>
        <div className="tcp-lines">
          {TCP.slice(0, st.step + 1).map((m, i) => (
            <div key={i} className={`tcp-msg ${m.from === 0 ? "ltr" : "rtl"} ${i === st.step ? "is-new" : ""} ${i < 3 ? "tone-blue" : i < 5 ? "tone-green" : "tone-rose"}`}>
              <span className="tcp-label">{m.label}</span>
              <span className="tcp-arrow" />
            </div>
          ))}
        </div>
      </div>
    </VizShell>
  );
}

/* ───────────── Page replacement ───────────── */
export function PageReplacementViz({ refs = [7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2], frames = 3 }: { refs?: number[]; frames?: number }) {
  const [algo, setAlgo] = useState<"FIFO" | "LRU" | "OPT">("LRU");
  const cols = useMemo(() => {
    const mem: number[] = [];
    const lastUse = new Map<number, number>();
    let fifo = 0;
    return refs.map((p, t) => {
      let fault = false, victim: number | undefined;
      if (!mem.includes(p)) {
        fault = true;
        if (mem.length < frames) mem.push(p);
        else {
          let slot = 0;
          if (algo === "FIFO") { slot = fifo; fifo = (fifo + 1) % frames; }
          else if (algo === "LRU") slot = mem.reduce((m, q, i) => ((lastUse.get(q) ?? -1) < (lastUse.get(mem[m]) ?? -1) ? i : m), 0);
          else {
            slot = mem.reduce((m, q, i) => {
              const nq = refs.indexOf(q, t + 1), nm = refs.indexOf(mem[m], t + 1);
              return (nq === -1 ? Infinity : nq) > (nm === -1 ? Infinity : nm) ? i : m;
            }, 0);
          }
          victim = mem[slot];
          mem[slot] = p;
        }
      }
      lastUse.set(p, t);
      return { p, mem: [...mem], fault, victim };
    });
  }, [algo, refs, frames]);
  const steps = useMemo(() => cols.map((_, i) => i), [cols]);
  const st = useStepper(steps, 700);
  const faults = cols.slice(0, st.step + 1).filter((c) => c.fault).length;
  const c = cols[st.step];
  return (
    <VizShell
      title={`Page replacement — ${frames} frames`}
      stepper={st}
      toolbar={
        <select className="viz-select" value={algo} onChange={(e) => setAlgo(e.target.value as typeof algo)}>
          <option>FIFO</option>
          <option>LRU</option>
          <option>OPT</option>
        </select>
      }
      message={
        <>
          Reference <b>{c.p}</b>: {c.fault ? (c.victim !== undefined ? `page fault → evict ${c.victim}` : "page fault (frame free)") : "hit"}. Faults so far: <b>{faults}</b>
          {st.step === cols.length - 1 && ` — total ${faults} faults with ${algo}`}
        </>
      }
    >
      <div className="pr-grid">
        {cols.map((col, i) => (
          <div key={i} className={`pr-col ${i > st.step ? "pr-future" : ""} ${i === st.step ? "pr-now" : ""}`}>
            <div className="pr-ref">{col.p}</div>
            {Array.from({ length: frames }, (_, f) => (
              <div key={f} className={`pr-frame ${col.fault && col.mem[f] === col.p ? "tone-rose is-hl" : ""}`}>{col.mem[f] ?? ""}</div>
            ))}
            <div className="pr-flag">{col.fault ? "F" : "✓"}</div>
          </div>
        ))}
      </div>
    </VizShell>
  );
}

/* ───────────── JavaScript event loop ───────────── */
const EL_CODE = [
  "console.log('A');",
  "setTimeout(() => console.log('B'), 0);",
  "Promise.resolve().then(() => console.log('C'));",
  "queueMicrotask(() => console.log('D'));",
  "console.log('E');",
];
const EL_STEPS: { line: number; stack: string[]; web: string[]; micro: string[]; macro: string[]; out: string[]; msg: string }[] = [
  { line: -1, stack: ["main()"], web: [], micro: [], macro: [], out: [], msg: "Script starts: the whole file runs as one macrotask on the call stack." },
  { line: 0, stack: ["main()", "console.log('A')"], web: [], micro: [], macro: [], out: ["A"], msg: "Synchronous log → prints A immediately." },
  { line: 1, stack: ["main()", "setTimeout"], web: ["timer 0ms → cb B"], micro: [], macro: [], out: ["A"], msg: "setTimeout hands the callback to the host (browser/Node) timer API." },
  { line: 1, stack: ["main()"], web: [], micro: [], macro: ["cb B"], out: ["A"], msg: "Timer expires (0ms) → callback B is queued in the macrotask (task) queue." },
  { line: 2, stack: ["main()", "Promise.then"], web: [], micro: ["cb C"], macro: ["cb B"], out: ["A"], msg: "Promise already resolved → .then callback goes to the microtask queue." },
  { line: 3, stack: ["main()", "queueMicrotask"], web: [], micro: ["cb C", "cb D"], macro: ["cb B"], out: ["A"], msg: "queueMicrotask adds D to the microtask queue." },
  { line: 4, stack: ["main()", "console.log('E')"], web: [], micro: ["cb C", "cb D"], macro: ["cb B"], out: ["A", "E"], msg: "Synchronous log → E." },
  { line: -1, stack: [], web: [], micro: ["cb C", "cb D"], macro: ["cb B"], out: ["A", "E"], msg: "Script finished; call stack empty. Event loop: drain ALL microtasks first." },
  { line: -1, stack: ["cb C"], web: [], micro: ["cb D"], macro: ["cb B"], out: ["A", "E", "C"], msg: "Run microtask C." },
  { line: -1, stack: ["cb D"], web: [], micro: [], macro: ["cb B"], out: ["A", "E", "C", "D"], msg: "Run microtask D. Microtask queue now empty." },
  { line: -1, stack: [], web: [], micro: [], macro: ["cb B"], out: ["A", "E", "C", "D"], msg: "(Browser may render here.) Then take ONE macrotask." },
  { line: -1, stack: ["cb B"], web: [], micro: [], macro: [], out: ["A", "E", "C", "D", "B"], msg: "Run timer callback B. Final output: A E C D B" },
];
export function EventLoopViz() {
  const st = useStepper(EL_STEPS, 1300);
  const s = st.step;
  const Box = ({ title, items, tone }: { title: string; items: string[]; tone: string }) => (
    <div className={`el-box tone-${tone}`}>
      <div className="el-title">{title}</div>
      <div className="el-items">{items.length ? items.map((x, i) => <span key={x + i}>{x}</span>) : <em>empty</em>}</div>
    </div>
  );
  return (
    <VizShell title="The JavaScript event loop" stepper={st} message={s.msg}>
      <div className="el-grid">
        <pre className="el-code">
          {EL_CODE.map((l, i) => (
            <div key={i} className={i === s.line ? "el-line-now" : ""}>
              <span className="el-ln">{i + 1}</span>
              {l}
            </div>
          ))}
        </pre>
        <div className="el-side">
          <Box title="Call stack" items={[...s.stack].reverse()} tone="amber" />
          <Box title="Web APIs / host" items={s.web} tone="slate" />
          <Box title="Microtask queue" items={s.micro} tone="violet" />
          <Box title="Macrotask queue" items={s.macro} tone="blue" />
          <Box title="Console" items={s.out} tone="green" />
        </div>
      </div>
    </VizShell>
  );
}
