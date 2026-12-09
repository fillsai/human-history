"use client";

import { useCallback, useMemo, useRef } from "react";
import { CATEGORY_COLORS, CATEGORY_LABELS } from "@/lib/categories";
import { formatYearShort } from "@/lib/format-year";
import { layoutMarkers } from "@/lib/marker-layout";
import type { TimelineEvent } from "@/lib/schema";
import { formatAstronomicalYear } from "@/lib/format-year";
import {
  buildScaleLayout,
  maxYear,
  minYear,
  stepYear,
  xToYear,
  yearToX,
} from "@/lib/time-scale";

const BAND = ["#3a2e24", "#2c3330", "#2a3140", "#3a2a2e", "#343028", "#2e2a24"];

type OverviewStripProps = {
  width: number;
  year: number;
  events: TimelineEvent[];
  categoryFilter?: string | null;
  brushFrom?: number | null;
  brushTo?: number | null;
  onYearChange: (year: number) => void;
  onAxisSeek?: (year: number) => void;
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
  onAxisSeek,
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
    () => layoutMarkers(filtered, width, 16),
    [filtered, width],
  );

  const seekFromClientX = useCallback(
    (clientX: number) => {
      const el = innerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = clientX - rect.left;
      (onAxisSeek ?? onYearChange)(Math.round(xToYear(x, width)));
    },
    [onAxisSeek, onYearChange, width],
  );

  const seekYear = onAxisSeek ?? onYearChange;

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      seekYear(stepYear(year, -1));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      seekYear(stepYear(year, 1));
    } else if (e.key === "Home") {
      e.preventDefault();
      seekYear(minYear());
    } else if (e.key === "End") {
      e.preventDefault();
      seekYear(maxYear());
    }
  };

  const pointerX = yearToX(year, width);
  const brushX0 = brushFrom != null ? yearToX(brushFrom, width) : null;
  const brushX1 = brushTo != null ? yearToX(brushTo, width) : null;
  const ticks = layout.segments.map((seg, i) => ({
    x: seg.x0 + 6,
    label: i === 0 ? "7 Ma" : formatYearShort(seg.yearStart),
  }));

  return (
    <div className="w-full">
      <div className="mb-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] tracking-wide text-[#a3988c]">
        {(Object.keys(CATEGORY_COLORS) as (keyof typeof CATEGORY_COLORS)[]).map(
          (key) => (
            <span key={key} className="inline-flex items-center gap-1.5">
              <span
                className="h-2 w-2 rounded-full"
                style={{ background: CATEGORY_COLORS[key] }}
              />
              {CATEGORY_LABELS[key]}
            </span>
          ),
        )}
      </div>
      <div
        className="relative h-52 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#100e0c] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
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
          onClick={(e) => {
          if ((e.target as HTMLElement).closest("button")) return;
          seekFromClientX(e.clientX);
        }}
        >
          <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
            {layout.segments.map((seg, i) => (
              <rect
                key={seg.index}
                x={seg.x0}
                y={0}
                width={seg.x1 - seg.x0}
                height={208}
                fill={BAND[i % BAND.length]}
                opacity={0.55}
              />
            ))}
            {layout.breaks.map((br) => (
              <g key={br.x0}>
                <rect x={br.x0} y={0} width={br.x1 - br.x0} height={208} fill="#0b0a09" />
                <text
                  x={(br.x0 + br.x1) / 2}
                  y={28}
                  textAnchor="middle"
                  fill="#c9b59a"
                  fontSize={9}
                >
                  ‖
                </text>
              </g>
            ))}
            <line
              x1={12}
              y1={118}
              x2={width - 12}
              y2={118}
              stroke="rgba(243,239,232,0.28)"
              strokeWidth={1}
            />
            {brushX0 != null && brushX1 != null && (
              <rect
                x={Math.min(brushX0, brushX1)}
                y={78}
                width={Math.max(2, Math.abs(brushX1 - brushX0))}
                height={80}
                fill="rgba(201,181,154,0.16)"
                stroke="rgba(201,181,154,0.7)"
              />
            )}
            <line
              x1={pointerX}
              y1={36}
              x2={pointerX}
              y2={168}
              stroke="#f3efe8"
              strokeWidth={1.5}
            />
            <circle cx={pointerX} cy={118} r={5} fill="#f3efe8" />
          </svg>

          <div
            className="pointer-events-none absolute top-3 z-20 -translate-x-1/2 rounded-full border border-white/15 bg-[#1a1714]/90 px-3 py-1 font-serif text-sm text-[#f3efe8] shadow-lg"
            style={{ left: Math.min(width - 72, Math.max(72, pointerX)) }}
          >
            {formatYearShort(year)}
          </div>

          {ticks.map((tick) => (
            <span
              key={tick.label + tick.x}
              className="pointer-events-none absolute bottom-3 text-[10px] uppercase tracking-[0.14em] text-[#c9b59a]"
              style={{ left: tick.x }}
            >
              {tick.label}
            </span>
          ))}
          {markers.map((m) => {
            if (m.type === "cluster") {
              return (
                <button
                  key={`c-${m.x}-${m.count}`}
                  type="button"
                  style={{ left: m.x, top: 106 }}
                  className="absolute z-10 -translate-x-1/2 rounded-full border border-[#c9b59a]/40 bg-[#1c1915] px-1.5 py-0.5 text-[10px] tabular-nums text-[#f3efe8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9b59a]"
                  onClick={(e) => {
                    e.stopPropagation();
                    const top = [...m.events].sort(
                      (a, b) => b.importance - a.importance,
                    )[0];
                    if (top) onSelectEvent(top.id);
                    onYearChange(Math.round((m.yearStart + m.yearEnd) / 2));
                  }}
                >
                  {m.count}
                </button>
              );
            }
            const size = 6 + m.event.importance * 1.6;
            return (
              <button
                key={m.event.id}
                type="button"
                data-event-dot={m.event.id}
                aria-label={m.event.title}
                title={m.event.title}
                style={{ left: m.x, top: 118 - size / 2, width: size, height: size }}
                className="absolute z-10 -translate-x-1/2 rounded-full ring-2 ring-[#100e0c] focus-visible:outline-none focus-visible:ring-[#c9b59a]"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectEvent(m.event.id);
                  onYearChange(m.event.start);
                }}
              >
                <span
                  className="block h-full w-full rounded-full"
                  style={{ background: CATEGORY_COLORS[m.event.category] }}
                />
              </button>
            );
          })}
        </div>
        {onBrushChange && (
          <BrushControl width={width} onBrushChange={onBrushChange} />
        )}
      </div>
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
      className="absolute inset-x-6 top-[7.1rem] z-30 h-1.5 cursor-ew-resize rounded-full bg-white/10"
      aria-label="Drag to magnify a span"
      onPointerDown={(e) => {
        e.stopPropagation();
        const rect = e.currentTarget.getBoundingClientRect();
        dragRef.current = { active: true, startX: e.clientX - rect.left };
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerUp={(e) => {
        if (!dragRef.current?.active) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const endX = e.clientX - rect.left;
        const scale = width / rect.width;
        const from = Math.round(
          xToYear(Math.min(dragRef.current.startX, endX) * scale, width),
        );
        const to = Math.round(
          xToYear(Math.max(dragRef.current.startX, endX) * scale, width),
        );
        dragRef.current = null;
        if (Math.abs(to - from) > 0) onBrushChange(from, to);
      }}
    />
  );
}
