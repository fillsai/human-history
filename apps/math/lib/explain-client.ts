"use client";

import { useSyncExternalStore } from "react";
import type { Explain } from "@/lib/schema";

export type ExplainIndex = Record<string, Explain>;

let data: ExplainIndex | null = null;
let started = false;
const listeners = new Set<() => void>();

function start(): void {
  if (started || typeof window === "undefined") return;
  started = true;
  fetch("/explain.json")
    .then((r) => (r.ok ? (r.json() as Promise<ExplainIndex>) : Promise.reject(new Error(String(r.status)))))
    .then((j) => {
      data = j;
      for (const l of listeners) l();
    })
    .catch(() => {
      started = false; // retry on the next subscription
    });
}

function subscribe(cb: () => void): () => void {
  listeners.add(cb);
  start();
  return () => listeners.delete(cb);
}

/** Plain-language explainers for every topic, loaded once from /explain.json (null until it arrives). */
export function useExplainIndex(): ExplainIndex | null {
  return useSyncExternalStore(subscribe, () => data, () => null);
}
