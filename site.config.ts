/**
 * ─────────────────────────────────────────────────────────────
 *  Site identity — change the name here (or via env vars) and it
 *  updates everywhere: header, footer, metadata, OG tags, search.
 *
 *    NEXT_PUBLIC_SITE_NAME="DevAtlas" npm run build
 * ─────────────────────────────────────────────────────────────
 */
export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME ?? "CSverse",
  tagline:
    process.env.NEXT_PUBLIC_SITE_TAGLINE ?? "The universe of computer science, explained from scratch.",
  description:
    "A free, complete, visual handbook for software engineers — data structures, algorithms, coding patterns, operating systems, computer architecture, networks, databases, system design, languages, AI, cryptography and more.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://csverse.dev",
  /** Letter(s) shown inside the logo mark. */
  logoMark: process.env.NEXT_PUBLIC_SITE_LOGO ?? "Cs",
  github: process.env.NEXT_PUBLIC_GITHUB_URL ?? "",
  /** Buy Me a Coffee (or any donation) page. Leave empty to hide the Support buttons. */
  donate: process.env.NEXT_PUBLIC_DONATE_URL ?? "https://buymeacoffee.com/adarshgupta",
  /** Key used for localStorage progress — change if you fork & rename and want fresh progress. */
  storageKey: "csverse",
} as const;

export type SiteConfig = typeof siteConfig;
