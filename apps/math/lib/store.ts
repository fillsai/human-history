"use client";

import { useSyncExternalStore } from "react";

/** Local-first progress. Everything lives in localStorage; nothing leaves the device. */
export interface ProgressState {
  v: 1;
  /** topicId -> completion timestamp (ms). */
  completed: Record<string, number>;
  prefs: { view?: "map" | "list" };
}

const KEY = "mathema.progress.v1";
const EMPTY: ProgressState = { v: 1, completed: {}, prefs: {} };

let state: ProgressState = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load(): void {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<ProgressState>;
      state = { ...EMPTY, ...parsed, completed: parsed.completed ?? {}, prefs: parsed.prefs ?? {}, v: 1 };
    }
  } catch {
    state = EMPTY;
  }
  window.addEventListener("storage", (e) => {
    if (e.key === KEY) {
      loaded = false;
      load();
      emit();
    }
  });
}

function emit(): void {
  for (const l of listeners) l();
}

function commit(next: ProgressState): void {
  state = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage full or disabled: keep in memory */
  }
  emit();
}

function subscribe(cb: () => void): () => void {
  load();
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function getSnapshot(): ProgressState {
  load();
  return state;
}

function getServerSnapshot(): ProgressState {
  return EMPTY;
}

export function useProgress(): ProgressState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export const progress = {
  toggleComplete(id: string, done?: boolean): void {
    load();
    const completed = { ...state.completed };
    const want = done ?? !completed[id];
    if (want) completed[id] = Date.now();
    else delete completed[id];
    commit({ ...state, completed });
  },
  setView(view: "map" | "list"): void {
    load();
    commit({ ...state, prefs: { ...state.prefs, view } });
  },
  reset(): void {
    load();
    commit(EMPTY);
  },
};

/** A topic is unlocked when every prerequisite is complete (or it has none). */
export function isUnlocked(prereqs: string[], completed: Record<string, number>): boolean {
  return prereqs.every((p) => completed[p]);
}
