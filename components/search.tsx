"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import MiniSearch from "minisearch";
import { CornerDownLeft, FileText, Hash, Search as SearchIcon } from "lucide-react";
import type { SearchDoc } from "@/app/search-index.json/route";

let indexPromise: Promise<MiniSearch<SearchDoc>> | null = null;
function loadIndex() {
  if (!indexPromise)
    indexPromise = fetch("/search-index.json")
      .then((r) => r.json())
      .then((docs: SearchDoc[]) => {
        const ms = new MiniSearch<SearchDoc>({
          fields: ["t", "p", "k", "d", "h"],
          storeFields: ["t", "p", "k", "c", "d"],
          searchOptions: { boost: { t: 5, p: 2, k: 1.5, d: 1.5 }, prefix: true, fuzzy: 0.15, combineWith: "AND" },
        });
        ms.addAll(docs);
        return ms;
      });
  return indexPromise;
}

export function openSearch() {
  window.dispatchEvent(new Event("open-search"));
}

export function SearchButton({ wide }: { wide?: boolean }) {
  const [mac, setMac] = useState(true);
  useEffect(() => setMac(/Mac|iPhone|iPad/.test(navigator.platform)), []);
  return (
    <button type="button" onClick={openSearch} className={wide ? "search-btn search-btn-wide" : "search-btn"} aria-label="Search">
      <SearchIcon size={16} />
      <span className="search-btn-text">{wide ? "Search any concept — “TCP handshake”, “sliding window”, “JVM GC”…" : "Search…"}</span>
      <kbd>{mac ? "⌘" : "Ctrl"} K</kbd>
    </button>
  );
}

type Hit = { id: string; t: string; p?: string; k: string; c: string; d: string };

export function SearchDialog() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [hits, setHits] = useState<Hit[]>([]);
  const [sel, setSel] = useState(0);
  const [ready, setReady] = useState(false);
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

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    setTimeout(() => input.current?.focus(), 10);
    loadIndex().then(() => setReady(true));
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    let alive = true;
    if (!q.trim()) {
      setHits([]);
      return;
    }
    loadIndex().then((ms) => {
      if (!alive) return;
      let res = ms.search(q);
      if (!res.length) res = ms.search(q, { combineWith: "OR" });
      setHits(res.slice(0, 40) as unknown as Hit[]);
      setSel(0);
    });
    return () => {
      alive = false;
    };
  }, [q, ready]);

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
          {q && !grouped.length && <div className="search-empty">{ready ? `No results for “${q}”.` : "Loading index…"}</div>}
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
