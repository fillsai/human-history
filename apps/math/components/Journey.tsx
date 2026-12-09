"use client";

import Link from "next/link";
import { useMemo, useRef } from "react";
import { STRAND_META, formatYear } from "@/content/meta";
import type { TopicMeta } from "@/lib/meta";
import type { Strand } from "@/lib/schema";
import { learnableNow, nextStep, topicState } from "@/lib/chain";
import { progress, useProgress } from "@/lib/store";
import { TimeMap, type TimeMapHandle } from "@/components/TimeMap";

type Mode = "follow" | "explore" | "branch";

const MODES: { key: Mode; title: string; blurb: string }[] = [
  { key: "follow", title: "Follow history", blurb: "One guided step at a time, starting with the first notch on a bone." },
  { key: "explore", title: "Explore the map", blurb: "Pan and zoom the whole timeline. Everything is clickable." },
  { key: "branch", title: "Jump to a branch", blurb: "Pick geometry, algebra, probability or any other strand." },
];

/**
 * The home page: choose how to enter (follow history, explore the map, jump to a branch), with a persistent
 * "continue" card. The map below is controlled through its handle.
 */
export function Journey({ topics }: { topics: TopicMeta[] }) {
  const { completed, prefs } = useProgress();
  const mapRef = useRef<TimeMapHandle>(null);
  const mode: Mode = prefs.mode ?? "follow";
  const byId = useMemo(() => Object.fromEntries(topics.map((t) => [t.id, t])), [topics]);
  const lessons = useMemo(() => topics.filter((t) => t.status === "available"), [topics]);
  const next = useMemo(() => nextStep(lessons, completed), [lessons, completed]);
  const doneCount = lessons.filter((t) => completed[t.id]).length;
  const last = prefs.last ? byId[prefs.last.id] : undefined;
  const resume = last && !completed[last.id] ? last : undefined;

  const chooseMode = (m: Mode) => {
    progress.setMode(m);
    if (m === "explore") mapRef.current?.scrollToMap();
    if (m === "follow" && next) mapRef.current?.focusTopic(next.id);
  };

  return (
    <>
      <section className="mx-auto max-w-[1500px] px-5 pb-6" aria-label="Choose your path" data-testid="journey">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
          <div>
            <div role="radiogroup" aria-label="How do you want to explore?" className="grid gap-2 sm:grid-cols-3">
              {MODES.map((m) => (
                <button
                  key={m.key}
                  type="button"
                  role="radio"
                  aria-checked={mode === m.key}
                  data-testid={`mode-${m.key}`}
                  onClick={() => chooseMode(m.key)}
                  className={`card p-3 text-left transition-colors hover:border-cyan ${mode === m.key ? "!border-amber" : ""}`}
                >
                  <span className="block font-display text-lg font-semibold">{m.title}</span>
                  <span className="mt-1 block text-sm text-dim">{m.blurb}</span>
                </button>
              ))}
            </div>

            <div className="card mt-3 p-4" data-testid="mode-panel" aria-live="polite">
              {mode === "follow" && (
                <>
                  {next ? (
                    <div data-testid="follow-step" data-topic={next.id}>
                      <p className="label">
                        Step {doneCount + 1} of {lessons.length}
                      </p>
                      <h2 className="mt-1 font-display text-2xl font-semibold">{next.title}</h2>
                      <p className="mt-0.5 font-mono text-xs text-amber">
                        {formatYear(next.year)} · {next.origin}
                      </p>
                      <p className="mt-2 max-w-2xl text-dim">{next.summary}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <Link href={`/topic/${next.id}`} className="btn btn-primary" data-testid="follow-open">
                          Start this lesson →
                        </Link>
                        <button type="button" className="btn" onClick={() => mapRef.current?.focusTopic(next.id)} data-testid="follow-show">
                          Show it on the map
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-dim" data-testid="follow-done">
                      You finished every lesson written so far. The rest of the map is planned, in order.
                    </p>
                  )}
                  <ol className="mt-4 flex flex-wrap gap-1.5" aria-label="Lessons in historical order">
                    {lessons.map((t) => {
                      const st = topicState(t, completed);
                      return (
                        <li key={t.id}>
                          <button type="button" className="chip" data-state={st} onClick={() => mapRef.current?.focusTopic(t.id)}>
                            <span aria-hidden="true">{st === "done" ? "✓" : st === "ready" ? "●" : "○"}</span>
                            {t.title}
                            <span className="sr-only">{st === "done" ? " (completed)" : st === "ready" ? " (ready)" : " (prerequisites open)"}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ol>
                </>
              )}
              {mode === "explore" && (
                <div>
                  <h2 className="font-display text-xl font-semibold">The whole timeline, to scale</h2>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-dim">
                    <li>Drag the map to pan. Hold Ctrl (or pinch) to zoom. Zoom out to see dense stretches as bubbles.</li>
                    <li>Click or drag the ruler to place a year cursor. The address bar updates, so you can share any view.</li>
                    <li>Select a topic to see what it needs and what it unlocks. Its whole chain lights up.</li>
                  </ul>
                  <button type="button" className="btn btn-primary mt-3" onClick={() => mapRef.current?.scrollToMap()} data-testid="explore-go">
                    Go to the map ↓
                  </button>
                </div>
              )}
              {mode === "branch" && (
                <div>
                  <h2 className="font-display text-xl font-semibold">Choose a branch of mathematics</h2>
                  <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                    {STRAND_META.map((s) => {
                      const inStrand = topics.filter((t) => t.strand === s.key);
                      const ready = inStrand.filter((t) => learnableNow(t, completed)).length;
                      return (
                        <button
                          key={s.key}
                          type="button"
                          data-testid={`branch-${s.key}`}
                          className="card p-3 text-left hover:border-cyan"
                          onClick={() => mapRef.current?.showBranch(s.key as Strand)}
                        >
                          <span className="flex items-center gap-2 font-display font-semibold">
                            <span aria-hidden="true" className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: s.color }} />
                            {s.name}
                          </span>
                          <span className="mt-1 block text-sm text-dim">{s.blurb}</span>
                          <span className="mt-1 block font-mono text-[0.68rem] text-faint">
                            {inStrand.length} topics · {ready} ready now
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          <aside className="card h-fit p-4" aria-label="Continue where you left off" data-testid="continue-card">
            <p className="label">Continue where I left off</p>
            {resume ? (
              <>
                <p className="mt-1 font-display text-lg font-semibold">{resume.title}</p>
                <p className="font-mono text-xs text-faint">{formatYear(resume.year)} · you opened this last</p>
                <Link href={`/topic/${resume.id}`} className="btn btn-primary mt-3" data-testid="continue-open">
                  Continue →
                </Link>
              </>
            ) : next ? (
              <>
                <p className="mt-1 text-sm text-dim">
                  {doneCount === 0 ? "You have not started yet. Begin where history did." : `${doneCount} of ${lessons.length} lessons done. Your next step is ready.`}
                </p>
                <Link href={`/topic/${next.id}`} className="btn btn-primary mt-3" data-testid="continue-open">
                  {doneCount === 0 ? "Begin" : "Next"}: {next.title} →
                </Link>
              </>
            ) : (
              <p className="mt-1 text-sm text-dim">Every lesson is complete. Explore the map for what comes next.</p>
            )}
          </aside>
        </div>
      </section>
      <TimeMap topics={topics} ref={mapRef} />
    </>
  );
}
