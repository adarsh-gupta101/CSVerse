"use client";
import { useMemo, useState } from "react";
import { VizShell, randomArray, useStepper } from "./shell";

type Step = { a: number[]; cmp?: number[]; swap?: number[]; sorted: number[]; pivot?: number; range?: [number, number]; msg: string };
type Algo = "bubble" | "selection" | "insertion" | "merge" | "quick" | "heap";

function gen(algo: Algo, input: number[]): Step[] {
  const a = [...input];
  const steps: Step[] = [];
  const sorted = new Set<number>();
  const push = (s: Omit<Step, "a" | "sorted">) => steps.push({ a: [...a], sorted: [...sorted], ...s });
  const n = a.length;
  push({ msg: "Initial array" });

  if (algo === "bubble") {
    for (let i = 0; i < n - 1; i++) {
      let swapped = false;
      for (let j = 0; j < n - 1 - i; j++) {
        push({ cmp: [j, j + 1], msg: `Compare a[${j}]=${a[j]} and a[${j + 1}]=${a[j + 1]}` });
        if (a[j] > a[j + 1]) {
          [a[j], a[j + 1]] = [a[j + 1], a[j]];
          swapped = true;
          push({ swap: [j, j + 1], msg: `${a[j + 1]} > ${a[j]} → swap` });
        }
      }
      sorted.add(n - 1 - i);
      push({ msg: `Pass ${i + 1} done: largest unsorted element bubbled to index ${n - 1 - i}` });
      if (!swapped) {
        for (let k = 0; k < n; k++) sorted.add(k);
        push({ msg: "No swaps in this pass → array is sorted (early exit)" });
        break;
      }
    }
  } else if (algo === "selection") {
    for (let i = 0; i < n - 1; i++) {
      let min = i;
      for (let j = i + 1; j < n; j++) {
        push({ cmp: [min, j], msg: `Current min a[${min}]=${a[min]}, check a[${j}]=${a[j]}` });
        if (a[j] < a[min]) min = j;
      }
      if (min !== i) {
        [a[i], a[min]] = [a[min], a[i]];
        push({ swap: [i, min], msg: `Place min ${a[i]} at index ${i}` });
      }
      sorted.add(i);
    }
  } else if (algo === "insertion") {
    sorted.add(0);
    for (let i = 1; i < n; i++) {
      let j = i;
      push({ cmp: [j], msg: `Insert ${a[i]} into the sorted prefix a[0..${i - 1}]` });
      while (j > 0 && a[j - 1] > a[j]) {
        [a[j - 1], a[j]] = [a[j], a[j - 1]];
        push({ swap: [j - 1, j], msg: `${a[j]} > ${a[j - 1]} → shift left` });
        j--;
      }
      for (let k = 0; k <= i; k++) sorted.add(k);
    }
  } else if (algo === "merge") {
    const ms = (l: number, r: number) => {
      if (l >= r) return;
      const m = (l + r) >> 1;
      ms(l, m);
      ms(m + 1, r);
      const tmp: number[] = [];
      let i = l, j = m + 1;
      push({ range: [l, r], msg: `Merge [${l}..${m}] and [${m + 1}..${r}]` });
      while (i <= m && j <= r) {
        push({ range: [l, r], cmp: [i, j], msg: `Compare ${a[i]} and ${a[j]} → take ${Math.min(a[i], a[j])}` });
        tmp.push(a[i] <= a[j] ? a[i++] : a[j++]);
      }
      while (i <= m) tmp.push(a[i++]);
      while (j <= r) tmp.push(a[j++]);
      for (let k = 0; k < tmp.length; k++) a[l + k] = tmp[k];
      if (l === 0 && r === n - 1) for (let k = 0; k < n; k++) sorted.add(k);
      push({ range: [l, r], msg: `Merged → [${tmp.join(", ")}]` });
    };
    ms(0, n - 1);
  } else if (algo === "quick") {
    const qs = (lo: number, hi: number) => {
      if (lo > hi) return;
      if (lo === hi) {
        sorted.add(lo);
        return;
      }
      const p = a[hi];
      let i = lo;
      push({ pivot: hi, range: [lo, hi], msg: `Partition [${lo}..${hi}] with pivot ${p} (Lomuto)` });
      for (let j = lo; j < hi; j++) {
        push({ pivot: hi, range: [lo, hi], cmp: [j], msg: `Is ${a[j]} < pivot ${p}?` });
        if (a[j] < p) {
          [a[i], a[j]] = [a[j], a[i]];
          push({ pivot: hi, range: [lo, hi], swap: [i, j], msg: `Yes → move ${a[i]} to the left side (index ${i})` });
          i++;
        }
      }
      [a[i], a[hi]] = [a[hi], a[i]];
      sorted.add(i);
      push({ swap: [i, hi], msg: `Pivot ${p} lands in its final position ${i}` });
      qs(lo, i - 1);
      qs(i + 1, hi);
    };
    qs(0, n - 1);
  } else if (algo === "heap") {
    const sift = (i: number, size: number) => {
      for (;;) {
        const l = 2 * i + 1, r = l + 1;
        let big = i;
        if (l < size && a[l] > a[big]) big = l;
        if (r < size && a[r] > a[big]) big = r;
        push({ cmp: [i, l, r].filter((x) => x < size), msg: `Sift-down at ${i}: largest of parent/children is ${a[big]}` });
        if (big === i) return;
        [a[i], a[big]] = [a[big], a[i]];
        push({ swap: [i, big], msg: `Swap ${a[big]} down` });
        i = big;
      }
    };
    for (let i = (n >> 1) - 1; i >= 0; i--) sift(i, n);
    push({ msg: "Max-heap built — root holds the maximum" });
    for (let end = n - 1; end > 0; end--) {
      [a[0], a[end]] = [a[end], a[0]];
      sorted.add(end);
      push({ swap: [0, end], msg: `Move max ${a[end]} to the end (index ${end})` });
      sift(0, end);
    }
  }
  for (let k = 0; k < n; k++) sorted.add(k);
  push({ msg: "✓ Sorted!" });
  return steps;
}

