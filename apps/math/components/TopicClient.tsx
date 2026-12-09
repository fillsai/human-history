"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { STRAND_BY_KEY, formatYear } from "@/content/meta";
import type { TopicMeta } from "@/lib/meta";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { isUnlocked, progress, useProgress } from "@/lib/store";

export function CompleteButton({ id, prerequisites }: { id: string; prerequisites: string[] }) {
  const { completed } = useProgress();
  const done = !!completed[id];
  const ring = useRef<SVGCircleElement>(null);

  const onClick = () => {
    const will = !done;
    progress.toggleComplete(id, will);
    if (will && !prefersReducedMotion() && ring.current) {
      gsap.fromTo(ring.current, { attr: { r: 6 }, opacity: 0.9 }, { attr: { r: 42 }, opacity: 0, duration: 0.8, ease: "power2.out" });
    }
  };

  const ready = isUnlocked(prerequisites, completed);
  return (
    <div className="relative">
      <svg className="pointer-events-none absolute -left-4 -top-6 h-24 w-24 overflow-visible" viewBox="0 0 96 96" aria-hidden="true">
        <circle ref={ring} cx="48" cy="48" r="6" fill="none" stroke="#ffc857" strokeWidth="2" opacity="0" />
      </svg>
      <button type="button" onClick={onClick} aria-pressed={done} className={`btn w-full justify-center ${done ? "" : "btn-primary"}`} data-testid="complete-btn">
        {done ? "✓ Completed · undo" : "Mark lesson complete"}
      </button>
      {!done && !ready && <p className="mt-2 font-mono text-[0.68rem] text-faint">Some prerequisites are not complete yet. You can still read ahead.</p>}
    </div>
  );
}

export function PrereqList({ items, empty, heading }: { items: TopicMeta[]; empty: string; heading: string }) {
  const { completed } = useProgress();
  return (
    <section aria-label={heading}>
      <h2 className="label mb-2">{heading}</h2>
      {items.length === 0 ? (
        <p className="text-sm text-faint">{empty}</p>
      ) : (
        <ul className="space-y-1.5">
          {items.map((t) => (
            <li key={t.id}>
              <Link href={`/topic/${t.id}`} className="group flex items-start gap-2 text-sm text-dim hover:text-chalk">
                <span
                  aria-hidden="true"
                  className="mt-1 grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full border-2 text-[0.5rem] text-ink"
                  style={{
                    borderColor: STRAND_BY_KEY[t.strand].color,
                    background: completed[t.id] ? STRAND_BY_KEY[t.strand].color : "transparent",
                    borderStyle: t.status === "planned" ? "dashed" : "solid",
                  }}
                />
                <span>
                  <span className="group-hover:underline">{t.title}</span>
                  <span className="ml-1.5 font-mono text-[0.68rem] text-faint">{formatYear(t.year)}</span>
                  <span className="sr-only">{completed[t.id] ? " (completed)" : t.status === "planned" ? " (planned)" : ""}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/** Records the lesson as "last opened" so the home page can offer to continue. Renders nothing. */
export function VisitTracker({ id }: { id: string }) {
  useEffect(() => {
    progress.visit(id);
  }, [id]);
  return null;
}
