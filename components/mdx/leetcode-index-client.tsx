"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { ExternalLink, Lock, Search } from "lucide-react";
import clsx from "clsx";

export type IndexRow = {
  id: number;
  title: string;
  difficulty: "easy" | "medium" | "hard";
  paid: boolean;
  url: string;
  lessons: { slug: string; title: string; href: string }[];
};

type Pattern = { slug: string; title: string; count: number };
type Sort = "difficulty" | "number" | "patterns";
const RANK = { easy: 0, medium: 1, hard: 2 } as const;

export function ProblemIndexClient({ rows, patterns, noun = "pattern" }: { rows: IndexRow[]; patterns: Pattern[]; noun?: string }) {
  const [q, setQ] = useState("");
  const [level, setLevel] = useState<"all" | IndexRow["difficulty"]>("all");
  const [pattern, setPattern] = useState("");
  const [free, setFree] = useState(false);
  const [sort, setSort] = useState<Sort>("difficulty");

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const out = rows.filter(
      (r) =>
        (level === "all" || r.difficulty === level) &&
        (!pattern || r.lessons.some((l) => l.slug === pattern)) &&
        (!free || !r.paid) &&
        (!needle || String(r.id) === needle || r.title.toLowerCase().includes(needle)),
    );
    out.sort((a, b) =>
      sort === "number"
        ? a.id - b.id
        : sort === "patterns"
          ? b.lessons.length - a.lessons.length || a.id - b.id
          : RANK[a.difficulty] - RANK[b.difficulty] || a.id - b.id,
    );
    return out;
  }, [rows, q, level, pattern, free, sort]);

  return (
    <div className="lc-index not-prose">
      <div className="lc-index-controls">
        <label className="lc-search">
          <Search size={15} />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Problem number or title" aria-label="Search problems" />
        </label>
        <select value={pattern} onChange={(e) => setPattern(e.target.value)} aria-label={noun}>
          <option value="">All {noun}s</option>
          {patterns.map((p) => (
            <option key={p.slug} value={p.slug}>
              {p.title} ({p.count})
            </option>
          ))}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label="Sort">
          <option value="difficulty">Sort: easy → hard</option>
          <option value="number">Sort: problem number</option>
          <option value="patterns">Sort: most {noun}s</option>
        </select>
      </div>
      <div className="lc-index-controls">
        <div className="lc-seg" role="group" aria-label="Difficulty">
          {(["all", "easy", "medium", "hard"] as const).map((d) => (
            <button key={d} type="button" className={clsx(level === d && "on", d !== "all" && `diff-${d}`)} onClick={() => setLevel(d)}>
              {d}
            </button>
          ))}
        </div>
        <label className="lc-check">
          <input type="checkbox" checked={free} onChange={(e) => setFree(e.target.checked)} /> Hide Premium
        </label>
        <span className="lc-count">{shown.length} shown</span>
      </div>
      <ul className="lc-index-list">
        {shown.map((r) => (
          <li key={r.id}>
            <span className="lc-num">{r.id}</span>
            <span className="lc-main">
              <a href={r.url} target="_blank" rel="noreferrer" className="problem-name">
                {r.title}
                {r.paid && <Lock size={12} className="lc-lock" aria-label="LeetCode Premium" />}
                <ExternalLink size={12} className="inline opacity-60" />
              </a>
              <span className="lc-meta">
                {r.lessons.map((l) => (
                  <Link key={l.slug} href={l.href} className="lc-group lc-link">
                    {l.title}
                  </Link>
                ))}
              </span>
            </span>
            <span className={clsx("diff-pill", `diff-${r.difficulty}`)}>{r.difficulty}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
