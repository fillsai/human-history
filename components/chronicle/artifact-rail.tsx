"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { formatEventDate, REGION_LABEL, type EraMeta } from "@/lib/chronicle";
import { CATEGORY_LABELS } from "@/lib/categories";
import { useChronicle } from "@/lib/chronicle-store";
import type { TimelineEvent } from "@/lib/schema";

export function ArtifactRail({
  era,
  events,
  title,
}: {
  era: EraMeta;
  events: TimelineEvent[];
  title: string;
}) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const openDossier = useChronicle((s) => s.openDossier);

  useGSAP(
    () => {
      const section = root.current;
      const el = track.current;
      if (!section || !el) return;

      if (prefersReducedMotion()) {
        section.style.height = "auto";
        return;
      }

      const travel = () => Math.max(0, el.scrollWidth - window.innerWidth);
      const fit = () => {
        section.style.height = `${travel() + window.innerHeight}px`;
      };
      fit();
      ScrollTrigger.addEventListener("refreshInit", fit);

      const tween = gsap.to(el, {
        x: () => -travel(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            el.style.setProperty("--p", self.progress.toFixed(4));
          },
        },
      });
      gsap.fromTo(
        section.querySelectorAll("[data-rail-card]"),
        { opacity: 0.4, scale: 0.94 },
        {
          opacity: 1,
          scale: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: { trigger: section, start: "top 80%", end: "top top", scrub: 0.4 },
        },
      );
      return () => {
        ScrollTrigger.removeEventListener("refreshInit", fit);
        tween.scrollTrigger?.kill();
      };
    },
    { scope: root, dependencies: [events.length] },
  );

  return (
    <section
      ref={root}
      data-rail
      data-era={era.key}
      aria-label={title}
      className="relative"
      style={{ background: era.bg, color: era.accent }}
    >
      <div className="sticky top-0 flex h-svh items-center overflow-hidden motion-reduce:static motion-reduce:h-auto motion-reduce:overflow-x-auto motion-reduce:py-16">
        <div
          ref={track}
          data-rail-track
          className="flex w-max items-center gap-6 px-6 will-change-transform md:gap-8 md:px-16"
          style={{ ["--p" as string]: 0 }}
        >
          <div className="w-[min(78vw,26rem)] shrink-0 pr-4 text-white md:pr-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.35em]" style={{ color: era.accent }}>
              {era.label}
            </p>
            <h3 className="mt-4 font-serif text-4xl font-light leading-[1.02] tracking-[-0.02em] md:text-6xl">
              {title}
            </h3>
            <p className="mt-5 text-white/60">
              Keep scrolling. The gallery slides sideways. Select any card for the full dossier.
            </p>
          </div>

          {events.map((e, i) => (
            <button
              key={e.id}
              type="button"
              data-rail-card
              data-id={e.id}
              data-year={e.start}
              id={`m-${e.id}`}
              onClick={() => openDossier(e.id)}
              className="group relative h-[min(68svh,34rem)] w-[min(76vw,22rem)] shrink-0 overflow-hidden rounded-[28px] border border-white/10 bg-black text-left text-white outline-offset-4 focus-visible:outline-2 md:w-[24rem]"
              style={{ marginTop: i % 2 ? "4svh" : "-4svh" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={e.image.src}
                alt={e.image.alt}
                loading="lazy"
                decoding="async"
                className="absolute -inset-x-10 inset-y-0 h-full w-[calc(100%+5rem)] max-w-none object-cover transition duration-700 [transform:translateX(calc((var(--p)-0.5)*-56px))] group-hover:scale-105"
                style={{ objectPosition: e.image.focalPoint ?? "50% 40%" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p
                  className="font-mono text-[10px] uppercase tracking-[0.28em]"
                  style={{ color: era.accent }}
                >
                  {CATEGORY_LABELS[e.category]} · {REGION_LABEL[e.region]}
                </p>
                <h4 className="mt-2 font-serif text-2xl leading-tight">{e.title}</h4>
                <p className="mt-2 font-mono text-xs text-white/70">{formatEventDate(e)}</p>
                <p className="mt-3 line-clamp-3 text-sm text-white/75">{e.summary}</p>
              </div>
            </button>
          ))}
          <div className="w-[8vw] shrink-0" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
