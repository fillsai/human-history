"use client";

import { useSyncExternalStore } from "react";
import { dayKey, isDue, qualityOf, review, type Card, type DayActivity, type Outcome } from "@/lib/srs";

/** Local-first progress. Everything lives in localStorage; nothing leaves the device. */
export interface Attempt {
  /** Times this problem was resolved (answered correctly or given up). */
  resolved: number;
  correct: number;
  last: number;
  lastCorrect: boolean;
}

export interface ProgressState {
  v: 1;
  /** topicId -> completion timestamp (ms). */
  completed: Record<string, number>;
  prefs: {
    /** "list" is the vertical true-year timeline. */
    view?: "map" | "list";
    /** Journey mode on the home page. */
    mode?: "follow" | "explore" | "branch";
    /** Last lesson page opened, for the "continue" card. */
    last?: { id: string; at: number };
    /** Branches (strands) the reader collapsed on the map. */
    collapsed?: string[];
    /** Lesson reading mode: "simple" (default) hides the detailed blocks. */
    detail?: "simple" | "detailed";
  };
  /** problemId -> aggregate attempts. */
  attempts: Record<string, Attempt>;
  /** problemId -> SM-2 spaced repetition card. */
  cards: Record<string, Card>;
  /** local date (YYYY-MM-DD) -> activity. */
  activity: Record<string, DayActivity>;
}

const KEY = "mathema.progress.v1";
const EMPTY: ProgressState = { v: 1, completed: {}, prefs: {}, attempts: {}, cards: {}, activity: {} };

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
      state = {
        ...EMPTY,
        ...parsed,
        completed: parsed.completed ?? {},
        prefs: parsed.prefs ?? {},
        attempts: parsed.attempts ?? {},
        cards: parsed.cards ?? {},
        activity: parsed.activity ?? {},
        v: 1,
      };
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
  setMode(mode: "follow" | "explore" | "branch"): void {
    load();
    commit({ ...state, prefs: { ...state.prefs, mode } });
  },
  setDetail(detail: "simple" | "detailed"): void {
    load();
    commit({ ...state, prefs: { ...state.prefs, detail } });
  },
  setCollapsed(collapsed: string[]): void {
    load();
    commit({ ...state, prefs: { ...state.prefs, collapsed } });
  },
  /** Remember the lesson the reader opened last. */
  visit(id: string, now = Date.now()): void {
    load();
    if (state.prefs.last?.id === id) return;
    commit({ ...state, prefs: { ...state.prefs, last: { id, at: now } } });
  },
  /**
   * Record a resolved problem. mode "review" always reschedules; "practice" only creates or reschedules
   * a card when none exists, it is due, or the answer failed (so extra practice never postpones reviews).
   */
  record(problemId: string, outcome: Outcome, mode: "practice" | "review", now = Date.now()): void {
    load();
    const q = qualityOf(outcome);
    const prev = state.attempts[problemId];
    const attempts = {
      ...state.attempts,
      [problemId]: {
        resolved: (prev?.resolved ?? 0) + 1,
        correct: (prev?.correct ?? 0) + (outcome.correct ? 1 : 0),
        last: now,
        lastCorrect: outcome.correct,
      },
    };
    const card = state.cards[problemId];
    const cards = { ...state.cards };
    if (mode === "review" || !card || isDue(card, now) || q < 3) cards[problemId] = review(card, q, now);
    const key = dayKey(now);
    const day = state.activity[key] ?? { answered: 0, correct: 0 };
    const activity = { ...state.activity, [key]: { answered: day.answered + 1, correct: day.correct + (outcome.correct ? 1 : 0) } };
    commit({ ...state, attempts, cards, activity });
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
