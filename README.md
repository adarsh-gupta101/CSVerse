# CSverse

A text-first course covering computer science and software engineering: 40 tracks and 800+ lessons, with diagrams, code in Java, Python and JS/TS, and interview Q&A. It is built with Next.js as a static export and served from Cloudflare Workers.

## Commands

```bash
npm install
npm run dev            # local dev server at http://localhost:3000
npm run check-content  # compile every lesson and check links (run before building)
npm run build          # static export into ./out
npm run preview        # build, then serve through wrangler locally
npm run deploy         # build, then deploy to Cloudflare Workers (needs `npx wrangler login` once)
```

## Customising

- **Site name, tagline, links**: edit `site.config.ts`, or set the `NEXT_PUBLIC_SITE_NAME` environment variable at build time.
- **Worker name**: edit `name` in `wrangler.jsonc`.

## Content

- Lessons are MDX files in `content/<track>/<lesson>.mdx`, with frontmatter fields `title`, `description`, `difficulty` and `tags`.
- The structure (tracks, sections and lesson order) is generated from `scripts/curriculum.py`. To add a lesson, add it there, run `python scripts/curriculum.py`, write the `.mdx` file, then run `npm run check-content`.
- Learning paths are in `content/paths.json`. Each item is a `track/lesson` slug.
- Diagram and teaching components are in `components/mdx/`, `components/diagrams/` and `components/viz/`: BoxDiagram, TreeViz, GraphViz, Matrix, Steps, Compare, CodeTabs, Interview, KeyPoints, Callout and others.

### MDX gotchas

- In prose, wrap `<` and `{}` in inline code.
- `$` starts math. Write "dollars" in prose instead.
- Escape `|` inside table cells as `\|`.
- A frontmatter `description` must not contain `": "`. Quote the value or use an em dash.

Search runs fully client-side from `/search-index.json`, which is generated at build time.
