import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { CATEGORY_ORDER, getStats, getTracks } from "@/lib/content";
import { TrackCard } from "@/components/track-card";

export const metadata: Metadata = pageMeta({
  title: "All tracks",
  description: "Every CSverse track in one place: data structures, algorithms, systems, languages, web and cloud, AI, security, robotics and more, each explained from scratch.",
  path: "/tracks",
});

export default function TracksPage() {
  const tracks = getTracks();
  const stats = getStats();
  const cats = CATEGORY_ORDER.filter((c) => tracks.some((t) => t.category === c));
  return (
    <main className="container page">
      <header className="page-head">
        <h1>All tracks</h1>
        <p>
          {stats.tracks} tracks · {stats.modules} modules · {stats.lessons} lessons. Start anywhere — every lesson builds from first principles and links to what it depends on.
        </p>
        <div className="chips">
          {cats.map((c) => (
            <a key={c} href={`#${c.toLowerCase().replace(/[^a-z]+/g, "-")}`} className="chip">
              {c}
            </a>
          ))}
        </div>
      </header>
      {cats.map((c) => (
        <section key={c} id={c.toLowerCase().replace(/[^a-z]+/g, "-")} className="section scroll-mt">
          <div className="section-head">
            <h2>{c}</h2>
          </div>
          <div className="tracks-grid">
            {tracks.filter((t) => t.category === c).map((t) => (
              <TrackCard key={t.slug} t={t} />
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
