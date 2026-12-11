import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, Clock, Layers } from "lucide-react";
import { getLesson, getTrack, getTracks, getTrackLessons } from "@/lib/content";
import { Icon } from "@/components/icons";
import { DoneDot, TrackProgress } from "@/components/progress";

export const dynamicParams = false;
export function generateStaticParams() {
  return getTracks().map((t) => ({ track: t.slug }));
}

type Props = { params: Promise<{ track: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = getTrack((await params).track);
  return t ? pageMeta({ title: t.title, description: t.description, path: `/${t.slug}` }) : {};
}

export default async function TrackPage({ params }: Props) {
  const t = getTrack((await params).track);
  if (!t) notFound();
  const lessons = getTrackLessons(t.slug);
  const minutes = lessons.reduce((n, l) => n + l.readingTime, 0);
  let n = 0;
  return (
    <main className="track-page" style={{ ["--track" as string]: t.color }}>
      <section className="track-hero">
        <div className="track-hero-glow" />
        <div className="container-narrow">
          <Link href="/tracks" className="eyebrow">
            {t.category}
          </Link>
          <div className="track-hero-title">
            <span className="track-hero-icon">
              <Icon name={t.icon} size={28} />
            </span>
            <h1>{t.title}</h1>
          </div>
          <p className="track-hero-desc">{t.description}</p>
          <div className="track-stats">
            <span><Layers size={15} /> {t.modules.length} modules</span>
            <span><BookOpen size={15} /> {lessons.length} lessons</span>
            <span><Clock size={15} /> ~{Math.max(1, Math.round(minutes / 60))} h of reading</span>
          </div>
          <div className="track-cta">
            {lessons[0] && (
              <Link href={lessons[0].href} className="btn-primary">
                Start learning <ArrowRight size={16} />
              </Link>
            )}
            <div className="track-cta-progress">
              <TrackProgress hrefs={lessons.map((l) => l.href)} color={t.color} />
            </div>
          </div>
        </div>
      </section>
      <section className="container-narrow modules">
        {t.modules.map((m, mi) => (
          <div key={m.title} className="module">
            <div className="module-head">
              <span className="module-num">{String(mi + 1).padStart(2, "0")}</span>
              <h2>{m.title}</h2>
              <span className="module-count">{m.lessons.length} lessons</span>
            </div>
            <ol className="module-lessons">
              {m.lessons.map((s) => {
                const l = getLesson(t.slug, s)!;
                n++;
                return (
                  <li key={s}>
                    <Link href={l.href} className="lesson-row">
                      <DoneDot href={l.href} />
                      <span className="lesson-row-num">{n}</span>
                      <span className="lesson-row-main">
                        <span className="lesson-row-title">{l.title}</span>
                        {l.description && <span className="lesson-row-desc">{l.description}</span>}
                      </span>
                      <span className={`diff-pill diff-${l.difficulty}`}>{l.difficulty}</span>
                      <span className="lesson-row-time">{l.readingTime} min</span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </div>
        ))}
      </section>
    </main>
  );
}
