/// <reference lib="webworker" />
/**
 * Search runs in a Web Worker so that downloading the ~9 MB index and building the MiniSearch index
 * (seconds of CPU on slower devices) never blocks the page. The main thread only sends queries and
 * receives the top hits.
 *
 * Protocol:
 *   main → worker  { type: "load" }                      start loading (idempotent)
 *   main → worker  { type: "search", id, q }             run a query
 *   worker → main  { type: "ready" }                     index built
 *   worker → main  { type: "results", id, hits }         top hits for query `id`
 *   worker → main  { type: "error", message }            index failed to load
 */
import MiniSearch from "minisearch";
import type { SearchDoc } from "@/app/search-index.json/route";

declare const self: DedicatedWorkerGlobalScope;

const MAX_HITS = 40;
let indexPromise: Promise<MiniSearch<SearchDoc>> | null = null;

function load() {
  if (!indexPromise) {
    indexPromise = fetch("/search-index.json")
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((docs: SearchDoc[]) => {
        const ms = new MiniSearch<SearchDoc>({
          fields: ["t", "p", "k", "d", "h"],
          storeFields: ["t", "p", "k", "c", "d"],
          searchOptions: {
            boost: { t: 5, p: 2, k: 1.5, d: 1.5 },
            prefix: true,
            // Fuzzy matching on 1-3 letter terms matches almost everything and is the slowest part of a query.
            fuzzy: (term) => (term.length > 3 ? 0.15 : false),
            combineWith: "AND",
          },
        });
        ms.addAll(docs);
        self.postMessage({ type: "ready" });
        return ms;
      });
    indexPromise.catch((e: unknown) => {
      indexPromise = null; // allow a retry on the next request
      self.postMessage({ type: "error", message: e instanceof Error ? e.message : String(e) });
    });
  }
  return indexPromise;
}

self.onmessage = async (e: MessageEvent<{ type: "load" } | { type: "search"; id: number; q: string }>) => {
  const msg = e.data;
  if (msg.type === "load") {
    load();
    return;
  }
  if (msg.type === "search") {
    const ms = await load().catch(() => null);
    if (!ms) return;
    let res = ms.search(msg.q);
    if (!res.length) res = ms.search(msg.q, { combineWith: "OR" });
    const hits = res.slice(0, MAX_HITS).map((r) => ({ id: r.id, t: r.t, p: r.p, k: r.k, c: r.c, d: r.d }));
    self.postMessage({ type: "results", id: msg.id, hits });
  }
};
