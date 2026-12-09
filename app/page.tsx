import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/site.config";
import { CATEGORY_ORDER, getStats, getTrackLessons, getTracks } from "@/lib/content";
import { SearchButton } from "@/components/search";
import { ContinueLearning } from "@/components/continue";
import { HomeGrid, type HomeTrack } from "@/components/home-grid";

export default function Home() {
  const stats = getStats();
  const tracks = getTracks();
  const cats = CATEGORY_ORDER.filter((c) => tracks.some((t) => t.category === c));
  const ordered = cats.flatMap((c) => tracks.filter((t) => t.category === c));
  const data: HomeTrack[] = ordered.map((t) => {
    const lessons = getTrackLessons(t.slug);
    return {
      slug: t.slug,
      title: t.title,
      blurb: t.short ?? t.description,
      icon: t.icon,
      color: t.color,
      category: t.category,
      modules: t.modules.length,
      hours: Math.max(1, Math.round(lessons.reduce((n, l) => n + l.readingTime, 0) / 60)),
      hrefs: lessons.map((l) => l.href),
    };
  });

  return (
    <main className="home2">
      <section className="h2-hero">
        <div className="h2-intro">
          <h1>Learn computer science, from scratch.</h1>
          <p>
            {siteConfig.name} is free and has {stats.lessons} visual lessons, from data structures to system design,
            with code in Java, Python and TypeScript.
          </p>
          <div className="h2-search">
            <SearchButton wide />
          </div>
          <div className="h2-links">
            <Link href="/paths">Learning paths <ArrowRight size={14} /></Link>
            <Link href="/interview">Interview prep <ArrowRight size={14} /></Link>
            <ContinueLearning />
          </div>
        </div>
        <dl className="h2-stats">
          <div><dt>Lessons</dt><dd>{stats.lessons.toLocaleString()}</dd></div>
          <div><dt>Tracks</dt><dd>{stats.tracks}</dd></div>
          <div><dt>Modules</dt><dd>{stats.modules}</dd></div>
          <div><dt>Hours</dt><dd>{stats.hours}</dd></div>
        </dl>
      </section>

      <HomeGrid tracks={data} categories={cats} />
    </main>
  );
}
