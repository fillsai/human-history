"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

export interface WordRow {
  id: string;
  term: string;
  definition: string;
  plain?: string;
  etymology?: string;
  origin?: string;
  topicId: string;
  topicTitle: string;
}

export function GlossaryClient({ words }: { words: WordRow[] }) {
  const [q, setQ] = useState("");
  const shown = useMemo(() => {
    const n = q.trim().toLowerCase();
    return words.filter((w) => !n || `${w.term} ${w.plain ?? ""} ${w.definition} ${w.etymology ?? ""} ${w.origin ?? ""}`.toLowerCase().includes(n));
  }, [words, q]);
  const letters = [...new Set(shown.map((w) => w.term[0].toUpperCase()))];
  return (
    <div className="mt-6">
      <label className="sr-only" htmlFor="gloss-q">
        Filter words
      </label>
      <input
        id="gloss-q"
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Filter: Greek, Arabic, circle, prime ..."
        className="w-full max-w-sm rounded border border-line bg-ink px-3 py-2 font-mono text-sm text-chalk placeholder:text-faint focus:border-amber"
      />
      <p className="mt-3 font-mono text-xs text-faint" role="status" aria-live="polite" data-testid="word-count">
        {shown.length} of {words.length} words
      </p>
      <nav aria-label="Jump to letter" className="mt-3 flex flex-wrap gap-1.5">
        {letters.map((l) => (
          <a key={l} href={`#letter-${l}`} className="chip">
            {l}
          </a>
        ))}
      </nav>
      <div className="mt-6 space-y-8">
        {letters.map((l) => (
          <section key={l} id={`letter-${l}`} aria-label={`Words starting with ${l}`} className="scroll-mt-24">
            <h2 className="font-display text-3xl font-bold text-amber">{l}</h2>
            <dl className="mt-2 grid gap-3 sm:grid-cols-2">
              {shown
                .filter((w) => w.term[0].toUpperCase() === l)
                .map((w) => (
                  <div key={w.id} id={w.id} className="card scroll-mt-24 p-4 target:border-amber" data-word={w.id}>
                    <dt className="font-display text-xl font-semibold">{w.term}</dt>
                    {w.plain && (
                      <dd className="mt-1 text-chalk" data-testid="word-plain">
                        {w.plain}
                      </dd>
                    )}
                    <dd className={`mt-1 ${w.plain ? "text-sm text-faint" : "text-dim"}`}>{w.definition}</dd>
                    {w.etymology && (
                      <dd className="mt-2 font-mono text-[0.74rem] text-faint">
                        <span className="text-cyan">Etymology</span> {w.etymology}
                      </dd>
                    )}
                    {w.origin && (
                      <dd className="mt-1 font-mono text-[0.74rem] text-faint">
                        <span className="text-cyan">Origin</span> {w.origin}
                      </dd>
                    )}
                    <dd className="mt-2 font-mono text-xs">
                      <Link href={`/topic/${w.topicId}`} className="text-amber underline underline-offset-4">
                        {w.topicTitle}
                      </Link>
                    </dd>
                  </div>
                ))}
            </dl>
          </section>
        ))}
      </div>
      {shown.length === 0 && <p className="mt-6 text-dim">No word matches.</p>}
    </div>
  );
}