const INFO: Record<Algo, { name: string; time: string; space: string; stable: string }> = {
  bubble: { name: "Bubble sort", time: "O(n²)", space: "O(1)", stable: "stable" },
  selection: { name: "Selection sort", time: "O(n²)", space: "O(1)", stable: "not stable" },
  insertion: { name: "Insertion sort", time: "O(n²) · O(n) if nearly sorted", space: "O(1)", stable: "stable" },
  merge: { name: "Merge sort", time: "O(n log n)", space: "O(n)", stable: "stable" },
  quick: { name: "Quick sort", time: "O(n log n) avg · O(n²) worst", space: "O(log n)", stable: "not stable" },
  heap: { name: "Heap sort", time: "O(n log n)", space: "O(1)", stable: "not stable" },
};

export function SortingVisualizer({ algorithm = "bubble", size = 12, choose = true }: { algorithm?: Algo; size?: number; choose?: boolean }) {
  const [algo, setAlgo] = useState<Algo>(algorithm);
  const [input, setInput] = useState(() => [38, 27, 43, 3, 9, 82, 10, 55, 19, 64, 31, 72].slice(0, size));
  const steps = useMemo(() => gen(algo, input), [algo, input]);
  const st = useStepper(steps, 450);
  const s = st.step;
  const max = Math.max(...input);
  const info = INFO[algo];

  return (
    <VizShell
      title={info.name}
      stepper={st}
      onShuffle={() => setInput(randomArray(size))}
      message={s.msg}
      toolbar={
        choose ? (
          <select className="viz-select" value={algo} onChange={(e) => setAlgo(e.target.value as Algo)} aria-label="Algorithm">
            {(Object.keys(INFO) as Algo[]).map((k) => (
              <option key={k} value={k}>
                {INFO[k].name}
              </option>
            ))}
          </select>
        ) : null
      }
      legend={[
        { label: "comparing", tone: "amber" },
        { label: "swapping", tone: "rose" },
        { label: "pivot", tone: "violet" },
        { label: "sorted", tone: "green" },
      ]}
    >
      <div className="bars">
        {s.a.map((v, i) => {
          const tone = s.swap?.includes(i)
            ? "rose"
            : s.pivot === i
              ? "violet"
              : s.cmp?.includes(i)
                ? "amber"
                : s.sorted.includes(i)
                  ? "green"
                  : "";
          const out = s.range && (i < s.range[0] || i > s.range[1]);
          return (
            <div key={i} className={`bar-wrap ${tone ? `tone-${tone}` : ""}`} style={{ opacity: out ? 0.35 : 1 }}>
              <div className={`bar ${tone ? "is-hl" : ""}`} style={{ height: `${(v / max) * 100}%` }} />
              <span className="bar-label">{v}</span>
            </div>
          );
        })}
      </div>
      <div className="viz-meta">
        <span>Time: <b>{info.time}</b></span>
        <span>Space: <b>{info.space}</b></span>
        <span>{info.stable}</span>
      </div>
    </VizShell>
  );
}
