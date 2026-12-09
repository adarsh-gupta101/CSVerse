import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import GithubSlugger from "github-slugger";

const CONTENT_DIR = path.join(process.cwd(), "content");

export type Difficulty = "beginner" | "intermediate" | "advanced";

export interface TrackModule {
  title: string;
  lessons: string[];
}

export interface TrackMeta {
  slug: string;
  title: string;
  short?: string;
  description: string;
  icon: string;
  color: string;
  category: string;
  order: number;
  modules: TrackModule[];
}

export interface LessonMeta {
  track: string;
  slug: string;
  href: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  tags: string[];
  module: string;
  moduleIndex: number;
  index: number; // global index within the track
  readingTime: number;
  interview: boolean;
}

export interface Lesson extends LessonMeta {
  body: string;
  toc: TocItem[];
}

export interface TocItem {
  depth: 2 | 3;
  text: string;
  id: string;
}

export const CATEGORY_ORDER = [
  "Start Here",
  "Interview Prep",
  "Core CS",
  "Systems",
  "Languages & Runtimes",
  "Web & Cloud",
  "AI & Security",
  "Theory",
  "Engineering Practice",
];

let tracksCache: TrackMeta[] | null = null;
const lessonCache = new Map<string, Lesson>();

export function getTracks(): TrackMeta[] {
  if (tracksCache) return tracksCache;
  const dirs = fs
    .readdirSync(CONTENT_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && fs.existsSync(path.join(CONTENT_DIR, d.name, "_track.json")));
  tracksCache = dirs
    .map((d) => {
      const raw = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, d.name, "_track.json"), "utf8"));
      const modules: TrackModule[] = (raw.modules ?? []).map((m: TrackModule) => ({
        title: m.title,
        // Only keep lessons that actually exist on disk.
        lessons: m.lessons.filter((l) => fs.existsSync(path.join(CONTENT_DIR, d.name, `${l}.mdx`))),
      }));
      return { ...raw, slug: d.name, modules: modules.filter((m) => m.lessons.length) } as TrackMeta;
    })
    .sort((a, b) => a.order - b.order);
  return tracksCache;
}

export function getTrack(slug: string): TrackMeta | undefined {
  return getTracks().find((t) => t.slug === slug);
}

function readingTime(body: string) {
  const words = body.replace(/```[\s\S]*?```/g, (m) => " ".repeat(Math.ceil(m.length / 12))).split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}

export function extractToc(body: string): TocItem[] {
  const slugger = new GithubSlugger();
  const toc: TocItem[] = [];
  let inFence = false;
  for (const line of body.split(/\r?\n/)) {
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
    if (inFence) continue;
    const m = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!m) continue;
    const text = m[2].replace(/`/g, "").replace(/\*\*/g, "").replace(/\[(.+?)\]\(.+?\)/g, "$1");
    toc.push({ depth: m[1].length as 2 | 3, text, id: slugger.slug(text) });
  }
  return toc;
}

export function getLesson(track: string, slug: string): Lesson | undefined {
  const key = `${track}/${slug}`;
  if (lessonCache.has(key)) return lessonCache.get(key);
  const t = getTrack(track);
  if (!t) return undefined;
  const file = path.join(CONTENT_DIR, track, `${slug}.mdx`);
  if (!fs.existsSync(file)) return undefined;
  const { data, content } = matter(fs.readFileSync(file, "utf8"));

  let index = 0;
  let found: { module: string; moduleIndex: number; index: number } | undefined;
  t.modules.forEach((m, mi) =>
    m.lessons.forEach((l) => {
      if (l === slug) found = { module: m.title, moduleIndex: mi, index };
      index++;
    }),
  );

  const lesson: Lesson = {
    track,
    slug,
    href: `/${track}/${slug}`,
    title: data.title ?? slug,
    description: data.description ?? "",
    difficulty: (data.difficulty as Difficulty) ?? "beginner",
    tags: data.tags ?? [],
    interview: Boolean(data.interview) || /<QA[\s>]/.test(content),
    module: found?.module ?? "",
    moduleIndex: found?.moduleIndex ?? 0,
    index: found?.index ?? 0,
    readingTime: readingTime(content),
    body: content,
    toc: extractToc(content),
  };
  lessonCache.set(key, lesson);
  return lesson;
}

export function getTrackLessons(track: string): LessonMeta[] {
  const t = getTrack(track);
  if (!t) return [];
  return t.modules.flatMap((m) => m.lessons.map((l) => strip(getLesson(track, l)!)));
}

export function getAllLessons(): LessonMeta[] {
  return getTracks().flatMap((t) => getTrackLessons(t.slug));
}

function strip(l: Lesson): LessonMeta {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { body, toc, ...meta } = l;
  return meta;
}

export function getNeighbours(track: string, slug: string) {
  const all = getTrackLessons(track);
  const i = all.findIndex((l) => l.slug === slug);
  return { prev: i > 0 ? all[i - 1] : undefined, next: i >= 0 && i < all.length - 1 ? all[i + 1] : undefined };
}

export function getStats() {
  const tracks = getTracks();
  const lessons = getAllLessons();
  return {
    tracks: tracks.length,
    modules: tracks.reduce((n, t) => n + t.modules.length, 0),
    lessons: lessons.length,
    hours: Math.round(lessons.reduce((n, l) => n + l.readingTime, 0) / 60),
  };
}

/** Resolve "track/lesson" references (used by learning paths). */
export function resolveRef(ref: string): LessonMeta | undefined {
  const [track, slug] = ref.split("/");
  const l = getLesson(track, slug);
  return l ? strip(l) : undefined;
}

export interface LearningPath {
  slug: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  level: string;
  steps: { title: string; items: string[] }[];
}

export function getPaths(): LearningPath[] {
  const file = path.join(CONTENT_DIR, "paths.json");
  if (!fs.existsSync(file)) return [];
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

/** Every lesson a path covers, in order. */
export function pathLessons(steps: { items: string[] }[]): LessonMeta[] {
  return steps.flatMap((s) => s.items.map(resolveRef).filter((l): l is LessonMeta => l !== undefined));
}

/** Plain-text body for the search index. */
export function plainText(body: string) {
  return body
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#*_`>|\-[\]()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
