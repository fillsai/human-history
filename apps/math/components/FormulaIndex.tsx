"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

export interface FormulaRow {
  name: string;
  html: string;
  tex: string;
  note?: string;
  topicId: string;
  topicTitle: string;
  year: string;
  strand: string;
  strandName: string;
  color: string;
}

export function FormulaIndex({ rows, strands }: { rows: FormulaRow[]; strands: { key: string; name: string }[] }) {
  const [q, setQ] = useState("");
  const [strand, setStrand] = useState<string | null>(null);
  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return rows.filter(
      (r) => (!strand || r.strand === strand) && (!needle || `${r.name} ${r.topicTitle} ${r.tex} ${r.note ?? ""}`.toLowerCase().includes(needle)),
    );
  }, [rows, q, strand]);

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center gap-3">
        <label className="sr-only" htmlFor="formula-q">
          Filter formulas
        </label>
        <input
          id="formula-q"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Filter: area, circle, prime, \frac ..."
          className="w-full max-w-sm rounded border border-line bg-ink px-3 py-2 font-mono text-sm text-chalk placeholder:text-faint focus:border-amber"
        />
        <div role="group" aria-label="Filter by strand" className="flex flex-wrap gap-1.5">
          {strands.map((s) => (
            <button key={s.key} type="button" className="chip cursor-pointer" aria-pressed={strand === s.key} onClick={() => setStrand(strand === s.key ? null : s.key)}>
              {s.name}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-3 font-mono text-xs text-faint" role="status" aria-live="polite" data-testid="formula-count">
        {shown.length} of {rows.length} formulas
      </p>
      <ul className="mt-3 divide-y divide-dashed divide-line card" data-testid="formula-list">
        {shown.map((r) => (
          <li key={`${r.topicId}:${r.name}`} className="grid gap-2 p-4 md:grid-cols-[minmax(0,260px)_1fr_auto] md:items-center">
            <div>
              <div className="font-display text-base font-semibold">{r.name}</div>
              <div className="font-mono text-[0.68rem] text-faint">{r.strandName}</div>
            </div>
            <div className="overflow-x-auto">
              <span dangerouslySetInnerHTML={{ __html: r.html }} />
              {r.note && <div className="mt-1 text-sm text-faint">{r.note}</div>}
            </div>
            <Link href={`/topic/${r.topicId}`} className="font-mono text-xs text-cyan underline underline-offset-4">
              {r.topicTitle} · {r.year}
            </Link>
          </li>
        ))}
      </ul>
      {shown.length === 0 && <p className="mt-4 text-dim">No formula matches. Try a shorter word.</p>}
    </div>
  );
}
