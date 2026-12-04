"use client";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { Check, CheckCircle2, Circle } from "lucide-react";
import clsx from "clsx";
import { siteConfig } from "@/site.config";

const KEY = `${siteConfig.storageKey}:done`;
const EVT = "progress-change";

function read(): string[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]");
  } catch {
    return [];
  }
}
let cache: string[] | null = null;
let cacheRaw: string | null = null;
function snapshot(): string[] {
  const raw = typeof window === "undefined" ? null : localStorage.getItem(KEY);
  if (raw !== cacheRaw || cache === null) {
    cacheRaw = raw;
    cache = read();
  }
  return cache;
}
const EMPTY: string[] = [];
function subscribe(cb: () => void) {
  window.addEventListener(EVT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVT, cb);
    window.removeEventListener("storage", cb);
  };
}

export function useProgress() {
  const done = useSyncExternalStore(subscribe, snapshot, () => EMPTY);
  const toggle = useCallback((href: string) => {
    const cur = new Set(read());
    if (cur.has(href)) cur.delete(href);
    else cur.add(href);
    localStorage.setItem(KEY, JSON.stringify([...cur]));
    window.dispatchEvent(new Event(EVT));
  }, []);
  return { done, isDone: (h: string) => done.includes(h), toggle };
}

export function useMounted() {
  const [m, setM] = useState(false);
  useEffect(() => setM(true), []);
  return m;
}

export function MarkComplete({ href }: { href: string }) {
  const { isDone, toggle } = useProgress();
  const done = isDone(href);
  return (
    <button type="button" onClick={() => toggle(href)} className={clsx("mark-btn", done && "is-done")}>
      {done ? <CheckCircle2 size={18} /> : <Circle size={18} />}
      {done ? "Completed" : "Mark as complete"}
    </button>
  );
}

export function DoneDot({ href }: { href: string }) {
  const { isDone } = useProgress();
  return isDone(href) ? (
    <span className="done-dot" aria-label="completed">
      <Check size={10} strokeWidth={3.5} />
    </span>
  ) : (
    <span className="todo-dot" />
  );
}

export function TrackProgress({ hrefs, color, compact }: { hrefs: string[]; color?: string; compact?: boolean }) {
  const { done } = useProgress();
  const n = hrefs.filter((h) => done.includes(h)).length;
  const pct = hrefs.length ? Math.round((n / hrefs.length) * 100) : 0;
  return (
    <div className={clsx("track-progress", compact && "is-compact")}>
      <div className="track-progress-bar">
        <span style={{ width: `${pct}%`, background: color }} />
      </div>
      <span className="track-progress-label">
        {n}/{hrefs.length}
        {!compact && " completed"}
      </span>
    </div>
  );
}

/** Remembers last visited lesson for "Continue learning". */
export function TrackVisit({ href, title }: { href: string; title: string }) {
  useEffect(() => {
    localStorage.setItem(`${siteConfig.storageKey}:last`, JSON.stringify({ href, title, at: Date.now() }));
  }, [href, title]);
  return null;
}
