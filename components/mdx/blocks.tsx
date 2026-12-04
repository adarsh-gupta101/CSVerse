import Link from "next/link";
import type { ReactNode } from "react";
import {
  AlertTriangle,
  BadgeCheck,
  Briefcase,
  ChevronRight,
  Flame,
  Info,
  Lightbulb,
  OctagonAlert,
  Sparkles,
  ExternalLink,
  Brain,
} from "lucide-react";
import clsx from "clsx";

const CALLOUTS = {
  note: { icon: Info, label: "Note" },
  info: { icon: Info, label: "Info" },
  tip: { icon: Lightbulb, label: "Tip" },
  warning: { icon: AlertTriangle, label: "Watch out" },
  danger: { icon: OctagonAlert, label: "Danger" },
  interview: { icon: Briefcase, label: "Interview insight" },
  insight: { icon: Sparkles, label: "Key insight" },
  analogy: { icon: Brain, label: "Analogy" },
} as const;

export function Callout({
  type = "note",
  title,
  children,
}: {
  type?: keyof typeof CALLOUTS;
  title?: string;
  children: ReactNode;
}) {
  const c = CALLOUTS[type] ?? CALLOUTS.note;
  const Icon = c.icon;
  return (
    <aside className="callout" data-type={type}>
      <div className="callout-title">
        <Icon size={16} strokeWidth={2.2} />
        <span>{title ?? c.label}</span>
      </div>
      <div className="callout-body">{children}</div>
    </aside>
  );
}

/** Collapsible interview question. */
export function QA({ q, level, children }: { q: string; level?: "easy" | "medium" | "hard"; children: ReactNode }) {
  return (
    <details className="qa">
      <summary>
        <span className="qa-badge">Q</span>
        <span className="qa-q">{q}</span>
        {level && <span className={clsx("diff-pill", `diff-${level}`)}>{level}</span>}
        <ChevronRight className="qa-chevron" size={16} />
      </summary>
      <div className="qa-a">{children}</div>
    </details>
  );
}

export function Interview({ children, title = "Interview questions" }: { children: ReactNode; title?: string }) {
  return (
    <section className="interview-box">
      <div className="interview-head">
        <Briefcase size={16} />
        <span>{title}</span>
      </div>
      {children}
    </section>
  );
}

export function KeyPoints({ children, title = "Key takeaways" }: { children: ReactNode; title?: string }) {
  return (
    <section className="keypoints">
      <div className="keypoints-title">
        <BadgeCheck size={16} />
        {title}
      </div>
      {children}
    </section>
  );
}

/** Inline complexity summary: <BigO time="O(n log n)" space="O(n)" /> */
export function BigO({ time, space, best, worst, note }: { time?: string; space?: string; best?: string; worst?: string; note?: string }) {
  const items = [
    best && ["Best", best],
    time && ["Time", time],
    worst && ["Worst", worst],
    space && ["Space", space],
  ].filter(Boolean) as [string, string][];
  return (
    <div className="bigo not-prose">
      {items.map(([k, v]) => (
        <span key={k} className="bigo-item">
          <span className="bigo-k">{k}</span>
          <span className="bigo-v">{v}</span>
        </span>
      ))}
      {note && <span className="bigo-note">{note}</span>}
    </div>
  );
}

export function Steps({ children }: { children: ReactNode }) {
  return <div className="steps">{children}</div>;
}

export function Cards({ children, cols = 2 }: { children: ReactNode; cols?: 2 | 3 }) {
  return <div className={clsx("cards not-prose", cols === 3 && "cards-3")}>{children}</div>;
}

export function Card({ title, href, children, icon }: { title: string; href?: string; children?: ReactNode; icon?: string }) {
  const inner = (
    <>
      <div className="card-title">
        {icon && <span className="card-icon">{icon}</span>}
        {title}
        {href && <ChevronRight size={14} className="card-arrow" />}
      </div>
      {children && <div className="card-body">{children}</div>}
    </>
  );
  return href ? (
    <Link href={href} className="card card-link">
      {inner}
    </Link>
  ) : (
    <div className="card">{inner}</div>
  );
}

/** Side by side comparison, e.g. <Compare left="Process" right="Thread"> with two child blocks. */
export function Compare({ left, right, children }: { left: string; right: string; children: ReactNode }) {
  const arr = Array.isArray(children) ? children.filter((c) => c && typeof c === "object") : [children];
  return (
    <div className="compare not-prose-margin">
      <div className="compare-col">
        <div className="compare-head">{left}</div>
        <div className="compare-body">{arr[0]}</div>
      </div>
      <div className="compare-col">
        <div className="compare-head">{right}</div>
        <div className="compare-body">{arr[1]}</div>
      </div>
    </div>
  );
}

export function Figure({ caption, children }: { caption?: string; children: ReactNode }) {
  return (
    <figure className="figure not-prose">
      <div className="figure-inner">{children}</div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

type Problem = { name: string; level?: "easy" | "medium" | "hard"; url?: string; hint?: string };

/** Practice problem list. */
export function Problems({ items, title = "Practice problems" }: { items: Problem[]; title?: string }) {
  return (
    <section className="problems not-prose">
      <div className="problems-head">
        <Flame size={16} />
        {title}
      </div>
      <ul>
        {items.map((p) => (
          <li key={p.name}>
            <span className={clsx("diff-dot", p.level && `diff-${p.level}`)} />
            <span className="problem-name">
              {p.url ? (
                <a href={p.url} target="_blank" rel="noreferrer">
                  {p.name} <ExternalLink size={12} className="inline opacity-60" />
                </a>
              ) : (
                p.name
              )}
            </span>
            {p.hint && <span className="problem-hint">{p.hint}</span>}
            {p.level && <span className={clsx("diff-pill", `diff-${p.level}`)}>{p.level}</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Highlighted definition. */
export function Definition({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div className="definition">
      <span className="definition-term">{term}</span>
      <div className="definition-body">{children}</div>
    </div>
  );
}

/** "Recognise this pattern when…" checklist used by the patterns track. */
export function WhenToUse({ children }: { children: ReactNode }) {
  return (
    <div className="when-to-use">
      <div className="when-title">
        <Lightbulb size={16} /> When to use this pattern
      </div>
      {children}
    </div>
  );
}
