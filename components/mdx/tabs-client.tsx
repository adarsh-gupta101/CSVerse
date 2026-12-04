"use client";
import { useEffect, useState, type ReactNode } from "react";
import { siteConfig } from "@/site.config";

const EVT = "tabs-group-change";

export function TabsClient({
  labels,
  children,
  group,
  title,
  variant,
}: {
  labels: string[];
  children: ReactNode[];
  group?: string;
  title?: string;
  variant: "code" | "content";
}) {
  const [active, setActive] = useState(0);
  const key = group ? `${siteConfig.storageKey}:tab:${group}` : null;

  useEffect(() => {
    if (!key) return;
    const sync = () => {
      const saved = localStorage.getItem(key);
      const i = saved ? labels.indexOf(saved) : -1;
      if (i >= 0) setActive(i);
    };
    sync();
    window.addEventListener(EVT, sync);
    return () => window.removeEventListener(EVT, sync);
  }, [key, labels]);

  const choose = (i: number) => {
    setActive(i);
    if (key) {
      localStorage.setItem(key, labels[i]);
      window.dispatchEvent(new Event(EVT));
    }
  };

  return (
    <div className={variant === "code" ? "code-tabs" : "content-tabs"}>
      <div className="tab-list" role="tablist">
        {variant === "code" && (
          <span className="code-dots" aria-hidden>
            <i /><i /><i />
          </span>
        )}
        {labels.map((l, i) => (
          <button
            key={l + i}
            role="tab"
            type="button"
            aria-selected={i === active}
            className="tab"
            data-active={i === active}
            onClick={() => choose(i)}
          >
            {l}
          </button>
        ))}
        {title && <span className="code-title ml-auto">{title}</span>}
      </div>
      {children.map((c, i) => (
        <div key={i} role="tabpanel" hidden={i !== active}>
          {c}
        </div>
      ))}
    </div>
  );
}
