import type { MetadataRoute } from "next";
import { siteConfig } from "@/site.config";
import { getAllLessons, getTracks } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => `${siteConfig.url}${p}`;
  return [
    { url: u("/") },
    { url: u("/tracks") },
    { url: u("/paths") },
    { url: u("/interview") },
    ...getTracks().map((t) => ({ url: u(`/${t.slug}`) })),
    ...getAllLessons().map((l) => ({ url: u(l.href) })),
  ];
}
