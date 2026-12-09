"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { formatEventDate, REGION_LABEL, type EraMeta } from "@/lib/chronicle";
import { CATEGORY_LABELS } from "@/lib/categories";
import { useChronicle } from "@/lib/chronicle-store";
import type { TimelineEvent } from "@/lib/schema";

function bigYear(e: TimelineEvent): string {
  const y = e.start;
  const ago = 2026 - y;
  if (ago >= 1_000_000) return `${(ago / 1_000_000).toFixed(1)} Ma`;
  if (y < -10000) return `${Math.round(ago / 1000).toLocaleString()} ka`;
  if (y <= 0) return `${1 - y}`;
  return `${y}`;
}
function yearSuffix(e: TimelineEvent): string {
  const y = e.start;
  if (y < -10000) return "years ago";
  if (y <= 0) return "BCE";
  return "CE";
}

export function StickyStoryStage({
  event,
  era,
  index,
}: {
  event: TimelineEvent;
  era: EraMeta;
  index: number;
}) {
  const root = useRef<HTMLElement>(null);
  const openDossier = useChronicle((s) => s.openDossier);
  const left = index % 2 === 0;

  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      const q = gsap.utils.selector(el);
      const frame = q("[data-frame]")[0];

      gsap.fromTo(
        frame,
        { clipPath: "inset(14% 9% 14% 9% round 36px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 0px)",
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "top top", scrub: 0.5 },
        },
      );

      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6 },
        defaults: { ease: "none" },
      });
      tl.fromTo(q("[data-img]"), { scale: 1.3, xPercent: left ? 2 : -2 }, { scale: 1.08, xPercent: left ? -2 : 2, duration: 1 }, 0)
        .fromTo(q("[data-numeral]"), { opacity: 0, yPercent: 14 }, { opacity: 1, yPercent: 0, duration: 0.2 }, 0)
        .fromTo(q("[data-ring]"), { opacity: 0, scale: 0.7, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.3 }, 0.02)
        .fromTo(
          q("[data-item]"),
          { opacity: 0, y: 46 },
          { opacity: 1, y: 0, duration: 0.14, stagger: 0.07 },
          0.08,
        )
        .to(q("[data-card]"), { opacity: 0, y: -50, duration: 0.12 }, 0.88)
        .to(q("[data-numeral]"), { opacity: 0, duration: 0.1 }, 0.9);

      // vector annotation draw
      const draws = q<SVGGeometryElement>("[data-draw]");
      draws.forEach((p) => {
        const len = p.getTotalLength();
        p.style.strokeDasharray = `${len}`;
        p.style.strokeDashoffset = `${len}`;
      });
      gsap.to(draws, {
        strokeDashoffset: 0,
        stagger: 0.1,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "70% bottom", scrub: 0.6 },
      });
    },
    { scope: root },
  );

  const fp = event.image.focalPoint ?? "50% 40%";

  return (
    <section
      ref={root}
      id={`m-${event.id}`}
      data-anchor="stage"
      data-year={event.start}
      data-era={era.key}
      data-id={event.id}
      aria-label={event.title}
      className="relative h-[260svh]"
      style={{ background: era.bg, color: era.accent }}
    >
      <div className="sticky top-0 h-svh w-full overflow-hidden">
        <div data-frame className="absolute inset-0 overflow-hidden bg-black">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            data-img
            src={event.image.src}
            alt={event.image.alt}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover will-change-transform"
            style={{ objectPosition: fp }}
          />
          <div
            className={`absolute inset-0 ${
              left
                ? "bg-gradient-to-r from-black/85 via-black/35 to-black/10"
                : "bg-gradient-to-l from-black/85 via-black/35 to-black/10"
            } max-md:bg-gradient-to-t max-md:from-black/90 max-md:via-black/40 max-md:to-black/10`}
          />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />

          <div
            aria-hidden="true"
            data-numeral
            className={`pointer-events-none absolute top-[9%] hidden select-none font-serif leading-none md:block ${
              left ? "right-[5%] text-right" : "left-[5%]"
            }`}
          >
            <div
              className="text-[clamp(5rem,12vw,12rem)] font-light tracking-[-0.05em]"
              style={{ WebkitTextStroke: `1.5px ${era.accent}`, color: "transparent" }}
            >
              {bigYear(event)}
            </div>
            <div className="font-mono text-sm uppercase tracking-[0.4em] text-white/70">
              {yearSuffix(event)}
            </div>
          </div>

          <svg
            data-ring
            viewBox="0 0 600 600"
            className={`pointer-events-none absolute bottom-[-6vmin] hidden h-[54vmin] w-[54vmin] md:block ${
              left ? "right-[10%]" : "left-[10%]"
            }`}
            aria-hidden="true"
          >
            <g fill="none" stroke="currentColor" strokeWidth={1.4} vectorEffect="non-scaling-stroke" opacity={0.75}>
              <circle data-draw cx={300} cy={300} r={260} vectorEffect="non-scaling-stroke" />
              <circle data-draw cx={300} cy={300} r={200} strokeDasharray="2 10" vectorEffect="non-scaling-stroke" />
              <path data-draw d="M300 20 L300 80 M300 520 L300 580 M20 300 L80 300 M520 300 L580 300" vectorEffect="non-scaling-stroke" />
              <path data-draw d="M110 300 A190 190 0 0 1 300 110" vectorEffect="non-scaling-stroke" strokeWidth={3} />
            </g>
          </svg>
        </div>

        <div
          className={`relative z-10 flex h-full items-end px-5 pb-[9svh] md:items-center md:pb-0 ${
            left ? "md:justify-start md:pl-[7vw]" : "md:justify-end md:pr-[7vw]"
          }`}
        >
          <div
            data-card
            className="w-full max-w-[36rem] rounded-[28px] border border-white/10 bg-black/45 p-6 text-white shadow-2xl backdrop-blur-xl md:p-9"
          >
            <p
              data-item
              className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.28em]"
              style={{ color: era.accent }}
            >
              <span>{CATEGORY_LABELS[event.category]}</span>
              <span className="h-px w-6 bg-current opacity-60" />
              <span>{REGION_LABEL[event.region]}</span>
            </p>
            <h3
              data-item
              className="mt-3 font-serif text-[clamp(1.9rem,4.2vw,3.4rem)] font-light leading-[1.02] tracking-[-0.02em]"
            >
              {event.title}
            </h3>
            <p data-item className="mt-3 font-mono text-sm text-white/70">
              {formatEventDate(event)}
              {event.dispute && (
                <span className="ml-3 rounded-full border border-white/25 px-2 py-0.5 text-[10px] uppercase tracking-widest text-white/80">
                  Debated
                </span>
              )}
            </p>
            <p data-item className="mt-5 text-base leading-relaxed text-white/85 md:text-lg">
              {event.summary}
            </p>
            <p
              data-item
              className="mt-4 hidden border-l-2 pl-4 text-[15px] leading-relaxed text-white/70 md:block"
              style={{ borderColor: era.accent }}
            >
              {event.whyItMatters}
            </p>
            {event.metrics && (
              <dl
                data-item
                className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/10 pt-5 max-md:hidden"
              >
                {event.metrics.slice(0, 4).map((m) => (
                  <div key={m.label}>
                    <dt className="text-[10px] uppercase tracking-[0.2em] text-white/50">
                      {m.label}
                    </dt>
                    <dd className="mt-1 font-serif text-xl text-white">{m.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {event.quote && (
              <blockquote data-item className="mt-6 font-serif text-lg italic text-white/90 max-md:hidden">
                “{event.quote.text}”
                <footer className="mt-1 font-sans text-xs not-italic text-white/50">
                  — {event.quote.attribution}
                </footer>
              </blockquote>
            )}
            <button
              data-item
              type="button"
              onClick={() => openDossier(event.id)}
              className="group mt-6 inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm text-white transition hover:bg-white hover:text-black"
              aria-label={`Open dossier: ${event.title}`}
            >
              Open dossier
              <span aria-hidden="true" className="transition group-hover:translate-x-1">
                →
              </span>
            </button>
          </div>
        </div>

        <p className="absolute bottom-3 right-4 z-10 max-w-[60%] truncate text-right text-[10px] text-white/40">
          {event.image.credit}
        </p>
      </div>
    </section>
  );
}
