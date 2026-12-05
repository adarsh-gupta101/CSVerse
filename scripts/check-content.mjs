// Fast content validation: compiles every MDX file, checks curriculum + learning-path references.
// Usage: node scripts/check-content.mjs [track] [--missing]
import fs from "node:fs";
import path from "node:path";
import { compile } from "@mdx-js/mdx";
import matter from "gray-matter";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";

const root = path.join(process.cwd(), "content");
const args = process.argv.slice(2);
const only = args.find((arg) => !arg.startsWith("--"));
let errors = 0, missing = [], ok = 0, words = 0;
const known = new Set();
for (const t of fs.readdirSync(root)) {
  const tj = path.join(root, t, "_track.json");
  if (!fs.existsSync(tj)) continue;
  const meta = JSON.parse(fs.readFileSync(tj, "utf8"));
  for (const m of meta.modules) for (const l of m.lessons) {
    known.add(`${t}/${l}`);
    const f = path.join(root, t, `${l}.mdx`);
    if (!fs.existsSync(f)) { missing.push(`${t}/${l}`); continue; }
    if (only && only !== t) continue;
    const src = fs.readFileSync(f, "utf8");
    const { data, content } = matter(src);
    if (!data.title || !data.description) { console.log(`✗ ${t}/${l}: missing title/description frontmatter`); errors++; }
    try {
      await compile(content, { remarkPlugins: [remarkGfm, remarkMath] });
      ok++;
      words += content.split(/\s+/).length;
    } catch (e) {
      errors++;
      console.log(`✗ ${t}/${l}.mdx:${e.line ?? "?"}:${e.column ?? "?"} ${e.reason ?? e.message}`);
    }
  }
  for (const f of fs.readdirSync(path.join(root, t))) {
    if (f.endsWith(".mdx") && !known.has(`${t}/${f.slice(0, -4)}`)) console.log(`! orphan file (not in _track.json): ${t}/${f}`);
  }
}
// Internal links: every /track or /track/lesson link must point to something in the curriculum.
const tracks = new Set([...known].map((k) => k.split("/")[0]));
const pages = new Set(["", "tracks", "paths", "interview"]);
for (const t of tracks) {
  if (only && only !== t) continue;
  for (const f of fs.readdirSync(path.join(root, t))) {
    if (!f.endsWith(".mdx")) continue;
    const src = fs.readFileSync(path.join(root, t, f), "utf8");
    for (const m of src.matchAll(/(?:\]\(|href=")\/([a-z0-9-]*)(?:\/([a-z0-9-]+))?\/?(?:#[^)"]*)?[)"]/g)) {
      const [, a, b] = m;
      const okLink = b ? known.has(`${a}/${b}`) : tracks.has(a) || pages.has(a);
      if (!okLink) { console.log(`✗ ${t}/${f}: broken link /${a}${b ? "/" + b : ""}`); errors++; }
    }
  }
}
const pf = path.join(root, "paths.json");
if (fs.existsSync(pf)) for (const p of JSON.parse(fs.readFileSync(pf, "utf8"))) for (const s of p.steps) for (const r of s.items) if (!known.has(r)) { console.log(`✗ paths.json: unknown ref ${r}`); errors++; }
console.log(`\n${ok} compiled, ${errors} errors, ${missing.length} not yet written, ~${Math.round(words / 1000)}k words`);
if (args.includes("--missing") && missing.length) console.log(missing.join("\n"));
process.exit(errors || missing.length ? 1 : 0);
