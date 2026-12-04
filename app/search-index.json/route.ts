import GithubSlugger from "github-slugger";
import { getAllLessons, getLesson, getTrack, plainText } from "@/lib/content";

export const dynamic = "force-static";

export type SearchDoc = {
  id: string;
  t: string; // title
  p?: string; // parent lesson title (for sections)
  k: string; // track title
  c: string; // track color
  d: string; // description / snippet
  h: string; // headings or text
};

export async function GET() {
  const docs: SearchDoc[] = [];
  for (const meta of getAllLessons()) {
    const lesson = getLesson(meta.track, meta.slug)!;
    const track = getTrack(meta.track)!;
    docs.push({
      id: lesson.href,
      t: lesson.title,
      k: track.title,
      c: track.color,
      d: lesson.description,
      h: [lesson.tags.join(" "), lesson.toc.map((x) => x.text).join(" · ")].join(" "),
    });
    // section-level documents → deep links
    const slugger = new GithubSlugger();
    const parts = lesson.body.split(/^##\s+/m).slice(1);
    for (const part of parts) {
      const nl = part.indexOf("\n");
      const heading = part.slice(0, nl).trim().replace(/`/g, "");
      const id = slugger.slug(heading.replace(/\*\*/g, ""));
      // account for ### headings consumed by slugger in TOC order
      for (const m of part.matchAll(/^###\s+(.+)$/gm)) slugger.slug(m[1].replace(/`/g, "").replace(/\*\*/g, ""));
      const text = plainText(part.slice(nl));
      docs.push({ id: `${lesson.href}#${id}`, t: heading, p: lesson.title, k: track.title, c: track.color, d: text.slice(0, 220), h: text.slice(220, 600) });
    }
  }
  return Response.json(docs);
}
