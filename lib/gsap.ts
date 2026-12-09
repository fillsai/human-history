"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

let registered = false;
export function registerGsap() {
  if (!registered && typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger, useGSAP);
    registered = true;
  }
}
registerGsap();

export { gsap, ScrollTrigger, useGSAP };

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Prepares every [data-draw] stroke inside `root` and returns a scrubbed timeline
 * that draws them in sequence, plus optional [data-spin] rotations.
 */
export function buildDrawTimeline(root: Element, scroll: ScrollTrigger.Vars) {
  const draws = Array.from(root.querySelectorAll<SVGGeometryElement>("[data-draw]"));
  draws.forEach((el) => {
    try {
      const len = el.getTotalLength();
      el.style.strokeDasharray = `${len}`;
      el.style.strokeDashoffset = `${len}`;
    } catch {
      /* non-geometry node */
    }
  });
  const tl = gsap.timeline({ scrollTrigger: { scrub: 0.7, ...scroll }, defaults: { ease: "none" } });
  const groups = new Map<string, SVGGeometryElement[]>();
  draws.forEach((el) => {
    const g = el.dataset.draw || "0";
    groups.set(g, [...(groups.get(g) ?? []), el]);
  });
  [...groups.entries()]
    .sort((a, b) => Number(a[0]) - Number(b[0]))
    .forEach(([g, els]) => {
      tl.to(els, { strokeDashoffset: 0, duration: 1, stagger: 0.12 }, Number(g) * 0.6);
    });
  root.querySelectorAll<SVGElement>("[data-rise]").forEach((el, i) => {
    tl.fromTo(
      el,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.6 },
      0.2 + i * 0.1,
    );
  });
  root.querySelectorAll<SVGElement>("[data-spin]").forEach((el) => {
    const deg = Number(el.dataset.spin);
    tl.to(el, { rotation: deg, svgOrigin: el.dataset.origin ?? "800 450", duration: 3 }, 0);
  });
  return tl;
}
