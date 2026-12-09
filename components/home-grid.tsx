"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import clsx from "clsx";
import { Icon } from "./icons";
import { useMounted, useProgress } from "./progress";

export interface HomeTrack {
  slug: string;
  title: string;
  blurb: string;
  icon: string;
  color: string;
  category: string;
  modules: number;
  hours: number;
  hrefs: string[];
  /** Defaults to /<slug>. */
  href?: string;
}

export function TrackTile({ t }: { t: HomeTrack }) {
  const { done } = useProgress();
  const mounted = useMounted();
  const n = mounted ? t.hrefs.filter((h) => done.includes(h)).length : 0;
  const total = t.hrefs.length;
  const pct = total ? Math.round((n / total) * 100) : 0;

  return (
    <Link href={t.href ?? `/${t.slug}`} className="tc" style={{ ["--track" as string]: t.color }}>
      <div className="tc-head">
        <span className="tc-icon" aria-hidden>
          <Icon name={t.icon} size={18} />
        </span>
        <ArrowUpRight size={16} className="tc-arrow" aria-hidden />
      </div>
      <h3>{t.title}</h3>
      <p>{t.blurb}</p>
      {n > 0 ? (
        <div className="tc-progress" aria-label={`${pct}% complete`}>
          <div className="tc-bar">
            <span style={{ width: `${pct}%` }} />
          </div>
          <span>
            {n}/{total}
          </span>
        </div>
      ) : (
        <div className="tc-meta">
          {total} lessons · {t.hours}h
        </div>
      )}
    </Link>
  );
}

export function HomeGrid({ tracks, categories }: { tracks: HomeTrack[]; categories: string[] }) {
  const [cat, setCat] = useState<string>("All");
  const shown = useMemo(() => (cat === "All" ? tracks : tracks.filter((t) => t.category === cat)), [cat, tracks]);
  return (
    <section className="hg">
      <div className="hg-bar" role="tablist" aria-label="Filter tracks by category">
        {["All", ...categories].map((c) => (
          <button
            key={c}
            type="button"
            role="tab"
            aria-selected={cat === c}
            className={clsx("hg-chip", cat === c && "is-on")}
            onClick={() => setCat(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="hg-grid">
        {shown.map((t) => (
          <TrackTile key={t.slug} t={t} />
        ))}
      </div>
    </section>
  );
}
