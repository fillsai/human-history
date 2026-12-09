"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { nowMs } from "@/lib/clock";
import { ProblemCard } from "@/components/ProblemCard";
import { bankUrl, type BankItem, type BankManifestTopic } from "@/lib/bank-types";
import type { EraKey } from "@/lib/schema";
import { buildSession, isWeak, masteryOf, type Session } from "@/lib/session";
import { addDays, computeStreak, dayKey, isDue, startOfDay, type Outcome } from "@/lib/srs";
import { useProgress } from "@/lib/store";

export type { BankItem };

const noop = () => () => {};
function useHydrated(): boolean {
  return useSyncExternalStore(noop, () => true, () => false);
}

/** Eras whose problem banks this learner can need today: eligible new topics plus topics that own a card. */
function erasNeeded(manifest: BankManifestTopic[], completed: Record<string, number>, cards: Record<string, unknown>): EraKey[] {
  const eras = new Set<EraKey>();
  for (const t of manifest) {
    const eligible = !!completed[t.id] || t.prerequisites.every((p) => completed[p]);
    if (eligible || t.problemIds.some((id) => cards[id])) eras.add(t.era);
  }
  return [...eras];
}

export function TodayClient({ manifest }: { manifest: BankManifestTopic[] }) {
  const hydrated = useHydrated();
  const state = useProgress();
  const [loaded, setLoaded] = useState<Partial<Record<EraKey, BankItem[]>>>({});
  const [loadError, setLoadError] = useState(false);
  const needed = useMemo(
    () => (hydrated ? erasNeeded(manifest, state.completed, state.cards) : []),
    [hydrated, manifest, state.completed, state.cards],
  );

  // Fetch only the era banks that are needed; each file is a static JSON and is cached by the browser.
  useEffect(() => {
    const missing = needed.filter((e) => !loaded[e]);
    if (!missing.length) return;
    let cancelled = false;
    Promise.all(missing.map((e) => fetch(bankUrl(e)).then((r) => (r.ok ? (r.json() as Promise<BankItem[]>) : Promise.reject(new Error(String(r.status)))))))
      .then((rows) => {
        if (!cancelled) setLoaded((l) => ({ ...l, ...Object.fromEntries(missing.map((e, i) => [e, rows[i]])) }));
      })
      .catch(() => {
        if (!cancelled) setLoadError(true);
      });
    return () => {
      cancelled = true;
    };
  }, [needed, loaded]);

  const ready = hydrated && needed.every((e) => loaded[e]);
  const bank = useMemo(() => needed.flatMap((e) => loaded[e] ?? []), [needed, loaded]);
  const byId = useMemo(() => Object.fromEntries(bank.map((b) => [b.problem.id, b])), [bank]);
  const [session, setSession] = useState<Session | null>(null);
  const [pos, setPos] = useState(0);
  const [results, setResults] = useState<Record<string, boolean>>({});
  const [resolvedNow, setResolvedNow] = useState(false);
  const nextRef = useRef<HTMLButtonElement>(null);

  // Freeze today's set once (answering must not reshuffle the queue under the learner).
  useEffect(() => {
    if (!ready || session) return;
    const topics = [...new Map(bank.map((b) => [b.topicId, { id: b.topicId, year: b.topicYear, prerequisites: b.prerequisites }])).values()];
    const s = buildSession({
      bank: bank.map((b) => ({ id: b.problem.id, topicId: b.topicId, level: b.problem.level })),
      topics,
      completed: state.completed,
      attempts: state.attempts,
      cards: state.cards,
      now: nowMs(),
    });
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSession(s);
  }, [ready, session, bank, state]);

  useEffect(() => {
    if (resolvedNow) nextRef.current?.focus();
  }, [resolvedNow]);

  const now = hydrated ? nowMs() : 0;
  const queue = useMemo(() => (session ? [...session.reviews, ...session.fresh] : []), [session]);
  const dueNow = hydrated ? Object.values(state.cards).filter((c) => isDue(c, now)).length : 0;
  const today = hydrated ? state.activity[dayKey(now)] : undefined;
  const streak = hydrated ? computeStreak(state.activity, now) : 0;
  const totalCards = Object.keys(state.cards).length;

  const weak = useMemo(() => {
    return manifest.map((t) => ({ id: t.id, title: t.title, m: masteryOf(t.id, t.problemIds, state.attempts) })).filter((x) => isWeak(x.m));
  }, [manifest, state.attempts]);

  const upcoming = useMemo(() => {
    if (!hydrated) return [];
    const base = startOfDay(now);
    return Array.from({ length: 7 }, (_, i) => {
      const from = addDays(base, i);
      const to = addDays(base, i + 1);
      const n = Object.values(state.cards).filter((c) => (i === 0 ? c.due < to : c.due >= from && c.due < to)).length;
      return { label: i === 0 ? "Today" : i === 1 ? "Tomorrow" : new Date(from).toLocaleDateString("en-US", { weekday: "short" }), n };
    });
  }, [hydrated, now, state.cards]);

  const current = session && pos < queue.length ? byId[queue[pos]] : null;
  const finished = !!session && queue.length > 0 && pos >= queue.length;
  const correctCount = Object.values(results).filter(Boolean).length;

  const onResolved = (o: Outcome) => {
    if (!current) return;
    setResults((r) => ({ ...r, [current.problem.id]: o.correct }));
    setResolvedNow(true);
  };
  const next = () => {
    setPos((p) => p + 1);
    setResolvedNow(false);
  };

  return (
    <div className="mx-auto max-w-4xl px-5 pt-10">
      <p className="label">Today</p>
      <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">Your practice for today</h1>
      <p className="mt-3 max-w-2xl text-dim">
        A short mixed set: problems that are due for review come first, then a few new ones from lessons you have unlocked. Consistency beats volume.
      </p>

      <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4" data-testid="stats">
        <Stat label="Due for review" value={dueNow} testid="stat-due" />
        <Stat label="Answered today" value={today?.answered ?? 0} testid="stat-answered" />
        <Stat label="Day streak" value={streak} testid="stat-streak" />
        <Stat label="In your schedule" value={totalCards} testid="stat-cards" />
      </dl>

      <section aria-label="Today's session" className="mt-8">
        {!session ? (
          <p className="text-dim" role="status">{loadError ? "Could not load your problems. Check your connection and reload." : "Loading your set…"}</p>
        ) : queue.length === 0 ? (
          <div className="card-dashed p-6" data-testid="empty-session">
            <h2 className="font-display text-2xl font-semibold">Nothing due, and nothing new unlocked</h2>
            <p className="mt-2 max-w-xl text-dim">
              {totalCards > 0
                ? "You are caught up. Your next reviews are scheduled below. Complete another lesson to unlock fresh problems."
                : "Open a lesson, work through it, and mark it complete. Its practice problems will appear here, then come back on a schedule built to stick."}
            </p>
            <Link href="/" className="btn btn-primary mt-4">
              Open the map
            </Link>
          </div>
        ) : finished ? (
          <div className="card p-6" data-testid="session-done" role="status">
            <h2 className="font-display text-2xl font-semibold">Session complete</h2>
            <p className="mt-2 text-dim">
              {correctCount} of {queue.length} solved without giving up. The ones you missed will return tomorrow; the rest return after longer gaps.
            </p>
            <div className="mt-4 flex gap-3">
              <Link href="/" className="btn">
                Back to the map
              </Link>
              <Link href="/practice" className="btn">
                Practice dashboard
              </Link>
            </div>
          </div>
        ) : current ? (
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-3 font-mono text-xs text-dim" data-testid="session-progress">
              <span>
                Problem {pos + 1} of {queue.length}
              </span>
              <span className="chip">{session!.reviews.includes(current.problem.id) ? "review" : "new"}</span>
              <Link href={`/topic/${current.topicId}`} className="text-cyan underline underline-offset-4">
                {current.topicTitle}
              </Link>
              <div className="ml-auto h-1.5 w-40 overflow-hidden rounded-full bg-panel" aria-hidden="true">
                <div className="h-full bg-amber transition-[width]" style={{ width: `${(pos / queue.length) * 100}%` }} />
              </div>
            </div>
            <ProblemCard key={current.problem.id} problem={current.problem} mode="review" onResolved={onResolved} autoFocus />
            {resolvedNow && (
              <button ref={nextRef} type="button" className="btn btn-primary mt-4" onClick={next} data-testid="next-btn">
                {pos + 1 >= queue.length ? "Finish" : "Next problem"} →
              </button>
            )}
          </div>
        ) : null}
      </section>

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        <section className="card p-5" aria-labelledby="up-h">
          <h2 id="up-h" className="label mb-3">
            Review schedule, next 7 days
          </h2>
          <ul className="flex items-end gap-2" data-testid="upcoming">
            {upcoming.map((u) => (
              <li key={u.label} className="flex flex-1 flex-col items-center gap-1">
                <span className="font-mono text-xs text-chalk">{u.n}</span>
                <span className="w-full rounded-sm bg-amber/80" style={{ height: Math.max(3, u.n * 10) }} aria-hidden="true" />
                <span className="font-mono text-[0.62rem] text-faint">{u.label}</span>
              </li>
            ))}
          </ul>
        </section>
        <section className="card p-5" aria-labelledby="weak-h">
          <h2 id="weak-h" className="label mb-3">
            Weak topics
          </h2>
          {weak.length === 0 ? (
            <p className="text-sm text-dim">None yet. A topic shows up here after at least 3 attempts with accuracy under 60%.</p>
          ) : (
            <ul className="space-y-2">
              {weak.map((w) => (
                <li key={w.id}>
                  <Link href={`/topic/${w.id}#practice`} className="text-cyan underline underline-offset-4">
                    {w.title}
                  </Link>
                  <span className="ml-2 font-mono text-xs text-faint">{Math.round((w.m.accuracy ?? 0) * 100)}% over {w.m.resolved} attempts</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

function Stat({ label, value, testid }: { label: string; value: number; testid: string }) {
  return (
    <div className="card p-4">
      <dt className="label">{label}</dt>
      <dd className="mt-1 font-display text-3xl font-bold text-chalk" data-testid={testid}>
        {value}
      </dd>
    </div>
  );
}
