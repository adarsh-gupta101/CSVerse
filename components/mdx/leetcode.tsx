import Link from "next/link";
import { ExternalLink, Flame, Lock } from "lucide-react";
import clsx from "clsx";
import data from "@/lib/leetcode-data.json";
import { ProblemIndexClient, type IndexRow } from "./leetcode-index-client";

type Difficulty = "easy" | "medium" | "hard";
type Entry = { title: string; difficulty: Difficulty; paid: boolean; slug: string };
type LessonList = { title: string; problems: [number, string, string][] };

const catalog = data.catalog as unknown as Record<string, Entry>;
const lessons = data.lessons as unknown as Record<string, LessonList>;
const LEVELS: Difficulty[] = ["easy", "medium", "hard"];

export const leetcodeUrl = (slug: string) => `https://leetcode.com/problems/${slug}/`;

/** Every LeetCode problem for one pattern lesson, grouped Easy → Medium → Hard. */
export function LeetCodeProblems({ lesson, title = "LeetCode problems for this pattern" }: { lesson: string; title?: string }) {
  const list = lessons[lesson];
  if (!list) return null;
  const rows = list.problems.map(([id, group, note]) => ({ id, group, note, ...catalog[String(id)] }));
  const by = Object.fromEntries(LEVELS.map((d) => [d, rows.filter((r) => r.difficulty === d)])) as Record<Difficulty, typeof rows>;
  const paid = rows.filter((r) => r.paid).length;

  return (
    <section className="problems lc not-prose">
      <div className="problems-head">
        <Flame size={16} />
        <span>{title}</span>
        <span className="lc-total">
          {rows.length} problems
          {LEVELS.map((d) => (
            <span key={d} className={clsx("diff-pill", `diff-${d}`)}>
              {by[d].length} {d}
            </span>
          ))}
        </span>
      </div>
      {LEVELS.filter((d) => by[d].length).map((d) => (
        <details key={d} open className="lc-level">
          <summary>
            <span className={clsx("diff-dot", `diff-${d}`)} />
            <span className="lc-level-name">{d}</span>
            <span className="lc-level-count">{by[d].length}</span>
          </summary>
          <ul>
            {by[d].map((p) => (
              <li key={p.id}>
                <span className="lc-num">{p.id}</span>
                <span className="lc-main">
                  <a href={leetcodeUrl(p.slug)} target="_blank" rel="noreferrer" className="problem-name">
                    {p.title}
                    {p.paid && <Lock size={12} className="lc-lock" aria-label="LeetCode Premium" />}
                    <ExternalLink size={12} className="inline opacity-60" />
                  </a>
                  {(p.group || p.note) && (
                    <span className="lc-meta">
                      {p.group && <span className="lc-group">{p.group}</span>}
                      {p.note && <span className="lc-note">{p.note}</span>}
                    </span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </details>
      ))}
      <p className="lc-foot">
        Grouped by LeetCode difficulty; within each group, problems follow the order of the lesson.
        {paid > 0 && <> <Lock size={11} className="lc-lock" /> marks LeetCode Premium ({paid} here).</>}{" "}
        Every problem in the track: <Link href="/patterns/leetcode-problem-index">LeetCode problem index</Link>.
      </p>
    </section>
  );
}

/** Searchable table of every problem in the track and the lessons that use it. */
export function LeetCodeIndex() {
  const where = new Map<number, { slug: string; title: string }[]>();
  for (const [slug, l] of Object.entries(lessons)) {
    for (const [id] of l.problems) {
      if (!where.has(id)) where.set(id, []);
      where.get(id)!.push({ slug, title: l.title });
    }
  }
  const rows: IndexRow[] = Object.entries(catalog).map(([id, e]) => ({
    id: Number(id),
    title: e.title,
    difficulty: e.difficulty,
    paid: e.paid,
    url: leetcodeUrl(e.slug),
    lessons: where.get(Number(id)) ?? [],
  }));
  const patterns = Object.entries(lessons).map(([slug, l]) => ({ slug, title: l.title, count: l.problems.length }));
  return <ProblemIndexClient rows={rows} patterns={patterns} />;
}

/** Total counts, for prose such as "N problems across M patterns". */
export function LeetCodeStats() {
  const all = Object.values(catalog);
  const n = (d: Difficulty) => all.filter((e) => e.difficulty === d).length;
  return (
    <span>
      {all.length} problems ({n("easy")} easy, {n("medium")} medium, {n("hard")} hard) across {Object.keys(lessons).length} pattern lessons
    </span>
  );
}
