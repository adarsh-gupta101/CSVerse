import Link from "next/link";
import type { TrackMeta } from "@/lib/content";
import { getTrackLessons } from "@/lib/content";
import { Icon } from "./icons";
import { TrackProgress } from "./progress";

export function TrackCard({ t }: { t: TrackMeta }) {
  const lessons = getTrackLessons(t.slug);
  return (
    <Link href={`/${t.slug}`} className="track-card" style={{ ["--track" as string]: t.color }}>
      <div className="track-card-top">
        <span className="track-card-icon">
          <Icon name={t.icon} size={20} />
        </span>
        <span className="track-card-count">{lessons.length} lessons</span>
      </div>
      <h3>{t.title}</h3>
      <p>{t.short ?? t.description}</p>
      <div className="track-card-modules">
        {t.modules.slice(0, 4).map((m) => (
          <span key={m.title}>{m.title}</span>
        ))}
        {t.modules.length > 4 && <span>+{t.modules.length - 4}</span>}
      </div>
      <TrackProgress hrefs={lessons.map((l) => l.href)} color={t.color} compact />
    </Link>
  );
}
