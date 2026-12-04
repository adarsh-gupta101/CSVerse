import Link from "next/link";
import { ArrowRight, Code2, Eye, Search, Briefcase, LineChart, Sparkles } from "lucide-react";
import { siteConfig } from "@/site.config";
import { CATEGORY_ORDER, getPaths, getStats, getTracks, resolveRef } from "@/lib/content";
import { SearchButton } from "@/components/search";
import { TrackCard } from "@/components/track-card";
import { ContinueLearning } from "@/components/continue";
import { Icon } from "@/components/icons";

export default function Home() {
  const stats = getStats();
  const tracks = getTracks();
  const paths = getPaths();
  const cats = CATEGORY_ORDER.filter((c) => tracks.some((t) => t.category === c));
  return (
    <main className="home">
      <section className="hero">
        <div className="hero-bg" aria-hidden>
          <div className="hero-grid" />
          <div className="hero-glow g1" />
          <div className="hero-glow g2" />
          <div className="hero-orbits">
            <span className="orbit o1"><i /></span>
            <span className="orbit o2"><i /></span>
            <span className="orbit o3"><i /></span>
          </div>
        </div>
        <div className="hero-inner">
          <div className="hero-pill">
            <Sparkles size={14} /> Free · {stats.lessons} lessons · {stats.tracks} tracks · interactive visualizers
          </div>
          <h1>
            Every concept in software engineering,
            <span className="gradient-text"> explained from scratch.</span>
          </h1>
          <p className="hero-sub">
            {siteConfig.name} is one place for everything a software engineer needs: data structures, algorithms, every
            coding-interview pattern, operating systems, computer architecture, networks, databases, system design,
            language internals, AI and cryptography. Visual, concise, with code in Java, Python &amp; TypeScript.
          </p>
          <div className="hero-search">
            <SearchButton wide />
          </div>
          <div className="hero-ctas">
            <Link href="/paths" className="btn-primary">
              Pick a learning path <ArrowRight size={16} />
            </Link>
            <Link href="/tracks" className="btn-ghost">
              Browse all tracks
            </Link>
          </div>
          <ContinueLearning />
        </div>
      </section>

      <section className="stats-strip">
        {[
          [stats.tracks, "tracks"],
          [stats.modules, "modules"],
          [stats.lessons, "lessons"],
          [`${stats.hours}h`, "of reading"],
          ["3", "languages per example"],
        ].map(([v, k]) => (
          <div key={k as string}>
            <b>{v}</b>
            <span>{k}</span>
          </div>
        ))}
      </section>

      {paths.length > 0 && (
        <section className="container section">
          <div className="section-head">
            <h2>Start with a learning path</h2>
            <Link href="/paths">All paths <ArrowRight size={14} /></Link>
          </div>
          <div className="paths-grid">
            {paths.slice(0, 4).map((p) => {
              const count = p.steps.reduce((n, s) => n + s.items.filter((r) => resolveRef(r)).length, 0);
              return (
                <Link key={p.slug} href={`/paths#${p.slug}`} className="path-card" style={{ ["--track" as string]: p.color }}>
                  <span className="path-card-icon"><Icon name={p.icon} size={20} /></span>
                  <span className="path-level">{p.level}</span>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <span className="path-meta">{p.steps.length} stages · {count} lessons</span>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {cats.map((c) => (
        <section key={c} className="container section">
          <div className="section-head">
            <h2>{c}</h2>
          </div>
          <div className="tracks-grid">
            {tracks
              .filter((t) => t.category === c)
              .map((t) => (
                <TrackCard key={t.slug} t={t} />
              ))}
          </div>
        </section>
      ))}

      <section className="container section">
        <div className="features">
          {[
            { icon: Eye, t: "Visual first", d: "Hand-crafted diagrams and step-through animations for sorting, graphs, pipelines, caches, TCP, the event loop and more." },
            { icon: Code2, t: "Code in your language", d: "Every algorithm in Java, Python and TypeScript. Pick a language once and the whole site remembers it." },
            { icon: Briefcase, t: "Interview ready", d: "Every coding pattern, a practice list for each, and collapsible interview Q&A at the end of lessons." },
            { icon: Search, t: "Search everything", d: "Press / or Ctrl K anywhere to search across every lesson and section heading." },
            { icon: LineChart, t: "Track progress", d: "Mark lessons complete; progress is stored privately in your browser — no account required." },
            { icon: Sparkles, t: "Signal, not noise", d: "Important ideas get depth. Peripheral details get two lines. Clean typography, no clutter." },
          ].map((f) => (
            <div key={f.t} className="feature">
              <f.icon size={20} />
              <h3>{f.t}</h3>
              <p>{f.d}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
