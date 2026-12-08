import { createHighlighter, type Highlighter } from "shiki";

const LANGS = [
  "java", "python", "typescript", "javascript", "tsx", "jsx", "c", "cpp", "rust", "go", "kotlin",
  "csharp", "sql", "bash", "shellscript", "powershell", "json", "jsonc", "yaml", "toml", "ini", "html", "css",
  "dockerfile", "asm", "diff", "http", "graphql", "proto", "makefile", "markdown", "xml", "nginx", "regex", "lua", "hcl", "scala", "glsl", "wgsl", "hlsl",
  "vue", "svelte", "astro", "swift", "bicep", "kusto", "cypher",
] as const;

const ALIASES: Record<string, string> = {
  js: "javascript", ts: "typescript", py: "python", sh: "bash", shell: "bash", zsh: "bash",
  "c++": "cpp", rs: "rust", yml: "yaml", md: "markdown", nasm: "asm", x86asm: "asm", console: "bash",
  kt: "kotlin", cs: "csharp", ps: "powershell", ps1: "powershell", dockerfile: "dockerfile", proto3: "proto", cuda: "cpp", cu: "cpp",
};

let hl: Promise<Highlighter> | null = null;
function getHighlighter() {
  if (!hl) hl = createHighlighter({ themes: ["github-light", "github-dark-dimmed"], langs: [...LANGS] });
  return hl;
}

export function normalizeLang(lang: string) {
  const l = lang.toLowerCase();
  return ALIASES[l] ?? l;
}

export async function highlight(code: string, lang: string) {
  const h = await getHighlighter();
  let l = normalizeLang(lang);
  if (!h.getLoadedLanguages().includes(l)) l = "text";
  return h.codeToHtml(code, {
    lang: l,
    themes: { light: "github-light", dark: "github-dark-dimmed" },
    defaultColor: false,
  });
}

export const LANG_LABELS: Record<string, string> = {
  java: "Java", python: "Python", typescript: "TypeScript", javascript: "JavaScript", tsx: "TSX", jsx: "JSX",
  c: "C", cpp: "C++", rust: "Rust", go: "Go", kotlin: "Kotlin", csharp: "C#", sql: "SQL", bash: "Shell",
  powershell: "PowerShell", json: "JSON", yaml: "YAML", html: "HTML", css: "CSS", dockerfile: "Dockerfile",
  asm: "Assembly", text: "Text", http: "HTTP", graphql: "GraphQL", proto: "Protobuf", toml: "TOML", glsl: "GLSL", wgsl: "WGSL", hlsl: "HLSL",
  vue: "Vue", svelte: "Svelte", astro: "Astro", swift: "Swift", bicep: "Bicep", kusto: "KQL",
};
