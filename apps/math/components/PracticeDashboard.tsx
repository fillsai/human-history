"use client";

import Link from "next/link";
import { STRAND_BY_KEY, formatYear } from "@/content/meta";
import type { Strand } from "@/lib/schema";
import { isWeak, masteryOf } from "@/lib/session";
import { useProgress } from "@/lib/store";

interface Row {
  id: string;
  title: string;
  year: number;
  strand: Strand;
  problemIds: string[];
}

export function PracticeDashboard({ topics }: { topics: Row[] }) {
  const { attempts, completed } = useProgress();
  return (
    <div className="mx-auto max-w-4xl px-5 pt-10">
      <p className="label">Practice</p>
      <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">Mastery by topic</h1>
      <p className="mt-3 max-w-2xl text-dim">
        Every lesson has its own problem set. Mastered means the most recent attempt was correct. Reviews you owe are collected on the{" "}
        <Link href="/today" className="text-cyan underline underline-offset-4">
          Today page
        </Link>
        .
      </p>
      <ul className="mt-8 space-y-3" data-testid="mastery-list">
        {topics.map((t) => {
          const m = masteryOf(t.id, t.problemIds, attempts);
          const pct = Math.round((m.mastered / Math.max(1, m.total)) * 100);
          const color = STRAND_BY_KEY[t.strand].color;
          return (
            <li key={t.id} className="card p-4" data-topic={t.id}>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <Link href={`/topic/${t.id}#practice`} className="font-display text-xl font-semibold hover:underline">
                  {t.title}
                </Link>
                <span className="font-mono text-xs text-faint">{formatYear(t.year)}</span>
                {completed[t.id] && <span className="chip">lesson complete</span>}
                {isWeak(m) && <span className="chip" style={{ borderColor: "#ff7a7a", color: "#ff9a9a" }}>needs work</span>}
                <span className="ml-auto font-mono text-xs text-dim">
                  {m.mastered}/{m.total} mastered{m.accuracy !== null ? ` · ${Math.round(m.accuracy * 100)}% accuracy` : ""}
                </span>
              </div>
              <div
                className="mt-3 h-2 overflow-hidden rounded-full border border-line bg-ink"
                role="progressbar"
                aria-label={`Mastery of ${t.title}`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={pct}
              >
                <div className="h-full transition-[width] duration-500" style={{ width: `${pct}%`, background: color }} />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
