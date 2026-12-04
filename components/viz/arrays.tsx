"use client";
import { useMemo, useState } from "react";
import { CellRow, VizShell, useStepper } from "./shell";

type Ptr = Record<number, string>;
function ptrs(entries: [number, string][]): Ptr {
  const out: Ptr = {};
  for (const [i, n] of entries) if (i >= 0) out[i] = out[i] ? `${out[i]},${n}` : n;
  return out;
}

/* ───────────── Binary search ───────────── */
export function BinarySearchViz({ values = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91], target: t0 = 23 }: { values?: number[]; target?: number }) {
  const [target, setTarget] = useState(t0);
  const steps = useMemo(() => {
    const s: { lo: number; hi: number; mid: number; msg: string; found?: number; out: number[] }[] = [];
    let lo = 0, hi = values.length - 1;
    const out: number[] = [];
    s.push({ lo, hi, mid: -1, msg: `Search for ${target}. lo=0, hi=${hi}`, out: [] });
    while (lo <= hi) {
      const mid = lo + ((hi - lo) >> 1);
      s.push({ lo, hi, mid, msg: `mid = ${lo} + (${hi}-${lo})/2 = ${mid} → a[mid] = ${values[mid]}`, out: [...out] });
      if (values[mid] === target) {
        s.push({ lo, hi, mid, found: mid, msg: `✓ Found ${target} at index ${mid} in ${s.filter((x) => x.mid >= 0).length} probes`, out: [...out] });
        return s;
      }
      if (values[mid] < target) {
        for (let k = lo; k <= mid; k++) out.push(k);
        s.push({ lo: mid + 1, hi, mid, msg: `${values[mid]} < ${target} → discard left half, lo = ${mid + 1}`, out: [...out] });
        lo = mid + 1;
      } else {
        for (let k = mid; k <= hi; k++) out.push(k);
        s.push({ lo, hi: mid - 1, mid, msg: `${values[mid]} > ${target} → discard right half, hi = ${mid - 1}`, out: [...out] });
        hi = mid - 1;
      }
    }
    s.push({ lo, hi, mid: -1, msg: `lo > hi → ${target} is not present (insertion point = ${lo})`, out: [...out] });
    return s;
  }, [values, target]);
  const st = useStepper(steps, 900);
  const s = st.step;
  const tones: Record<number, string> = {};
  s.out.forEach((k) => (tones[k] = "slate"));
  if (s.mid >= 0) tones[s.mid] = s.found !== undefined ? "green" : "amber";
  return (
    <VizShell
      title="Binary search"
      stepper={st}
      message={s.msg}
      toolbar={
        <label className="viz-inline">
          target
          <select className="viz-select" value={target} onChange={(e) => setTarget(Number(e.target.value))}>
            {[...values, 40, 1, 100].map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </label>
      }
    >
      <CellRow values={values} tones={tones} labels={ptrs([[s.lo, "lo"], [s.hi, "hi"], [s.mid, "mid"]].filter(([i]) => (i as number) < values.length) as [number, string][])} />
    </VizShell>
  );
}

/* ───────────── Two pointers: pair with target sum in sorted array ───────────── */
export function TwoPointersViz({ values = [1, 3, 4, 6, 8, 11, 14, 17], target = 19 }: { values?: number[]; target?: number }) {
  const steps = useMemo(() => {
    const s: { l: number; r: number; msg: string; done?: boolean }[] = [];
    let l = 0, r = values.length - 1;
    while (l < r) {
      const sum = values[l] + values[r];
      if (sum === target) {
        s.push({ l, r, done: true, msg: `${values[l]} + ${values[r]} = ${target} ✓ pair found!` });
        return s;
      }
      if (sum < target) {
        s.push({ l, r, msg: `${values[l]} + ${values[r]} = ${sum} < ${target} → need bigger sum → move L right` });
        l++;
      } else {
        s.push({ l, r, msg: `${values[l]} + ${values[r]} = ${sum} > ${target} → need smaller sum → move R left` });
        r--;
      }
    }
    s.push({ l, r, msg: "Pointers crossed → no pair" });
    return s;
  }, [values, target]);
  const st = useStepper(steps, 1000);
  const s = st.step;
  const tones: Record<number, string> = { [s.l]: s.done ? "green" : "blue", [s.r]: s.done ? "green" : "violet" };
  return (
    <VizShell title={`Two pointers — find a pair summing to ${target}`} stepper={st} message={s.msg}>
      <CellRow values={values} tones={tones} labels={ptrs([[s.l, "L"], [s.r, "R"]])} />
    </VizShell>
  );
}

/* ───────────── Sliding window: longest substring without repeating chars ───────────── */
export function SlidingWindowViz({ text = "abcabcbbxyz" }: { text?: string }) {
  const steps = useMemo(() => {
    const s: { l: number; r: number; best: [number, number]; msg: string; dup?: number }[] = [];
    const last = new Map<string, number>();
    let l = 0;
    let best: [number, number] = [0, -1];
    for (let r = 0; r < text.length; r++) {
      const c = text[r];
      if (last.has(c) && last.get(c)! >= l) {
        const dupAt = last.get(c)!;
        s.push({ l, r, best, dup: dupAt, msg: `'${c}' already in window at index ${dupAt} → shrink: L jumps to ${dupAt + 1}` });
        l = dupAt + 1;
      }
      last.set(c, r);
      if (r - l > best[1] - best[0]) best = [l, r];
      s.push({ l, r, best, msg: `Window "${text.slice(l, r + 1)}" (len ${r - l + 1}). Best so far: "${text.slice(best[0], best[1] + 1)}"` });
    }
    s.push({ l, r: text.length - 1, best, msg: `✓ Answer: "${text.slice(best[0], best[1] + 1)}", length ${best[1] - best[0] + 1}. Each char entered & left the window at most once → O(n)` });
    return s;
  }, [text]);
  const st = useStepper(steps, 900);
  const s = st.step;
  const tones: Record<number, string> = {};
  for (let k = s.l; k <= s.r; k++) tones[k] = "blue";
  if (s.dup !== undefined) tones[s.dup] = "rose";
  if (s.dup !== undefined) tones[s.r] = "rose";
  return (
    <VizShell title="Sliding window — longest substring without repeats" stepper={st} message={s.msg} legend={[{ label: "window", tone: "blue" }, { label: "duplicate", tone: "rose" }]}>
      <CellRow values={text.split("")} tones={tones} labels={ptrs([[s.l, "L"], [s.r, "R"]])} />
    </VizShell>
  );
}

/* ───────────── Monotonic stack: next greater element ───────────── */
export function MonotonicStackViz({ values = [2, 7, 3, 5, 4, 6, 8, 1] }: { values?: number[] }) {
  const steps = useMemo(() => {
    const s: { i: number; stack: number[]; res: (number | string)[]; msg: string; pop?: number }[] = [];
    const res: (number | string)[] = values.map(() => "?");
    const stack: number[] = [];
    for (let i = 0; i < values.length; i++) {
      s.push({ i, stack: [...stack], res: [...res], msg: `Look at ${values[i]}` });
      while (stack.length && values[stack[stack.length - 1]] < values[i]) {
        const j = stack.pop()!;
        res[j] = values[i];
        s.push({ i, stack: [...stack], res: [...res], pop: j, msg: `${values[i]} > ${values[j]} → pop index ${j}; its next greater is ${values[i]}` });
      }
      stack.push(i);
      s.push({ i, stack: [...stack], res: [...res], msg: `Push index ${i} (${values[i]}). Stack stays decreasing.` });
    }
    stack.forEach((j) => (res[j] = -1));
    s.push({ i: values.length - 1, stack: [], res: [...res], msg: "Remaining indices have no greater element → -1. Each index pushed/popped once → O(n)" });
    return s;
  }, [values]);
  const st = useStepper(steps, 850);
  const s = st.step;
  const tones: Record<number, string> = { [s.i]: "amber" };
  s.stack.forEach((k) => (tones[k] = tones[k] ?? "violet"));
  if (s.pop !== undefined) tones[s.pop] = "green";
  return (
    <VizShell title="Monotonic stack — next greater element" stepper={st} message={s.msg} legend={[{ label: "current", tone: "amber" }, { label: "on stack", tone: "violet" }, { label: "resolved", tone: "green" }]}>
      <CellRow values={values} tones={tones} labels={{ [s.i]: "i" }} />
      <div className="viz-row">
        <div>
          <div className="viz-sub">stack (indices, bottom → top)</div>
          <div className="mini-stack">{s.stack.length ? s.stack.map((k) => <span key={k}>{k}:{values[k]}</span>) : <em>empty</em>}</div>
        </div>
        <div>
          <div className="viz-sub">result</div>
          <CellRow values={s.res} cell={36} />
        </div>
      </div>
    </VizShell>
  );
}

/* ───────────── Linked list reversal ───────────── */
export function LinkedListReverseViz({ values = [1, 2, 3, 4, 5] }: { values?: number[] }) {
  const steps = useMemo(() => {
    const n = values.length;
    const next: (number | null)[] = values.map((_, i) => (i < n - 1 ? i + 1 : null));
    const s: { next: (number | null)[]; prev: number | null; curr: number | null; msg: string }[] = [];
    let prev: number | null = null;
    let curr: number | null = 0;
    s.push({ next: [...next], prev, curr, msg: "prev = null, curr = head" });
    while (curr !== null) {
      const nxt: number | null = next[curr];
      next[curr] = prev;
      s.push({ next: [...next], prev, curr, msg: `Save next (${nxt === null ? "null" : values[nxt]}), point ${values[curr]}.next → ${prev === null ? "null" : values[prev]}` });
      prev = curr;
      curr = nxt;
      s.push({ next: [...next], prev, curr, msg: `Advance: prev = ${values[prev]}, curr = ${curr === null ? "null" : values[curr]}` });
    }
    s.push({ next: [...next], prev, curr, msg: `✓ Done — new head is prev (${values[prev!]}). O(n) time, O(1) space` });
    return s;
  }, [values]);
  const st = useStepper(steps, 1000);
  const s = st.step;
  return (
    <VizShell title="Reverse a linked list in place" stepper={st} message={s.msg} legend={[{ label: "prev", tone: "violet" }, { label: "curr", tone: "amber" }]}>
      <div className="ll-row">
        {values.map((v, i) => {
          const tone = s.prev === i ? "violet" : s.curr === i ? "amber" : "";
          const nx = s.next[i];
          return (
            <div key={i} className={`ll-node ${tone ? `tone-${tone}` : ""}`}>
              <div className={`ll-box ${tone ? "is-hl" : ""}`}>{v}</div>
              <div className="ll-ptr">→ {nx === null ? "null" : values[nx]}</div>
              <div className="ll-tag">{s.prev === i ? "prev" : s.curr === i ? "curr" : ""}</div>
            </div>
          );
        })}
      </div>
    </VizShell>
  );
}
