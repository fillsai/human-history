"use client";

import { useEffect, useRef } from "react";
import { select } from "d3-selection";
import { zoom, zoomIdentity, type ZoomTransform } from "d3-zoom";
import { CATEGORY_COLORS } from "@/lib/categories";
import type { TimelineEvent } from "@/lib/schema";
import { xToYear, yearToX } from "@/lib/time-scale";

type DetailLaneProps = {
  width: number;
  height?: number;
  year: number;
  from?: number | null;
  to?: number | null;
  events: TimelineEvent[];
  onYearChange: (year: number) => void;
};

export function DetailLane({
  width,
  height = 120,
  year,
  from,
  to,
  events,
  onYearChange,
}: DetailLaneProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const gRef = useRef<SVGGElement>(null);

  const windowEvents = events.filter((e) => {
    if (from == null || to == null) return true;
    const end = e.end ?? e.start;
    return end >= from && e.start <= to;
  });

  useEffect(() => {
    const svg = svgRef.current;
    const g = gRef.current;
    if (!svg || !g) return;

    const sel = select(svg);
    const zoomed = (event: { transform: ZoomTransform }) => {
      const t = event.transform;
      select(g).attr("transform", t.toString());
      const centerX = (width / 2 - t.x) / t.k;
      onYearChange(Math.round(xToYear(centerX, width)));
    };

    const z = zoom<SVGSVGElement, unknown>()
      .scaleExtent([1, 12])
      .on("zoom", zoomed);

    sel.call(z);
    sel.on("dblclick.zoom", () => {
      z.transform(sel, zoomIdentity);
    });

    return () => {
      sel.on(".zoom", null);
    };
  }, [onYearChange, width]);

  const useCanvas = windowEvents.length > 200;

  return (
    <div className="rounded-xl border border-white/10 bg-[#0f0e0c] p-2">
      <p className="mb-2 text-xs text-[#8a8278]">
        Detail lane — scroll/pinch to zoom, drag to scrub
        {useCanvas ? " (canvas markers)" : ""}
      </p>
      {useCanvas ? (
        <CanvasMarks
          width={width}
          height={height}
          events={windowEvents}
          selectedYear={year}
        />
      ) : (
        <svg ref={svgRef} width={width} height={height} className="touch-pan-y">
          <g ref={gRef}>
            <line
              x1={0}
              y1={height / 2}
              x2={width}
              y2={height / 2}
              stroke="rgba(255,255,255,0.12)"
            />
            {windowEvents.map((event) => {
              const x = yearToX(event.start, width);
              return (
                <circle
                  key={event.id}
                  cx={x}
                  cy={height / 2}
                  r={event.start === year ? 5 : 3}
                  fill={CATEGORY_COLORS[event.category]}
                />
              );
            })}
            <line
              x1={yearToX(year, width)}
              y1={8}
              x2={yearToX(year, width)}
              y2={height - 8}
              stroke="#f3efe8"
            />
          </g>
        </svg>
      )}
    </div>
  );
}

function CanvasMarks({
  width,
  height,
  events,
  selectedYear,
}: {
  width: number;
  height: number;
  events: TimelineEvent[];
  selectedYear: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);
    for (const event of events) {
      const x = yearToX(event.start, width);
      ctx.fillStyle = CATEGORY_COLORS[event.category];
      ctx.beginPath();
      ctx.arc(x, height / 2, event.start === selectedYear ? 5 : 3, 0, Math.PI * 2);
      ctx.fill();
    }
    const sx = yearToX(selectedYear, width);
    ctx.strokeStyle = "#f3efe8";
    ctx.beginPath();
    ctx.moveTo(sx, 0);
    ctx.lineTo(sx, height);
    ctx.stroke();
  }, [events, height, selectedYear, width]);
  return (
    <canvas
      ref={ref}
      width={width}
      height={height}
      className="w-full"
      aria-hidden
    />
  );
}