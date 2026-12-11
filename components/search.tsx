"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CornerDownLeft, FileText, Hash, Search as SearchIcon } from "lucide-react";

type Hit = { id: string; t: string; p?: string; k: string; c: string; d: string };
type WorkerMsg = { type: "ready" } | { type: "results"; id: number; hits: Hit[] } | { type: "error"; message: string };

/**
 * One shared search worker for the whole session (client-side navigations keep it alive).
 * The index is built inside the worker, so the page never freezes while it loads.
 */
let worker: Worker | null = null;
let workerReady = false;
const listeners = new Set<(m: WorkerMsg) => void>();

function getWorker() {
  if (!worker && typeof window !== "undefined") {
    worker = new Worker(new URL("./search.worker.ts", import.meta.url), { type: "module" });
    worker.onmessage = (e: MessageEvent<WorkerMsg>) => {
      if (e.data.type === "ready") workerReady = true;
      listeners.forEach((l) => l(e.data));
    };
    worker.postMessage({ type: "load" });
  }
  return worker;
}

/** Start loading the index in the background so it is usually ready before search is opened. */
export function preloadSearch() {
  getWorker();
}

export function openSearch() {
  window.dispatchEvent(new Event("open-search"));
}

export function SearchButton({ wide }: { wide?: boolean }) {
  const [mac, setMac] = useState(true);
  useEffect(() => setMac(/Mac|iPhone|iPad/.test(navigator.platform)), []);
  return (
    <button type="button" onClick={openSearch} onPointerEnter={preloadSearch} onFocus={preloadSearch} className={wide ? "search-btn search-btn-wide" : "search-btn"} aria-label="Search">
      <SearchIcon size={16} />
      <span className="search-btn-text">{wide ? "Search any concept — “TCP handshake”, “sliding window”, “JVM GC”…" : "Search…"}</span>
      <kbd>{mac ? "⌘" : "Ctrl"} K</kbd>
    </button>
  );
}

export function SearchDialog() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [hits, setHits] = useState<Hit[]>([]);
  const [sel, setSel] = useState(0);
  const [ready, setReady] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test((e.target as HTMLElement).tagName)) {
        e.preventDefault();
        setOpen(true);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-search", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-search", onOpen);
    };
  }, []);

  // Warm the index in the background once the page is idle (skipped when the user asked to save data).
  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (h: number) => void };
    if (w.requestIdleCallback) {
      const h = w.requestIdleCallback(preloadSearch, { timeout: 4000 });
      return () => w.cancelIdleCallback?.(h);
    }
    const t = setTimeout(preloadSearch, 2000);
    return () => clearTimeout(t);
  }, []);

  // Receive results from the worker; ignore answers to queries the user has already typed past.
  const latest = useRef(0);
  useEffect(() => {
    const onMsg = (m: WorkerMsg) => {
      if (m.type === "ready") setReady(true);
      else if (m.type === "error") setLoadError(true);
      else if (m.type === "results" && m.id === latest.current) {
        setHits(m.hits);
        setSel(0);
      }
    };
    listeners.add(onMsg);
    if (workerReady) setReady(true);
    return () => {
      listeners.delete(onMsg);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    setTimeout(() => input.current?.focus(), 10);
    setLoadError(false);
    getWorker()?.postMessage({ type: "load" });
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const id = ++latest.current;
    if (!q.trim()) {
      setHits([]);
      return;
    }
    // A short debounce: fast typists don't queue a search per keystroke.
    const t = setTimeout(() => getWorker()?.postMessage({ type: "search", id, q }), 60);
    return () => clearTimeout(t);
  }, [q]);

  const go = useCallback(
    (h: Hit) => {
      setOpen(false);
      setQ("");
      router.push(h.id);
    },
    [router],
  );

  useEffect(() => {
    list.current?.querySelector(`[data-i="${sel}"]`)?.scrollIntoView({ block: "nearest" });
  }, [sel]);

  const grouped = useMemo(() => hits, [hits]);
  if (!open) return null;
  return (
    <div className="search-overlay" onMouseDown={() => setOpen(false)}>
      <div className="search-dialog" onMouseDown={(e) => e.stopPropagation()} role="dialog" aria-label="Search">
        <div className="search-input-row">
          <SearchIcon size={18} className="opacity-60" />
          <input
            ref={input}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search lessons, concepts, algorithms…"
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(s + 1, grouped.length - 1)); }
              else if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
              else if (e.key === "Enter" && grouped[sel]) go(grouped[sel]);
              else if (e.key === "Escape") setOpen(false);
            }}
          />
          <kbd onClick={() => setOpen(false)}>esc</kbd>
        </div>
        <div className="search-results" ref={list}>
          {!q && (
            <div className="search-empty">
              <p>Try: <button onClick={() => setQ("binary search")}>binary search</button> <button onClick={() => setQ("deadlock")}>deadlock</button> <button onClick={() => setQ("garbage collection")}>garbage collection</button> <button onClick={() => setQ("consistent hashing")}>consistent hashing</button> <button onClick={() => setQ("event loop")}>event loop</button></p>
            </div>
          )}
          {q && !grouped.length && <div className="search-empty">{loadError ? "Search index failed to load. Check your connection and try again." : ready ? `No results for “${q}”.` : "Loading search index…"}</div>}
          {grouped.map((h, i) => (
            <button key={h.id} data-i={i} className="search-hit" data-active={i === sel} onMouseEnter={() => setSel(i)} onClick={() => go(h)}>
              <span className="search-hit-icon" style={{ color: h.c }}>
                {h.p ? <Hash size={15} /> : <FileText size={15} />}
              </span>
              <span className="search-hit-main">
                <span className="search-hit-title">
                  {h.t}
                  {h.p && <span className="search-hit-parent"> · {h.p}</span>}
                </span>
                <span className="search-hit-desc">{h.d}</span>
              </span>
              <span className="search-hit-track" style={{ color: h.c }}>{h.k}</span>
              {i === sel && <CornerDownLeft size={14} className="opacity-50" />}
            </button>
          ))}
        </div>
        <div className="search-foot">
          <span><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
          <span><kbd>↵</kbd> open</span>
          <span><kbd>/</kbd> or <kbd>Ctrl K</kbd> anywhere</span>
        </div>
      </div>
    </div>
  );
}
