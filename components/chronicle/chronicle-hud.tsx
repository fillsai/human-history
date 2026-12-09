"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ERA_BY_KEY, formatYear } from "@/lib/chronicle";
import { useChronicle } from "@/lib/chronicle-store";
import { xToYear, yearToX } from "@/lib/time-scale";

/** Eases the displayed year along the piecewise timeline scale so numbers "roll". */
function useRollingYear(target: number): number {
  const [shown, setShown] = useState(target);
  const pos = useRef(yearToX(target, 1000));
  useEffect(() => {
    let raf = 0;
    const goal = yearToX(target, 1000);
    const tick = () => {
      const d = goal - pos.current;
      if (Math.abs(d) < 0.05) {
        pos.current = goal;
        setShown(target);
        return;
      }
      pos.current += d * 0.18;
      setShown(Math.round(xToYear(pos.current, 1000)));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return shown;
}

export function ChronicleHud() {
  const year = useChronicle((s) => s.year);
  const era = useChronicle((s) => s.era);
  const setCommandOpen = useChronicle((s) => s.setCommandOpen);
  const shown = useRollingYear(year);
  const meta = era === "hero" ? null : ERA_BY_KEY[era];

  useEffect(() => {
    document.documentElement.style.setProperty("--accent", meta?.accent ?? "#e9a24f");
  }, [meta]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-start justify-between px-4 py-4 md:px-8">
      <Link
        href="/"
        className="pointer-events-auto rounded-full border border-white/10 bg-black/40 px-4 py-2 font-serif text-sm tracking-wide text-white backdrop-blur-xl"
      >
        Humanity<span className="text-[var(--accent)]">.</span>
      </Link>

      <div
        className="pointer-events-none hidden flex-col items-center md:flex"
        role="status"
        aria-live="off"
      >
        <span
          className="rounded-full border border-white/10 bg-black/40 px-4 py-1 font-mono text-[10px] uppercase tracking-[0.3em] backdrop-blur-xl transition-colors"
          style={{ color: meta?.accent ?? "#e9a24f" }}
        >
          {meta ? meta.label : "Prologue"}
        </span>
        <span
          data-testid="live-year"
          className="mt-2 font-mono text-2xl font-light tabular-nums text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]"
        >
          {formatYear(shown)}
        </span>
      </div>

      <nav
        aria-label="Primary"
        className="pointer-events-auto flex items-center gap-1 rounded-full border border-white/10 bg-black/40 p-1 text-sm text-white/80 backdrop-blur-xl"
      >
        <button
          type="button"
          onClick={() => setCommandOpen(true)}
          className="rounded-full px-3 py-1.5 transition hover:bg-white/10 hover:text-white"
        >
          Search <kbd className="ml-1 hidden font-mono text-[10px] text-white/50 sm:inline">⌘K</kbd>
        </button>
        <Link href="/sources" className="rounded-full px-3 py-1.5 transition hover:bg-white/10 hover:text-white max-sm:hidden">
          Sources
        </Link>
        <Link href="/about" className="rounded-full px-3 py-1.5 transition hover:bg-white/10 hover:text-white max-sm:hidden">
          About
        </Link>
      </nav>
    </header>
  );
}
