"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { DIFFICULTY_LABEL, ERA_BY_KEY, STRAND_BY_KEY, formatYear } from "@/content/meta";
import type { TopicMeta } from "@/lib/meta";
import { topicState, type TopicState } from "@/lib/chain";
import { MAP_SCALE } from "@/lib/timescale";
import { useExplainIndex } from "@/lib/explain-client";

const STATE_TEXT: Record<TopicState, string> = {
  done: "Completed",
  ready: "Ready to learn",
  locked: "Lesson ready, prerequisites open",
  planned: "Lesson planned",
};

/** Mini time bar: the whole span of history on the real scale, with this topic's year marked. */
function MiniTimeBar({ year }: { year: number }) {
  const W = MAP_SCALE.width - MAP_SCALE.pad * 2;
  const x = (MAP_SCALE.xOf(year) - MAP_SCALE.pad) / W;
  return (
    <div className="mt-2" data-testid="mini-timebar" data-fraction={x.toFixed(4)}>
      <div className="relative h-4 overflow-hidden rounded border border-line bg-ink">
        {MAP_SCALE.segments.map((s, i) => (
          <span
            key={s.key}
            aria-hidden="true"
            className="absolute inset-y-0 border-r border-line/70"
            style={{ left: `${((s.x0 - MAP_SCALE.pad) / W) * 100}%`, width: `${((s.x1 - s.x0) / W) * 100}%`, background: i % 2 ? "rgba(36,58,107,0.35)" : "transparent" }}
          />
        ))}
        <span aria-hidden="true" className="absolute inset-y-0 w-[3px] -translate-x-1/2 bg-amber" style={{ left: `${x * 100}%` }} />
      </div>
      <div className="mt-0.5 flex justify-between font-mono text-[0.62rem] text-faint" aria-hidden="true">
        <span>40,000 BCE</span>
        <span>2030 CE</span>
      </div>
    </div>
  );
}

function Chip({ topic, state, onPick }: { topic: TopicMeta; state: TopicState; onPick: (id: string) => void }) {
  const color = STRAND_BY_KEY[topic.strand].color;
  const mark = state === "done" ? "✓" : state === "ready" ? "●" : state === "locked" ? "◐" : "○";
  return (
    <button
      type="button"
      className="chip max-w-full text-left"
      data-chip={topic.id}
      data-state={state}
      onClick={() => onPick(topic.id)}
      title={`${topic.title}, ${formatYear(topic.year)}: ${STATE_TEXT[state]}`}
    >
      <span aria-hidden="true" style={{ color }}>
        {mark}
      </span>
      <span className="truncate">{topic.title}</span>
      <span className="sr-only">
        , {formatYear(topic.year)}, {STATE_TEXT[state]}
      </span>
    </button>
  );
}

export interface FocusPanelProps {
  topic: TopicMeta;
  byId: Record<string, TopicMeta>;
  dependents: Record<string, string[]>;
  completed: Record<string, number>;
  chain: { up: number; down: number };
  onPick: (id: string) => void;
  onClose: () => void;
  /** "dock" sits beside the map, "sheet" is a bottom sheet used on small screens. */
  variant?: "dock" | "sheet";
}

