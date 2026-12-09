"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { BookOpen, Clock, Layers } from "lucide-react";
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
}

function TrackTile({ t }: { t: HomeTrack }) {
  const { done } = useProgress();
  const mounted = useMounted();
  const n = mounted ? t.hrefs.filter((h) => done.includes(h)).length : 0;
  const total = t.hrefs.length;
  const pct = total ? Math.round((n / total) * 100) : 0;
  const status = pct === 100 ? "Completed" : n > 0 ? "In progress" : t.category;
  const cta = pct === 100 ? "Review" : n > 0 ? "Continue" : "Start";

  return (
    <Link href={`/${t.slug}`} className="tc" style={{ ["--track" as string]: t.color }}>
      <div className="tc-top">
        <div className="tc-head">
          <span className={clsx("tc-tag", n > 0 && "is-active")}>{status}</span>
          <span className="tc-icon" aria-hidden>
            <Icon name={t.icon} size={22} />
          </span>
        </div>
        <h3>{t.title}</h3>
        <p>{t.blurb}</p>
        <div className="tc-meta">
          <span><BookOpen size={13} /> {total} lessons</span>
          <i />
          <span><Layers size={13} /> {t.modules} modules</span>
          <i />
          <span><Clock size={13} /> {t.hours}h</span>
        </div>
        <div className="tc-progress" aria-label={`Progress ${pct}%`}>
          <div className="tc-bar">
            <span style={{ width: `${pct}%` }} />
          </div>
          <b>{pct}%</b>
        </div>
      </div>
      <div className="tc-foot">
        <span>
          Lessons: <b>{n}/{total}</b>
        </span>
        <span className="tc-btn">{cta}</span>
      </div>
    </Link>
  );
}

export function HomeGrid({ tracks, categories }: { tracks: HomeTrack[]; categories: string[] }) {
  const [cat, setCat] = useState<string>("All");
  const shown = useMemo(() => (cat === "All" ? tracks : tracks.filter((t) => t.category === cat)), [cat, tracks]);
  return (
    <section className="hg">
      <div className="hg-bar" role="tablist" aria-label="Filter tracks by category">
        {["All", ...categories].map((c) => {
          const count = c === "All" ? tracks.length : tracks.filter((t) => t.category === c).length;
          return (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={cat === c}
              className={clsx("hg-chip", cat === c && "is-on")}
              onClick={() => setCat(c)}
            >
              {c}
              <span>{count}</span>
            </button>
          );
        })}
      </div>
      <div className="hg-grid">
        {shown.map((t) => (
          <TrackTile key={t.slug} t={t} />
        ))}
      </div>
    </section>
  );
}
