"use client";

import { useRef } from "react";
import { buildDrawTimeline, gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import type { EraMeta } from "@/lib/chronicle";
import { EraVectors } from "./era-vectors";

export function EraChapter({
  era,
  firstYear,
  count,
}: {
  era: EraMeta;
  firstYear: number;
  count: number;
}) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      const svg = q("svg")[0];
      if (prefersReducedMotion()) {
        q<SVGGeometryElement>("[data-draw]").forEach((n) => (n.style.strokeDashoffset = "0"));
        return;
      }
      buildDrawTimeline(svg, {
        trigger: el,
        start: "top 20%",
        end: "bottom bottom",
      });

      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6 },
        defaults: { ease: "none" },
      });
      tl.fromTo(q("[data-bg]"), { scale: 1.35 }, { scale: 1.02, duration: 1 }, 0)
        .fromTo(q("[data-kicker]"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.12 }, 0.02)
        .fromTo(
          q("[data-title] > span"),
          { yPercent: 110 },
          { yPercent: 0, duration: 0.16, stagger: 0.04 },
          0.05,
        )
        .fromTo(q("[data-meta]"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.14, stagger: 0.05 }, 0.2)
        .to(q("[data-content]"), { opacity: 0, y: -60, duration: 0.15 }, 0.85)
        .to(q("[data-veil]"), { opacity: 1, duration: 0.15 }, 0.85);
    },
    { scope: root },
  );

  const letters = era.label.split(" ");

  return (
    <section
      ref={root}
      id={era.key}
      data-anchor="chapter"
      data-year={Math.min(era.start, firstYear)}
      data-era={era.key}
      aria-label={`${era.kicker}: ${era.label}`}
      className="relative h-[250svh]"
      style={{ color: era.accent }}
    >
      <div className="sticky top-0 h-svh w-full overflow-hidden" style={{ background: era.bg }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          data-bg
          src={era.image}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-80 will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/20 to-black/80" />
        <EraVectors
          era={era.key}
          className="absolute inset-0 h-full w-full opacity-70 mix-blend-screen"
        />

        <div
          data-content
          className="relative z-10 flex h-full flex-col justify-end px-6 pb-[12svh] md:px-16"
        >
          <p
            data-kicker
            className="mb-4 font-mono text-xs uppercase tracking-[0.4em]"
          >
            {era.kicker} · {count} moments
          </p>
          <h2 className="font-serif text-[clamp(3.5rem,13vw,12rem)] font-light leading-[0.9] tracking-[-0.035em] text-white">
            {letters.map((w) => (
              <span
                key={w}
                data-title
                className="mr-[0.2em] inline-block overflow-hidden pb-[0.1em] align-bottom"
              >
                <span className="inline-block">{w}</span>
              </span>
            ))}
          </h2>
          <p data-meta className="mt-6 font-mono text-sm uppercase tracking-[0.25em] text-white/70">
            {era.span}
          </p>
          <p data-meta className="mt-3 max-w-2xl font-serif text-2xl italic text-white/90 md:text-3xl">
            {era.tagline}
          </p>
        </div>
        <div
          data-veil
          className="pointer-events-none absolute inset-0 z-20 opacity-0"
          style={{ background: era.bg }}
        />
      </div>
    </section>
  );
}
