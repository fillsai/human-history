"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

const WORDS = ["A", "Timeline", "of", "Humanity"];

/** A golden spiral that "zooms" through time as the visitor scrolls. */
function spiralPath() {
  let d = "";
  for (let i = 0; i <= 260; i++) {
    const t = i / 260;
    const a = t * Math.PI * 7;
    const r = 8 + t * t * 760;
    const x = 800 + Math.cos(a) * r * 1.35;
    const y = 450 + Math.sin(a) * r * 0.82;
    d += `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
}

export function HeroPortal() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const reduce = prefersReducedMotion();
      const q = gsap.utils.selector(el);

      if (!reduce) {
        gsap.from(q("[data-word] > span"), {
          yPercent: 115,
          duration: 1.4,
          ease: "power4.out",
          stagger: 0.12,
          delay: 0.2,
        });
        gsap.from(q("[data-fade-in]"), {
          opacity: 0,
          y: 20,
          duration: 1.2,
          ease: "power3.out",
          stagger: 0.15,
          delay: 1.0,
        });
      }

      const spiral = q<SVGPathElement>("[data-spiral]")[0];
      const len = spiral.getTotalLength();
      spiral.style.strokeDasharray = `${len}`;
      spiral.style.strokeDashoffset = reduce ? "0" : `${len}`;

      if (reduce) return;

      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.8 },
        defaults: { ease: "none" },
      });
      tl.to(q("[data-bg]"), { scale: 1.5, yPercent: 8 }, 0)
        .to(q("[data-bg-veil]"), { opacity: 0.88 }, 0)
        .to(q("[data-headline]"), { scale: 0.86, opacity: 0, yPercent: -12 }, 0.05)
        .to(q("[data-cue]"), { opacity: 0 }, 0)
        .to(spiral, { strokeDashoffset: 0, duration: 1 }, 0.1)
        .to(q("[data-spiral-svg]"), { scale: 1.6, rotation: 40, svgOrigin: "800 450" }, 0.1)
        .fromTo(q("[data-outro]"), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.35 }, 0.55);
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="hero"
      data-anchor="hero"
      data-year={-7_000_000}
      data-era="hero"
      className="relative h-[280svh]"
    >
      <div className="sticky top-0 h-svh w-full overflow-hidden bg-black">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          data-bg
          src="/images/hero.jpg"
          alt="A hand reaching toward the Milky Way above a dark mountain ridge"
          className="absolute inset-0 h-full w-full object-cover will-change-transform"
        />
        <div data-bg-veil className="absolute inset-0 bg-black opacity-25" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.85)_100%)]" />

        <svg
          data-spiral-svg
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full text-[#e9a24f]"
          aria-hidden="true"
        >
          <path
            data-spiral
            d={spiralPath()}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.4}
            vectorEffect="non-scaling-stroke"
            opacity={0.7}
          />
        </svg>

        <div
          data-headline
          className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
        >
          <p
            data-fade-in
            className="mb-6 font-mono text-[11px] uppercase tracking-[0.4em] text-[#e9a24f]"
          >
            Seven million years · One scroll
          </p>
          <h1 className="font-serif text-[clamp(3.2rem,11vw,10rem)] font-light leading-[0.92] tracking-[-0.03em] text-white">
            {WORDS.map((w, i) => (
              <span
                key={w}
                data-word
                className="mr-[0.22em] inline-block overflow-hidden pb-[0.12em] align-bottom last:mr-0"
              >
                <span className={`inline-block ${i === 3 ? "italic text-[#f4d9a8]" : ""}`}>{w}</span>
              </span>
            ))}
          </h1>
          <p
            data-fade-in
            className="mt-8 max-w-xl text-balance text-lg text-white/70 md:text-xl"
          >
            Scroll to travel from the first upright steps in Africa to the Moon landing,
            the web, and the genome.
          </p>
        </div>

        <div
          data-cue
          className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-[10px] uppercase tracking-[0.35em] text-white/60"
        >
          Scroll
          <span className="relative block h-12 w-px overflow-hidden bg-white/20">
            <span className="absolute inset-x-0 top-0 h-5 animate-[cue_1.8s_ease-in-out_infinite] bg-white" />
          </span>
        </div>

        <div
          data-outro
          className="pointer-events-none absolute inset-x-0 bottom-[18%] z-10 px-6 text-center opacity-0"
        >
          <p className="font-serif text-3xl italic text-white md:text-5xl">
            Begin where we began.
          </p>
        </div>
      </div>
    </section>
  );
}
