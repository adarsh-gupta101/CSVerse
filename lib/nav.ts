import { getLesson, getTrack } from "./content";
import type { SidebarData } from "@/components/sidebar";

export function sidebarData(trackSlug: string): SidebarData {
  const t = getTrack(trackSlug)!;
  return {
    slug: t.slug,
    title: t.title,
    icon: t.icon,
    color: t.color,
    modules: t.modules.map((m) => ({
      title: m.title,
      lessons: m.lessons.map((s) => {
        const l = getLesson(t.slug, s)!;
        return { href: l.href, title: l.title };
      }),
    })),
  };
}
