import type { Metadata } from "next";
import { siteConfig } from "@/site.config";

/**
 * Social preview image. Bump the version whenever public/og.png changes: link previews (WhatsApp,
 * LinkedIn, X, Slack...) cache images by URL, so a new query string makes them fetch it again.
 */
export const OG_IMAGE = {
  url: "/og.png?v=2",
  width: 1200,
  height: 630,
  alt: `${siteConfig.name}: learn computer science, from scratch`,
};

/**
 * Full metadata for one page. Next.js merges metadata shallowly, so a page that sets `openGraph`
 * replaces the layout's whole `openGraph` object: every page must therefore send the complete set
 * (title, description, url, image), which is what this helper does.
 */
export function pageMeta({
  title,
  description,
  path,
  type = "website",
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  /** Use the title as-is instead of the layout's "%s · CSverse" template (the home page). */
  absoluteTitle?: boolean;
}): Metadata {
  const socialTitle = absoluteTitle ? title : `${title} · ${siteConfig.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      siteName: siteConfig.name,
      title: socialTitle,
      description,
      url: path,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