export function FocusPanel({ topic, byId, dependents, completed, chain, onPick, onClose, variant = "dock" }: FocusPanelProps) {
  const strand = STRAND_BY_KEY[topic.strand];
  const era = ERA_BY_KEY[topic.era];
  const prereqs = topic.prerequisites.map((p) => byId[p]).filter(Boolean);
  const unlocks = (dependents[topic.id] ?? []).map((d) => byId[d]).filter(Boolean);
  const state = topicState(topic, completed);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const explain = useExplainIndex()?.[topic.id];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const shell =
    variant === "sheet"
      ? "fixed inset-x-0 bottom-0 z-40 max-h-[62vh] overflow-y-auto rounded-t-xl border-t-2 border-amber bg-[#0b1530] p-4 shadow-[0_-20px_60px_rgba(0,0,0,0.6)]"
      : "w-[21rem] shrink-0 overflow-y-auto lg:sticky lg:top-16 lg:max-h-[calc(100svh-5rem)] lg:self-start border-l border-line bg-[#0b1530] p-4 max-lg:fixed max-lg:inset-x-0 max-lg:bottom-0 max-lg:z-40 max-lg:max-h-[62vh] max-lg:w-auto max-lg:rounded-t-xl max-lg:border-l-0 max-lg:border-t-2 max-lg:border-amber";

  return (
    <section className={`${shell} no-print`} aria-label={`Focus: ${topic.title}`} data-testid="focus-panel" data-topic={topic.id}>
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="label" style={{ color: strand.color }}>
            {strand.name}
          </p>
          <h2 ref={headingRef} className="mt-1 font-display text-xl font-semibold leading-tight" data-testid="focus-title">
            {topic.title}
          </h2>
        </div>
        <button type="button" className="btn px-2 py-1" onClick={onClose} aria-label="Close focus panel" data-testid="focus-close">
          ✕
        </button>
      </div>

      <p className="mt-2 font-mono text-xs text-amber" data-testid="focus-year">
        {formatYear(topic.year)}
        <span className="ml-2 text-faint">
          {era.name}
        </span>
      </p>
      <MiniTimeBar year={topic.year} />

      {explain ? (
        <div className="mt-3" data-testid="focus-explain">
          <p className="label">In simple words</p>
          <p className="mt-1 text-[0.98rem] leading-relaxed text-chalk" data-testid="focus-simple">
            {explain.inSimpleWords}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-dim">
            <span className="text-cyan">Like this: </span>
            {explain.analogy}
          </p>
          <details className="mt-2 text-sm text-dim">
            <summary className="cursor-pointer font-mono text-xs text-cyan">Why it mattered, a common slip, try it</summary>
            <p className="mt-2">
              <span className="text-amber">Why it mattered: </span>
              {explain.whyItMattered}
            </p>
            <p className="mt-2">
              <span className="text-amber">Easy to get wrong: </span>
              {explain.commonConfusion}
            </p>
            <p className="mt-2">
              <span className="text-amber">Try it: </span>
              {explain.tryIt}
            </p>
          </details>
        </div>
      ) : (
        <p className="mt-3 text-[0.98rem] leading-relaxed text-dim">{topic.summary}</p>
      )}
      <p className="mt-2 font-mono text-[0.7rem] leading-snug text-faint">
        {topic.origin} · {DIFFICULTY_LABEL[topic.difficulty]}
      </p>
      <p className="mt-1 font-mono text-[0.7rem] text-faint" data-testid="focus-state">
        {STATE_TEXT[state]}
        {topic.status === "available" ? ` · ${topic.problemCount} problems` : ""}
      </p>

      <div className="mt-3 flex flex-wrap gap-2">
        {topic.status === "available" ? (
          <Link href={`/topic/${topic.id}`} className="btn btn-primary" data-testid="focus-open">
            Open lesson →
          </Link>
        ) : (
          <Link href={`/topic/${topic.id}`} className="btn" data-testid="focus-open">
            See where it fits →
          </Link>
        )}
      </div>

      <section className="mt-4" aria-label="Prerequisites">
        <h3 className="label mb-1.5">Needs ({prereqs.length})</h3>
        {prereqs.length === 0 ? (
          <p className="text-sm text-faint">Nothing. This is a starting point.</p>
        ) : (
          <div className="flex flex-wrap gap-1.5" data-testid="focus-prereqs">
            {prereqs.map((p) => (
              <Chip key={p.id} topic={p} state={topicState(p, completed)} onPick={onPick} />
            ))}
          </div>
        )}
      </section>

      <section className="mt-4" aria-label="Unlocks">
        <h3 className="label mb-1.5">Unlocks ({unlocks.length})</h3>
        {unlocks.length === 0 ? (
          <p className="text-sm text-faint">Nothing on the map builds on this yet.</p>
        ) : (
          <div className="flex flex-wrap gap-1.5" data-testid="focus-unlocks">
            {unlocks.map((u) => (
              <Chip key={u.id} topic={u} state={topicState(u, completed)} onPick={onPick} />
            ))}
          </div>
        )}
      </section>

      <p className="mt-4 font-mono text-[0.68rem] leading-snug text-faint" data-testid="focus-chain">
        Highlighted on the map: {chain.up} idea{chain.up === 1 ? "" : "s"} leading here (amber) and {chain.down} that build on it (blue).
      </p>
      {topic.status === "planned" && (
        <p className="mt-2 font-mono text-[0.68rem] text-faint">The lesson for this topic is not written yet, but its place in history is.</p>
      )}
    </section>
  );
}
