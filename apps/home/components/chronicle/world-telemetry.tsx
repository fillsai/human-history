"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import {
  formatPopulation,
  POPULATION_POINTS,
  populationAt,
  type EraMeta,
} from "@/lib/chronicle";
import type { ContextSlice } from "@/lib/schema";

const REGIONS: { key: keyof ContextSlice; label: string }[] = [
  { key: "africa", label: "Africa" },
  { key: "asia", label: "Asia" },
  { key: "americas", label: "Americas" },
  { key: "europe", label: "Europe" },
  { key: "middleEast", label: "Middle East" },
  { key: "oceania", label: "Oceania" },
];

const CW = 640;
const CH = 220;
const MIN_Y = -10000;
const MAX_Y = 2026;
const MAX_LOG = Math.log(9e9);
const MIN_LOG = Math.log(3e6);
const px = (y: number) => ((y - MIN_Y) / (MAX_Y - MIN_Y)) * CW;
const py = (p: number) => CH - ((Math.log(p) - MIN_LOG) / (MAX_LOG - MIN_LOG)) * CH;

export function WorldTelemetry({
  era,
  context,
}: {
  era: EraMeta;
  context: ContextSlice | undefined;
}) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      const path = q<SVGPathElement>("[data-curve]")[0];
      const len = path.getTotalLength();
      path.style.strokeDasharray = `${len}`;
      path.style.strokeDashoffset = prefersReducedMotion() ? "0" : `${len}`;
      if (prefersReducedMotion()) return;
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 75%", end: "center 45%", scrub: 0.6 },
      });
      gsap.from(q("[data-reveal]"), {
        opacity: 0,
        y: 36,
        stagger: 0.07,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 70%" },
      });
    },
    { scope: root },
  );

  if (!context) return null;

  const endYear = Math.min(era.end, MAX_Y);
  const pop = populationAt(endYear);
  const curve = POPULATION_POINTS.map(
    (p, i) => `${i ? "L" : "M"}${px(p.year).toFixed(1)} ${py(p.people).toFixed(1)}`,
  ).join("");
  const dotX = px(Math.max(MIN_Y, endYear));
  const dotY = pop ? py(pop) : CH;

  return (
    <section
      ref={root}
      aria-label={`The world during ${era.label}`}
      className="relative px-5 py-24 text-white md:px-16 md:py-36"
      style={{ background: era.bg }}
    >
      <div className="mx-auto max-w-6xl">
        <p
          data-reveal
          className="font-mono text-[11px] uppercase tracking-[0.35em]"
          style={{ color: era.accent }}
        >
          World context · {era.label}
        </p>
        <div className="mt-6 grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h3
              data-reveal
              className="font-serif text-4xl font-light leading-[1.05] tracking-[-0.02em] md:text-6xl"
            >
              {pop ? (
                <>
                  <span style={{ color: era.accent }}>{formatPopulation(pop)}</span> people shared the planet by {era.end > 0 ? `${era.end} CE` : `${Math.abs(era.end)} BCE`}.
                </>
              ) : (
                <>A world of small, scattered bands.</>
              )}
            </h3>
            <p data-reveal className="mt-5 max-w-xl text-lg text-white/70">
              {context.population}
            </p>
            <svg
              data-reveal
              viewBox={`0 0 ${CW} ${CH + 24}`}
              className="mt-8 w-full max-w-xl overflow-visible"
              role="img"
              aria-label="Approximate world population from 10,000 BCE to today on a logarithmic scale"
            >
              <g stroke="currentColor" opacity={0.15} style={{ color: "#fff" }}>
                {[1e7, 1e8, 1e9].map((v) => (
                  <line key={v} x1={0} x2={CW} y1={py(v)} y2={py(v)} />
                ))}
              </g>
              <path
                data-curve
                d={curve}
                fill="none"
                stroke={era.accent}
                strokeWidth={3}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx={dotX} cy={dotY} r={7} fill={era.accent} />
              <circle cx={dotX} cy={dotY} r={16} fill="none" stroke={era.accent} opacity={0.4} />
              <text x={0} y={CH + 20} fill="#fff" opacity={0.45} fontSize={11} fontFamily="monospace">
                10,000 BCE
              </text>
              <text x={CW} y={CH + 20} fill="#fff" opacity={0.45} fontSize={11} fontFamily="monospace" textAnchor="end">
                today (log scale, approximate)
              </text>
            </svg>
          </div>

          <div>
            <div data-reveal className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
              <p className="text-[10px] uppercase tracking-[0.25em] text-white/50">Climate</p>
              <p className="mt-2 font-serif text-xl text-white/90">{context.climate}</p>
            </div>
            <dl className="mt-4 grid gap-3 sm:grid-cols-2">
              {REGIONS.map((r) => (
                <div
                  key={r.key}
                  data-reveal
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <dt className="font-mono text-[10px] uppercase tracking-[0.25em]" style={{ color: era.accent }}>
                    {r.label}
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-white/75">
                    {context[r.key] as string}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
