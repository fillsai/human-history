"use client";

import { useCallback, useRef } from "react";
import { ERAS, formatYear } from "@/lib/chronicle";
import { useChronicle } from "@/lib/chronicle-store";
import { xToYear, yearToX } from "@/lib/time-scale";
import { scrollForPosition, scrollToTop } from "./scroll-engine";

const SCALE = 1000;

export function TimeScrubber() {
  const year = useChronicle((s) => s.year);
  const era = useChronicle((s) => s.era);
  const anchors = useChronicle((s) => s.anchors);
  const track = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const pos = yearToX(year, SCALE);
  const visible = era !== "hero";

  const seekPos = useCallback(
    (p: number, smooth = false) => {
      const top = scrollForPosition(useChronicle.getState().anchors, p);
      if (smooth) scrollToTop(Math.max(0, top));
      else window.scrollTo(0, Math.max(0, top));
    },
    [],
  );

  const fromPointer = (clientX: number) => {
    const r = track.current!.getBoundingClientRect();
    return Math.min(SCALE, Math.max(0, ((clientX - r.left) / r.width) * SCALE));
  };

  const step = (dir: 1 | -1) => {
    const a = useChronicle.getState().anchors;
    const y = window.scrollY;
    const target =
      dir === 1 ? a.find((x) => x.top > y + 24) : [...a].reverse().find((x) => x.top < y - 24);
    if (target) scrollToTop(Math.max(0, target.top));
  };

  return (
    <div
      className={`fixed inset-x-0 bottom-4 z-40 flex justify-center px-4 transition duration-500 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <div className="w-full max-w-3xl rounded-full border border-white/10 bg-black/55 px-5 py-3 text-white shadow-2xl backdrop-blur-xl">
        <div className="mb-1 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-white/55 md:hidden">
          <span>{era !== "hero" ? ERAS.find((e) => e.key === era)?.label : ""}</span>
          <span className="text-white">{formatYear(year)}</span>
        </div>
        <div
          ref={track}
          role="slider"
          tabIndex={0}
          aria-label="Human history timeline"
          aria-orientation="horizontal"
          aria-valuemin={0}
          aria-valuemax={SCALE}
          aria-valuenow={Math.round(pos)}
          aria-valuetext={formatYear(year)}
          data-testid="scrubber"
          className="relative h-8 cursor-pointer touch-none select-none outline-offset-4 focus-visible:outline-2"
          onPointerDown={(e) => {
            dragging.current = true;
            (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
            seekPos(fromPointer(e.clientX), true);
          }}
          onPointerMove={(e) => {
            if (dragging.current) seekPos(fromPointer(e.clientX));
          }}
          onPointerUp={() => {
            dragging.current = false;
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight" || e.key === "ArrowDown") {
              e.preventDefault();
              step(1);
            } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
              e.preventDefault();
              step(-1);
            } else if (e.key === "Home") {
              e.preventDefault();
              scrollToTop(0);
            } else if (e.key === "End") {
              e.preventDefault();
              scrollToTop(document.documentElement.scrollHeight);
            }
          }}
        >
          <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/20" />
          {ERAS.map((e) => {
            const x0 = (yearToX(e.start, SCALE) / SCALE) * 100;
            const x1 = (yearToX(e.end, SCALE) / SCALE) * 100;
            const active = era === e.key;
            return (
              <div
                key={e.key}
                className="absolute top-1/2 h-[3px] -translate-y-1/2 rounded-full transition-opacity"
                style={{
                  left: `${x0}%`,
                  width: `${Math.max(0.5, x1 - x0 - 0.4)}%`,
                  background: e.accent,
                  opacity: active ? 1 : 0.35,
                }}
                title={e.label}
              />
            );
          })}
          {anchors
            .filter((a) => a.id)
            .map((a) => (
              <span
                key={`${a.id}-${a.top}`}
                className="absolute top-1/2 h-1.5 w-px -translate-y-1/2 bg-white/50"
                style={{ left: `${(yearToX(a.year, SCALE) / SCALE) * 100}%` }}
              />
            ))}
          <div
            className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[var(--accent)] shadow-[0_0_20px_var(--accent)]"
            style={{ left: `${(pos / SCALE) * 100}%` }}
          />
        </div>
        <div className="mt-0.5 hidden justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-white/40 md:flex">
          <span>{formatYear(xToYear(0, SCALE))}</span>
          <span>{formatYear(xToYear(SCALE, SCALE))}</span>
        </div>
      </div>
    </div>
  );
}
