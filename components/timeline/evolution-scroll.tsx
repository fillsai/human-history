"use client";

import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import type { TimelineEvent } from "@/lib/schema";
import { EvolutionStatic } from "./evolution-chapter";

type EvolutionScrollProps = {
  events: TimelineEvent[];
  fallback?: React.ReactNode;
};

export function EvolutionScroll({ events, fallback }: EvolutionScrollProps) {
  const container = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);

  useGSAP(
    async () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const narrow = window.matchMedia("(max-width: 768px)").matches;
      if (reduced || narrow) return;

      const gsap = (await import("gsap")).default;
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      const mm = gsap.matchMedia();
      mm.add("(min-width: 769px) and (prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-evo-card]");
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: container.current,
            start: "top top",
            end: () => `+=${cards.length * 220}`,
            pin: pinRef.current,
            scrub: 1,
          },
        });
        cards.forEach((card, i) => {
          tl.fromTo(
            card,
            { opacity: 0.2, y: 40 },
            { opacity: 1, y: 0, duration: 1 },
            i,
          );
        });
        return () => tl.scrollTrigger?.kill();
      });

      return () => mm.revert();
    },
    { scope: container, dependencies: [events.length] },
  );

  return (
    <div ref={container} className="relative">
      <div ref={pinRef} className="space-y-6 py-8">
        {events.map((event) => (
          <article
            key={event.id}
            data-evo-card
            className="rounded-xl border border-white/10 bg-[#12100e] p-6"
          >
            <h3 className="font-serif text-2xl text-[#f3efe8]">{event.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#d4cbbd]">{event.summary}</p>
          </article>
        ))}
      </div>
      {fallback}
    </div>
  );
}