import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import rehypeSlug from "rehype-slug";
import remarkCodeMeta from "./remark-code-meta";
import { mdxComponents } from "@/components/mdx/registry";

export async function renderMDX(source: string, file = "") {
  try {
    const { default: Content } = await evaluate(source, {
      ...runtime,
      remarkPlugins: [remarkGfm, remarkMath, remarkCodeMeta],
      rehypePlugins: [rehypeSlug, [rehypeKatex, { strict: false }]],
      development: false,
    });
    return <Content components={mdxComponents} />;
  } catch (e) {
    throw new Error(`MDX compile failed for ${file}: ${(e as Error).message}`);
  }
}
