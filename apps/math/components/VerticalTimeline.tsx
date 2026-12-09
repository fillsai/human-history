"use client";

import { useMemo } from "react";
import { ERAS, STRAND_BY_KEY, formatYear } from "@/content/meta";
import { VERTICAL, computeVertical, verticalPpy } from "@/lib/layout";
import type { TopicMeta } from "@/lib/meta";
import type { TopicState } from "@/lib/chain";
import { createTimeScale, rulerTicks, scaleNote } from "@/lib/timescale";

export interface VerticalTimelineProps {
  topics: TopicMeta[];
  visible: (t: TopicMeta) => boolean;
  stateOf: (t: TopicMeta) => TopicState;
  selected: string | null;
  up: Set<string>;
  down: Set<string>;
  onSelect: (id: string) => void;
  cursorYear: number | null;
}

/**
 * Mobile map: a true-year vertical spine. The dot for every topic sits at y = scale(year); the card is
 * hung off the spine and is pushed down only when two cards would collide, with a leader line back
 * to the dot. Era heights come from a vertical scale built with the same piecewise function as the map.
 */
export function VerticalTimeline({ topics, visible, stateOf, selected, up, down, onSelect, cursorYear }: VerticalTimelineProps) {
  const scale = useMemo(() => createTimeScale(verticalPpy(topics), 0), [topics]);
  const ticks = useMemo(() => rulerTicks(scale, 12, 56), [scale]);
  const { items, height } = useMemo(() => computeVertical(topics, scale), [topics, scale]);
  const byId = useMemo(() => Object.fromEntries(topics.map((t) => [t.id, t])), [topics]);
  const hasSel = selected !== null;
  const X = VERTICAL.spineX;
  const cardLeft = X + 22;

  return (
    <div className="relative" style={{ height }} data-testid="topic-list" data-vertical="1">
      {/* era bands, spine and ticks */}
      {scale.segments.map((s, i) => {
        const era = ERAS[i];
        return (
          <div
            key={s.key}
            aria-hidden="true"
            data-vera={s.key}
            data-y0={(VERTICAL.top + s.x0).toFixed(2)}
            className="absolute inset-x-0 border-t border-dashed border-line"
            style={{ top: VERTICAL.top + s.x0, height: s.x1 - s.x0, background: i % 2 ? "rgba(36,58,107,0.10)" : undefined }}
          >
            <span className="absolute right-1 top-1 max-w-[60%] text-right font-mono text-[0.62rem] leading-tight text-faint">
              {era.name}
              <br />
              scale: {scaleNote(s)}
            </span>
          </div>
        );
      })}
      <div aria-hidden="true" className="absolute w-[2px] bg-[#31508f]" style={{ left: X - 1, top: VERTICAL.top, height: scale.width }} />
      <svg className="pointer-events-none absolute left-0 top-0" width="100%" height={height} aria-hidden="true">
        {ticks.map((t) => (
          <g key={t.year} data-vtick={t.year} data-y={(VERTICAL.top + t.x).toFixed(2)}>
            <line x1={X - (t.scaleBreak ? 9 : t.major ? 6 : 3)} x2={X + (t.scaleBreak ? 9 : t.major ? 6 : 3)} y1={VERTICAL.top + t.x} y2={VERTICAL.top + t.x} stroke={t.scaleBreak ? "#ffc857" : "#5b7ac2"} strokeWidth={t.scaleBreak ? 2 : 1} />
            {t.label && (
              <text x={X - 12} y={VERTICAL.top + t.x + 3.5} textAnchor="end" fontSize={9.5} fill="#a9b8dc" fontFamily="var(--font-mono)">
                {t.label}
              </text>
            )}
          </g>
        ))}
        {items.map((it) => {
          const t = byId[it.id];
          if (!visible(t)) return null;
          const cy = it.cardY + VERTICAL.cardH / 2;
          return <path key={it.id} d={`M${X} ${it.dotY} C${X + 14} ${it.dotY} ${cardLeft - 14} ${cy} ${cardLeft} ${cy}`} fill="none" stroke={STRAND_BY_KEY[t.strand].color} strokeOpacity={0.45} />;
        })}
        {cursorYear !== null && (
          <line x1={0} x2="100%" y1={VERTICAL.top + scale.xOf(cursorYear)} y2={VERTICAL.top + scale.xOf(cursorYear)} stroke="#5ad1ff" strokeDasharray="5 4" data-testid="vcursor" />
        )}
      </svg>

      {items.map((it) => {
        const t = byId[it.id];
        if (!visible(t)) return null;
        const st = stateOf(t);
        const color = STRAND_BY_KEY[t.strand].color;
        const inChain = it.id === selected || up.has(it.id) || down.has(it.id);
        const dim = hasSel && !inChain;
        return (
          <div key={it.id} style={{ opacity: dim ? 0.4 : 1 }}>
            <span
              aria-hidden="true"
              data-vdot={t.id}
              data-year={t.year}
              data-y={it.dotY.toFixed(2)}
              className="absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 text-[0.55rem] text-ink"
              style={{
                left: X,
                top: it.dotY,
                width: t.status === "available" ? 14 : 10,
                height: t.status === "available" ? 14 : 10,
                borderColor: color,
                background: st === "done" ? color : "#070d1c",
                borderStyle: st === "planned" ? "dashed" : "solid",
              }}
            />
            <button
              type="button"
              data-vcard={t.id}
              data-state={st}
              aria-pressed={selected === t.id}
              onClick={() => onSelect(t.id)}
              className={`card absolute right-0 flex items-center gap-2 overflow-hidden px-3 text-left hover:border-cyan ${
                it.id === selected ? "!border-amber" : up.has(it.id) ? "!border-amber/60" : down.has(it.id) ? "!border-cyan/60" : ""
              }`}
              style={{ top: it.cardY, left: cardLeft, height: VERTICAL.cardH }}
            >
              <span className="min-w-0 grow">
                <span className="block truncate font-display text-[0.95rem] font-semibold leading-tight">{t.title}</span>
                <span className="block truncate font-mono text-[0.66rem] text-faint">
                  {formatYear(t.year)} · {STRAND_BY_KEY[t.strand].short} ·{" "}
                  {st === "done" ? "complete" : st === "ready" ? "ready" : st === "planned" ? "planned" : "lesson"}
                </span>
              </span>
              {st === "ready" && <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-amber" />}
            </button>
          </div>
        );
      })}
    </div>
  );
}
