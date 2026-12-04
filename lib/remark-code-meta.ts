import type { Root } from "mdast";
import { visit } from "unist-util-visit";

/** Copies a fenced code block's meta string (```java title="Main.java") onto the <code> element. */
export default function remarkCodeMeta() {
  return (tree: Root) => {
    visit(tree, "code", (node) => {
      if (!node.meta) return;
      node.data = node.data ?? {};
      node.data.hProperties = { ...(node.data.hProperties ?? {}), "data-meta": node.meta };
    });
  };
}
