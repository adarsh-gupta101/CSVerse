import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { Briefcase } from "lucide-react";
import { getAllLessons, getTracks } from "@/lib/content";
import { Icon } from "@/components/icons";
import { DoneDot } from "@/components/progress";

export const metadata: Metadata = pageMeta({
  title: "Interview prep",
  description: "Interview questions with model answers from every CSverse track: algorithms, system design, operating systems, networks, databases, languages and more.",
  path: "/interview",
});

export default function InterviewPage() {
  const lessons = getAllLessons().filter((l) => l.interview);
  const tracks = getTracks().filter((t) => lessons.some((l) => l.track === t.slug));
  return (
    <main className="container page">
      <header className="page-head">
        <h1>
          <Briefcase className="inline -mt-1 mr-2" size={28} />
          Interview prep
        </h1>
        <p>
          Every lesson with interview questions and answers, grouped by subject. For coding rounds, master the{" "}
          <Link href="/patterns">coding patterns track</Link> first — nearly every DSA question is a variation of one of them. For senior roles,
          add <Link href="/system-design">system design</Link>.
        </p>
      </header>
      <div className="interview-grid">
        {tracks.map((t) => (
          <section key={t.slug} className="interview-track" style={{ ["--track" as string]: t.color }}>
            <h2>
              <span className="track-card-icon"><Icon name={t.icon} size={16} /></span>
              <Link href={`/${t.slug}`}>{t.title}</Link>
            </h2>
            <ul>
              {lessons.filter((l) => l.track === t.slug).map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="path-lesson">
                    <DoneDot href={l.href} />
                    <span>{l.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
