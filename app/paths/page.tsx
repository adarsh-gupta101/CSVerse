import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { getPaths, pathLessons } from "@/lib/content";
import { TrackTile, type HomeTrack } from "@/components/home-grid";

export const metadata: Metadata = pageMeta({
  title: "Learning paths",
  description: "Ordered routes through CSverse for a goal: interview prep, backend, frontend and more.",
  path: "/paths",
});

export default function PathsPage() {
  const tiles: HomeTrack[] = getPaths().map((p) => {
    const lessons = pathLessons(p.steps);
    const minutes = lessons.reduce((n, l) => n + l.readingTime, 0);
    return {
      slug: p.slug,
      href: `/paths/${p.slug}`,
      title: p.title,
      blurb: p.description,
      icon: p.icon,
      color: p.color,
      category: p.level,
      modules: p.steps.length,
      hours: Math.max(1, Math.round(minutes / 60)),
      hrefs: lessons.map((l) => l.href),
    };
  });

  return (
    <main className="home2 paths-index">
      <header className="h2-intro">
        <h1>Learning paths</h1>
        <p>Ordered routes through the tracks, one per goal. Each path picks the lessons you need and puts them in order. Skip anything you already know.</p>
      </header>
      <div className="hg-grid paths-index-grid">
        {tiles.map((t) => <TrackTile key={t.slug} t={t} />)}
      </div>
    </main>
  );
}
