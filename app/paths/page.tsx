import type { Metadata } from "next";
import Link from "next/link";
import { getPaths, getTrack, resolveRef } from "@/lib/content";
import { Icon } from "@/components/icons";
import { DoneDot, TrackProgress } from "@/components/progress";

export const metadata: Metadata = { title: "Learning paths" };

export default function PathsPage() {
  const paths = getPaths();
  return (
    <main className="container-narrow page">
      <header className="page-head">
        <h1>Learning paths</h1>
        <p>Curated, ordered routes through the tracks. Each path pulls the exact lessons you need for a goal — skip what you know.</p>
        <div className="chips">
          {paths.map((p) => (
            <a key={p.slug} href={`#${p.slug}`} className="chip">{p.title}</a>
          ))}
        </div>
      </header>
      {paths.map((p) => {
        const all = p.steps.flatMap((s) => s.items.map(resolveRef).filter(Boolean)) as NonNullable<ReturnType<typeof resolveRef>>[];
        return (
          <section key={p.slug} id={p.slug} className="path scroll-mt" style={{ ["--track" as string]: p.color }}>
            <div className="path-head">
              <span className="path-card-icon"><Icon name={p.icon} size={22} /></span>
              <div>
                <span className="path-level">{p.level}</span>
                <h2>{p.title}</h2>
                <p>{p.description}</p>
              </div>
            </div>
            <TrackProgress hrefs={all.map((l) => l.href)} color={p.color} />
            <ol className="path-steps">
              {p.steps.map((s, i) => (
                <li key={s.title} className="path-step">
                  <div className="path-step-num">{i + 1}</div>
                  <div className="path-step-body">
                    <h3>{s.title}</h3>
                    <ul>
                      {s.items.map((ref) => {
                        const l = resolveRef(ref);
                        if (!l) return null;
                        const t = getTrack(l.track)!;
                        return (
                          <li key={ref}>
                            <Link href={l.href} className="path-lesson">
                              <DoneDot href={l.href} />
                              <span>{l.title}</span>
                              <span className="path-lesson-track" style={{ color: t.color }}>{t.title}</span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        );
      })}
    </main>
  );
}
