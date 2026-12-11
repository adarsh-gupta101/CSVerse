import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Briefcase, Clock, Signal } from "lucide-react";
import { getAllLessons, getLesson, getNeighbours, getTrack, getTrackLessons } from "@/lib/content";
import { renderMDX } from "@/lib/mdx";
import { Sidebar } from "@/components/sidebar";
import { sidebarData } from "@/lib/nav";
import { Toc, ReadingProgress } from "@/components/toc";
import { MarkComplete, TrackVisit } from "@/components/progress";
import { Icon } from "@/components/icons";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllLessons().map((l) => ({ track: l.track, lesson: l.slug }));
}

type Props = { params: Promise<{ track: string; lesson: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { track, lesson } = await params;
  const l = getLesson(track, lesson);
  const t = getTrack(track);
  if (!l || !t) return {};
  return pageMeta({ title: `${l.title} — ${t.title}`, description: l.description, path: l.href, type: "article" });
}

const DIFF = { beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced" };

export default async function LessonPage({ params }: Props) {
  const { track, lesson } = await params;
  const l = getLesson(track, lesson);
  const t = getTrack(track);
  if (!l || !t) notFound();
  const content = await renderMDX(l.body, `${track}/${lesson}.mdx`);
  const { prev, next } = getNeighbours(track, lesson);
  const total = getTrackLessons(track).length;

  return (
    <div className="lesson-layout" style={{ ["--track" as string]: t.color }}>
      <ReadingProgress />
      <TrackVisit href={l.href} title={l.title} />
      <Sidebar track={sidebarData(track)} />
      <main className="lesson-main">
        <article className="lesson">
          <nav className="breadcrumb">
            <Link href={`/${t.slug}`} className="breadcrumb-track">
              <Icon name={t.icon} size={14} />
              {t.title}
            </Link>
            <span>/</span>
            <span>{l.module}</span>
          </nav>
          <h1 className="lesson-title">{l.title}</h1>
          {l.description && <p className="lesson-desc">{l.description}</p>}
          <div className="lesson-meta">
            <span className={`diff-pill diff-${l.difficulty}`}>
              <Signal size={12} /> {DIFF[l.difficulty]}
            </span>
            <span>
              <Clock size={13} /> {l.readingTime} min read
            </span>
            <span>
              Lesson {l.index + 1} of {total}
            </span>
            {l.interview && (
              <span className="meta-interview">
                <Briefcase size={13} /> Interview Q&amp;A
              </span>
            )}
          </div>
          <div className="prose">{content}</div>
          <div className="lesson-complete">
            <MarkComplete href={l.href} />
          </div>
          <nav className="pager">
            {prev ? (
              <Link href={prev.href} className="pager-link">
                <span className="pager-dir">
                  <ArrowLeft size={14} /> Previous
                </span>
                <span className="pager-title">{prev.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link href={next.href} className="pager-link pager-next">
                <span className="pager-dir">
                  Next <ArrowRight size={14} />
                </span>
                <span className="pager-title">{next.title}</span>
              </Link>
            ) : (
              <Link href="/tracks" className="pager-link pager-next">
                <span className="pager-dir">
                  Track complete <ArrowRight size={14} />
                </span>
                <span className="pager-title">Explore another track</span>
              </Link>
            )}
          </nav>
        </article>
      </main>
      <aside className="toc-col">
        <Toc items={l.toc} />
      </aside>
    </div>
  );
}
