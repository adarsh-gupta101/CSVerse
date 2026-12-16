import Link from "next/link";
import { ExternalLink, Flame, Lock } from "lucide-react";
import clsx from "clsx";
import data from "@/lib/leetcode-data.json";
import { ProblemIndexClient, type IndexRow } from "./leetcode-index-client";

type Difficulty = "easy" | "medium" | "hard";
type Entry = { title: string; difficulty: Difficulty; paid: boolean; slug: string };
type LessonList = { title: string; track: string; problems: [number, string, string][] };

/** Per-track wording and the slug of the track's index lesson. */
const TRACKS: Record<string, { noun: string; index: string }> = {
  patterns: { noun: "pattern", index: "leetcode-problem-index" },
  dsa: { noun: "data structure", index: "data-structures-leetcode-problem-index" },
  algorithms: { noun: "topic", index: "algorithms-leetcode-problem-index" },
};
const trackOf = (t: string) => TRACKS[t] ?? TRACKS.patterns;
/** Lesson keys are "slug" in the patterns track and "track/slug" elsewhere. */
const lessonHref = (key: string, track: string) => `/${track}/${key.includes("/") ? key.split("/")[1] : key}`;

const catalog = data.catalog as unknown as Record<string, Entry>;
const lessons = data.lessons as unknown as Record<string, LessonList>;
const LEVELS: Difficulty[] = ["easy", "medium", "hard"];

export const leetcodeUrl = (slug: string) => `https://leetcode.com/problems/${slug}/`;

/** Every LeetCode problem for one lesson, grouped Easy → Medium → Hard. */
export function LeetCodeProblems({ lesson, title }: { lesson: string; title?: string }) {
  const list = lessons[lesson];
  if (!list) return null;
  const t = trackOf(list.track);
  const rows = list.problems.map(([id, group, note]) => ({ id, group, note, ...catalog[String(id)] }));
  const by = Object.fromEntries(LEVELS.map((d) => [d, rows.filter((r) => r.difficulty === d)])) as Record<Difficulty, typeof rows>;
  const paid = rows.filter((r) => r.paid).length;

  return (
    <section className="problems lc not-prose">
      <div className="problems-head">
        <Flame size={16} />
        <span>{title ?? `LeetCode problems for this ${t.noun}`}</span>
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
        Every problem in the track: <Link href={`/${list.track}/${t.index}`}>LeetCode problem index</Link>.
      </p>
    </section>
  );
}

const inTrack = (track: string) => Object.entries(lessons).filter(([, l]) => l.track === track);

/** Searchable table of every problem in one track and the lessons that use it. */
export function LeetCodeIndex({ track = "patterns" }: { track?: string }) {
  const where = new Map<number, { slug: string; title: string; href: string }[]>();
  for (const [slug, l] of inTrack(track)) {
    for (const [id] of l.problems) {
      if (!where.has(id)) where.set(id, []);
      where.get(id)!.push({ slug, title: l.title, href: lessonHref(slug, track) });
    }
  }
  const rows: IndexRow[] = Object.entries(catalog).filter(([id]) => where.has(Number(id))).map(([id, e]) => ({
    id: Number(id),
    title: e.title,
    difficulty: e.difficulty,
    paid: e.paid,
    url: leetcodeUrl(e.slug),
    lessons: where.get(Number(id)) ?? [],
  }));
  const patterns = inTrack(track).map(([slug, l]) => ({ slug, title: l.title, count: l.problems.length }));
  return <ProblemIndexClient rows={rows} patterns={patterns} noun={trackOf(track).noun} />;
}

/** Total counts for one track, for prose such as "N problems across M lessons". */
export function LeetCodeStats({ track = "patterns" }: { track?: string }) {
  const list = inTrack(track);
  const ids = new Set(list.flatMap(([, l]) => l.problems.map(([id]) => id)));
  const all = [...ids].map((id) => catalog[String(id)]);
  const n = (d: Difficulty) => all.filter((e) => e.difficulty === d).length;
  return (
    <span>
      {all.length} problems ({n("easy")} easy, {n("medium")} medium, {n("hard")} hard) across {list.length} {trackOf(track).noun} lessons
    </span>
  );
}
