"use client";

import { useCallback, useMemo, useRef } from "react";
import { CATEGORY_COLORS } from "@/lib/categories";
import { formatYearShort } from "@/lib/format-year";
import { layoutMarkers } from "@/lib/marker-layout";
import { separateLabels } from "@/lib/label-force";
import type { TimelineEvent } from "@/lib/schema";
import { formatAstronomicalYear } from "@/lib/format-year";
import {
  BREAK_WIDTH_PX,
  buildScaleLayout,
  maxYear,
  minYear,
  stepYear,
  xToYear,
  yearToX,
} from "@/lib/time-scale";

type OverviewStripProps = {
  width: number;
  year: number;
  events: TimelineEvent[];
  categoryFilter?: string | null;
  brushFrom?: number | null;
  brushTo?: number | null;
  onYearChange: (year: number) => void;
  onSelectEvent: (id: string) => void;
  onBrushChange?: (from: number | null, to: number | null) => void;
  registerRef?: (el: HTMLDivElement | null) => void;
};

export function OverviewStrip({
  width,
  year,
  events,
  categoryFilter,
  brushFrom,
  brushTo,
  onYearChange,
  onSelectEvent,
  onBrushChange,
  registerRef,
}: OverviewStripProps) {
  const innerRef = useRef<HTMLDivElement>(null);
  const layout = useMemo(() => buildScaleLayout(width), [width]);
  const filtered = useMemo(
    () =>
      categoryFilter
        ? events.filter((e) => e.category === categoryFilter)
        : events,
    [events, categoryFilter],
  );
  const markers = useMemo(
    () => layoutMarkers(filtered, width),
    [filtered, width],
  );
  const labelPositions = useMemo(() => {
    const singles = markers
      .filter((m): m is Extract<typeof m, { type: "single" }> => m.type === "single")
      .map((m) => ({ id: m.event.id, x: m.x }));
    return separateLabels(singles, 36);
  }, [markers]);

  const seekFromClientX = useCallback(
    (clientX: number) => {
      const el = innerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = clientX - rect.left;
      onYearChange(Math.round(xToYear(x, width)));
    },
    [onYearChange, width],
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      onYearChange(stepYear(year, -1));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      onYearChange(stepYear(year, 1));
    } else if (e.key === "Home") {
      e.preventDefault();
      onYearChange(minYear());
    } else if (e.key === "End") {
      e.preventDefault();
      onYearChange(maxYear());
    }
  };

  const pointerX = yearToX(year, width);
  const brushX0 =
    brushFrom != null ? yearToX(brushFrom, width) : null;
  const brushX1 = brushTo != null ? yearToX(brushTo, width) : null;

  return (
    <div className="w-full">
      <div
        className="relative h-36 w-full rounded-xl border border-white/10 bg-[#0f0e0c]"
        style={{ width }}
      >
      <div
        ref={(el) => {
          innerRef.current = el;
          registerRef?.(el);
        }}
        role="slider"
        tabIndex={0}
        aria-valuemin={minYear()}
        aria-valuemax={maxYear()}
        aria-valuenow={year}
        aria-valuetext={formatAstronomicalYear(year)}
        aria-label="Human history timeline overview"
        className="absolute inset-0 cursor-crosshair focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9b59a]"
        onKeyDown={onKeyDown}
        onClick={(e) => seekFromClientX(e.clientX)}
      >
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden
        >
          <line x1={0} y1={100} x2={width} y2={100} stroke="rgba(255,255,255,0.15)" />
          {layout.breaks.map((br) => (
            <g key={br.x0}>
              <rect
                x={br.x0}
                y={88}
                width={BREAK_WIDTH_PX}
                height={24}
                fill="#1c1915"
              />
              <line
                x1={br.x0 + BREAK_WIDTH_PX / 2}
                y1={92}
                x2={br.x0 + BREAK_WIDTH_PX / 2}
                y2={108}
                stroke="rgba(201,181,154,0.5)"
                strokeDasharray="2 2"
              />
            </g>
          ))}
          {brushX0 != null && brushX1 != null && (
            <rect
              x={Math.min(brushX0, brushX1)}
              y={72}
              width={Math.abs(brushX1 - brushX0)}
              height={56}
              fill="rgba(201,181,154,0.12)"
              stroke="rgba(201,181,154,0.5)"
            />
          )}
          <line
            x1={pointerX}
            y1={70}
            x2={pointerX}
            y2={120}
            stroke="#f3efe8"
            strokeWidth={2}
          />
        </svg>
        <div className="pointer-events-none absolute bottom-1 left-2 right-2 flex justify-between text-[10px] text-[#8a8278]">
          <span>7 Ma</span>
          <span>{formatYearShort(year)}</span>
          <span>2026</span>
        </div>
      </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-8 z-10 h-10">
          {markers.map((m) => {
            if (m.type === "cluster") {
              return (
                <button
                  key={`c-${m.x}-${m.count}`}
                  type="button"
                  style={{ left: m.x }}
                  className="pointer-events-auto absolute top-3 -translate-x-1/2 rounded-full bg-[#c9b59a] px-1.5 py-0.5 text-[10px] text-[#141311] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9b59a]"
                  onClick={(e) => {
                    e.stopPropagation();
                    onYearChange(Math.round((m.yearStart + m.yearEnd) / 2));
                  }}
                >
                  +{m.count}
                </button>
              );
            }
            const label = labelPositions.get(m.event.id);
            return (
                <button
                  key={m.event.id}
                  type="button"
                  data-event-dot={m.event.id}
                  aria-label={m.event.title}
                  title={m.event.title}
                  style={{
                    left: m.x,
                    top: 8 + (label?.y ?? 0),
                  }}
                  className="pointer-events-auto absolute -translate-x-1/2 rounded-full border border-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9b59a]"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectEvent(m.event.id);
                  onYearChange(m.event.start);
                }}
              >
                <span
                  className="block h-3 w-3 rounded-full"
                  style={{ background: CATEGORY_COLORS[m.event.category] }}
                />
              </button>
            );
          })}
        </div>
      </div>
      {onBrushChange && (
        <BrushControl
          width={width}
          onBrushChange={onBrushChange}
        />
      )}
    </div>
  );
}

function BrushControl({
  width,
  onBrushChange,
}: {
  width: number;
  onBrushChange: (from: number | null, to: number | null) => void;
}) {
  const dragRef = useRef<{ active: boolean; startX: number } | null>(null);
  return (
    <div
      className="mt-2 h-6 rounded-md border border-dashed border-white/10 text-center text-xs text-[#8a8278]"
      onPointerDown={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        dragRef.current = { active: true, startX: e.clientX - rect.left };
      }}
      onPointerUp={(e) => {
        if (!dragRef.current?.active) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const endX = e.clientX - rect.left;
        const from = Math.round(xToYear(Math.min(dragRef.current.startX, endX), width));
        const to = Math.round(xToYear(Math.max(dragRef.current.startX, endX), width));
        dragRef.current = null;
        onBrushChange(from, to);
      }}
    >
      Drag here to set a detail range (brush)
    </div>
  );
}