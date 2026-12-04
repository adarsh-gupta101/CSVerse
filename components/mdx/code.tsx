import { isValidElement, Children, type ReactElement, type ReactNode } from "react";
import { highlight, LANG_LABELS, normalizeLang } from "@/lib/highlight";
import { CopyButton } from "./copy-button";
import { TabsClient } from "./tabs-client";

type CodeProps = { className?: string; children?: ReactNode; "data-meta"?: string };

function codeInfo(pre: ReactElement<{ children?: ReactNode }>) {
  const code = pre.props.children as ReactElement<CodeProps> | undefined;
  const props = (code && isValidElement(code) ? code.props : {}) as CodeProps;
  const lang = /language-(\S+)/.exec(props.className ?? "")?.[1] ?? "text";
  const meta = props["data-meta"] ?? "";
  const title = /title="([^"]+)"/.exec(meta)?.[1];
  const raw = String(props.children ?? "").replace(/\n$/, "");
  return { lang, title, raw };
}

export function langLabel(lang: string) {
  const n = normalizeLang(lang);
  return LANG_LABELS[n] ?? lang;
}

/** Replaces MDX's <pre>: highlights at build time with Shiki (zero client JS except the copy button). */
export async function Pre(props: { children?: ReactNode; inTabs?: boolean }) {
  const { lang, title, raw } = codeInfo({ props } as ReactElement<{ children?: ReactNode }>);
  return <CodeFrame lang={lang} title={title} raw={raw} bare={props.inTabs} />;
}

async function CodeFrame({ lang, title, raw, bare }: { lang: string; title?: string; raw: string; bare?: boolean }) {
  const html = await highlight(raw, lang);
  const body = (
    <div className="code-body">
      <CopyButton text={raw} />
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
  if (bare) return body;
  return (
    <figure className="code-frame not-prose">
      {(title || lang !== "text") && (
        <figcaption className="code-header">
          <span className="code-dots" aria-hidden>
            <i /><i /><i />
          </span>
          <span className="code-title">{title ?? ""}</span>
          <span className="code-lang">{langLabel(lang)}</span>
        </figcaption>
      )}
      {body}
    </figure>
  );
}

/**
 * Groups several fenced code blocks into language tabs.
 * The chosen language is remembered site-wide (pick Python once → every tab shows Python).
 */
export async function CodeTabs({ children, title }: { children: ReactNode; title?: string }) {
  const blocks = Children.toArray(children).filter(isValidElement) as ReactElement<{ children?: ReactNode }>[];
  const infos = blocks.map((b) => codeInfo(b));
  const labels = infos.map((i) => i.title ?? langLabel(i.lang));
  const panels = await Promise.all(infos.map((i) => CodeFrame({ ...i, bare: true })));
  return (
    <figure className="code-frame not-prose">
      <TabsClient labels={labels} title={title} group="lang" variant="code">
        {panels}
      </TabsClient>
    </figure>
  );
}

/** Generic content tabs: <Tabs labels={["A","B"]}><div>..</div><div>..</div></Tabs> */
export function Tabs({ labels, children, group }: { labels: string[]; children: ReactNode; group?: string }) {
  const panels = Children.toArray(children).filter(isValidElement);
  return (
    <div className="tabs-box not-prose-margin">
      <TabsClient labels={labels} group={group} variant="content">
        {panels.map((p, i) => (
          <div key={i} className="prose-inner">
            {p}
          </div>
        ))}
      </TabsClient>
    </div>
  );
}
