"use client";

import { useEffect, useMemo, useRef } from "react";
import { select } from "d3-selection";
import { zoom, zoomIdentity, type ZoomTransform } from "d3-zoom";
import { CATEGORY_COLORS } from "@/lib/categories";
import { formatYearShort } from "@/lib/format-year";
import type { TimelineEvent } from "@/lib/schema";
import { buildScaleLayout } from "@/lib/time-scale";

type DetailLaneProps = {
  width: number;
  height?: number;
  year: number;
  from?: number | null;
  to?: number | null;
  events: TimelineEvent[];
  onYearChange: (year: number) => void;
};

function spanForYear(year: number, from?: number | null, to?: number | null) {
  if (from != null && to != null && to > from) return { from, to };
  const layout = buildScaleLayout(1000);
  const seg =
    layout.segments.find(
      (s, i) =>
        year >= s.yearStart &&
        (i === layout.segments.length - 1 ? year <= s.yearEnd : year < s.yearEnd),
    ) ?? layout.segments[0];
  return { from: seg.yearStart, to: seg.yearEnd };
}

function xInSpan(year: number, from: number, to: number, width: number) {
  const t = (year - from) / (to - from || 1);
  return Math.min(width - 8, Math.max(8, t * width));
}

export function DetailLane({
  width,
  height = 168,
  year,
  from,
  to,
  events,
  onYearChange,
}: DetailLaneProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const gRef = useRef<SVGGElement>(null);
  const span = spanForYear(year, from, to);

  const windowEvents = useMemo(
    () =>
      events.filter((e) => {
        const end = e.end ?? e.start;
        return end >= span.from && e.start <= span.to;
      }),
    [events, span.from, span.to],
  );

  useEffect(() => {
    const svg = svgRef.current;
    const g = gRef.current;
    if (!svg || !g) return;

    const sel = select(svg);
    const zoomed = (event: { transform: ZoomTransform }) => {
      select(g).attr("transform", event.transform.toString());
    };

    const z = zoom<SVGSVGElement, unknown>()
      .scaleExtent([1, 8])
      .on("zoom", zoomed);

    sel.call(z);
    sel.on("dblclick.zoom", () => {
      z.transform(sel, zoomIdentity);
    });

    return () => {
      sel.on(".zoom", null);
    };
  }, [width]);

  const useCanvas = windowEvents.length > 200;

  return (
    <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-[#100e0c]">
      <div className="flex items-baseline justify-between gap-4 border-b border-white/10 px-4 py-3">
        <div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#8a8278]">
            This stretch
          </p>
          <p className="font-serif text-lg text-[#f3efe8]">
            {formatYearShort(span.from)} — {formatYearShort(span.to)}
          </p>
        </div>
        <p className="hidden text-xs text-[#8a8278] sm:block">
          {windowEvents.length} moments · scroll to zoom
        </p>
      </div>
      {useCanvas ? (
        <CanvasMarks
          width={width}
          height={height}
          events={windowEvents}
          span={span}
          selectedYear={year}
        />
      ) : (
        <svg
          ref={svgRef}
          width={width}
          height={height}
          className="touch-pan-y"
          role="img"
          aria-label="Magnified timeline for the current stretch"
        >
          <g ref={gRef}>
            <line
              x1={16}
              y1={height - 48}
              x2={width - 16}
              y2={height - 48}
              stroke="rgba(243,239,232,0.2)"
            />
            {windowEvents.map((event) => {
              const x = xInSpan(event.start, span.from, span.to, width);
              const r = 3 + event.importance * 0.7;
              return (
                <circle
                  key={event.id}
                  cx={x}
                  cy={height - 48}
                  r={r}
                  fill={CATEGORY_COLORS[event.category]}
                  opacity={0.95}
                />
              );
            })}
            <line
              x1={xInSpan(year, span.from, span.to, width)}
              y1={16}
              x2={xInSpan(year, span.from, span.to, width)}
              y2={height - 20}
              stroke="#f3efe8"
              strokeWidth={1.25}
            />
          </g>
        </svg>
      )}
      <Scrub
        width={width}
        span={span}
        onYearChange={onYearChange}
      />
    </div>
  );
}

function Scrub({
  width,
  span,
  onYearChange,
}: {
  width: number;
  span: { from: number; to: number };
  onYearChange: (year: number) => void;
}) {
  return (
    <div
      className="h-8 cursor-ew-resize border-t border-white/10"
      onPointerDown={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const t = (e.clientX - rect.left) / rect.width;
        const y = Math.round(span.from + t * (span.to - span.from));
        onYearChange(y);
      }}
      aria-hidden
      style={{ width }}
    />
  );
}

function CanvasMarks({
  width,
  height,
  events,
  span,
  selectedYear,
}: {
  width: number;
  height: number;
  events: TimelineEvent[];
  span: { from: number; to: number };
  selectedYear: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);
    const y = height - 48;
    ctx.strokeStyle = "rgba(243,239,232,0.2)";
    ctx.beginPath();
    ctx.moveTo(16, y);
    ctx.lineTo(width - 16, y);
    ctx.stroke();
    for (const event of events) {
      const x = xInSpan(event.start, span.from, span.to, width);
      ctx.fillStyle = CATEGORY_COLORS[event.category];
      ctx.beginPath();
      ctx.arc(x, y, 3 + event.importance * 0.6, 0, Math.PI * 2);
      ctx.fill();
    }
    const sx = xInSpan(selectedYear, span.from, span.to, width);
    ctx.strokeStyle = "#f3efe8";
    ctx.beginPath();
    ctx.moveTo(sx, 12);
    ctx.lineTo(sx, height - 16);
    ctx.stroke();
  }, [events, height, selectedYear, span.from, span.to, width]);
  return (
    <canvas ref={ref} width={width} height={height} className="block" aria-hidden />
  );
}
