import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getPaths, getTrack, pathLessons, resolveRef } from "@/lib/content";
import { Icon } from "@/components/icons";
import { DoneDot, TrackProgress } from "@/components/progress";

export const dynamicParams = false;
export function generateStaticParams() {
  return getPaths().map((p) => ({ path: p.slug }));
}

type Props = { params: Promise<{ path: string }> };
const find = (slug: string) => getPaths().find((p) => p.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = find((await params).path);
  return p ? pageMeta({ title: p.title, description: p.description, path: `/paths/${p.slug}` }) : {};
}

export default async function PathPage({ params }: Props) {
  const p = find((await params).path);
  if (!p) notFound();
  const lessons = pathLessons(p.steps);
  const minutes = lessons.reduce((n, l) => n + l.readingTime, 0);

  return (
    <main className="container-narrow pd" style={{ ["--track" as string]: p.color }}>
      <Link href="/paths" className="pd-back"><ArrowLeft size={14} /> All learning paths</Link>
      <header className="pd-head">
        <span className="tc-icon pd-icon" aria-hidden><Icon name={p.icon} size={20} /></span>
        <h1>{p.title}</h1>
        <p>{p.description}</p>
        <div className="pd-meta">
          {p.level} · {p.steps.length} steps · {lessons.length} lessons · about {Math.max(1, Math.round(minutes / 60))}h
        </div>
        <TrackProgress hrefs={lessons.map((l) => l.href)} color={p.color} />
      </header>

      <ol className="pd-steps">
        {p.steps.map((s, i) => (
          <li key={s.title} className="pd-step">
            <div className="pd-step-head">
              <span className="pd-num">{i + 1}</span>
              <h2>{s.title}</h2>
            </div>
            <ul>
              {s.items.map((ref) => {
                const l = resolveRef(ref);
                if (!l) return null;
                const t = getTrack(l.track)!;
                return (
                  <li key={ref}>
                    <Link href={l.href} className="pd-lesson">
                      <DoneDot href={l.href} />
                      <span className="pd-lesson-title">{l.title}</span>
                      <span className="pd-lesson-track">{t.title}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ol>
    </main>
  );
}
