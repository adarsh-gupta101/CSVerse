import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/site.config";
import { CATEGORY_ORDER, getStats, getTrackLessons, getTracks } from "@/lib/content";
import { SearchButton } from "@/components/search";
import { ContinueLearning } from "@/components/continue";
import { Icon } from "@/components/icons";

export default function Home() {
  const stats = getStats();
  const tracks = getTracks();
  const cats = CATEGORY_ORDER.filter((c) => tracks.some((t) => t.category === c));
  return (
    <main className="home-min">
      <section className="hm-hero">
        <h1>Learn computer science, from scratch.</h1>
        <p>
          {siteConfig.name} is free and has {stats.lessons} visual lessons, from data structures to system design,
          with code in Java, Python and TypeScript.
        </p>
        <div className="hm-search">
          <SearchButton wide />
        </div>
        <div className="hm-links">
          <Link href="/paths">Learning paths <ArrowRight size={14} /></Link>
          <Link href="/interview">Interview prep <ArrowRight size={14} /></Link>
        </div>
        <ContinueLearning />
      </section>

      {cats.map((c) => (
        <section key={c} className="hm-group">
          <h2>{c}</h2>
          <ul>
            {tracks
              .filter((t) => t.category === c)
              .map((t) => (
                <li key={t.slug}>
                  <Link href={`/${t.slug}`} style={{ ["--track" as string]: t.color }}>
                    <span className="hm-icon"><Icon name={t.icon} size={16} /></span>
                    <span className="hm-title">{t.title}</span>
                    <span className="hm-count">{getTrackLessons(t.slug).length}</span>
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
