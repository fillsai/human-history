"use client";

import { useEffect } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import { useChronicle, type Anchor } from "@/lib/chronicle-store";
import { xToYear, yearToX } from "@/lib/time-scale";
import type { EventEra } from "@/lib/schema";

const SCALE_W = 1000;

function docTop(el: Element): number {
  return el.getBoundingClientRect().top + window.scrollY;
}

export function collectAnchors(): Anchor[] {
  const vh = window.innerHeight;
  const vw = window.innerWidth;
  const out: Anchor[] = [];

  document.querySelectorAll<HTMLElement>("[data-anchor]").forEach((el) => {
    const year = Number(el.dataset.year);
    const era = (el.dataset.era ?? "hero") as Anchor["era"];
    const top = docTop(el);
    const h = el.offsetHeight;
    const kind = el.dataset.anchor;
    out.push({
      top: kind === "stage" ? top + Math.max(0, (h - vh) * 0.35) : top,
      year,
      era,
      id: el.dataset.id,
    });
  });

  document.querySelectorAll<HTMLElement>("[data-rail]").forEach((rail) => {
    const era = (rail.dataset.era ?? "hero") as EventEra;
    const track = rail.querySelector<HTMLElement>("[data-rail-track]");
    if (!track) return;
    const top = docTop(rail);
    const length = Math.max(1, rail.offsetHeight - vh);
    const travel = Math.max(1, track.scrollWidth - vw);
    rail.querySelectorAll<HTMLElement>("[data-rail-card]").forEach((card) => {
      const x = Math.min(travel, Math.max(0, card.offsetLeft + card.offsetWidth / 2 - vw / 2));
      out.push({
        top: top + (x / travel) * length,
        year: Number(card.dataset.year),
        era,
        id: card.dataset.id,
      });
    });
  });

  out.sort((a, b) => a.top - b.top);
  // years must be non-decreasing along the page
  let maxYear = -Infinity;
  for (const a of out) {
    if (a.year < maxYear) a.year = maxYear;
    maxYear = Math.max(maxYear, a.year);
  }
  return out;
}

export function yearForScroll(anchors: Anchor[], y: number): { year: number; era: Anchor["era"] } {
  if (!anchors.length) return { year: -7_000_000, era: "hero" };
  if (y <= anchors[0].top) return { year: anchors[0].year, era: anchors[0].era };
  const last = anchors[anchors.length - 1];
  if (y >= last.top) return { year: last.year, era: last.era };
  let i = 0;
  while (i < anchors.length - 2 && anchors[i + 1].top <= y) i++;
  const a = anchors[i];
  const b = anchors[i + 1];
  const t = b.top === a.top ? 0 : (y - a.top) / (b.top - a.top);
  const pa = yearToX(a.year, SCALE_W);
  const pb = yearToX(b.year, SCALE_W);
  const year = Math.round(xToYear(pa + (pb - pa) * t, SCALE_W));
  return { year, era: t > 0.5 ? b.era : a.era };
}

export function scrollForPosition(anchors: Anchor[], pos: number): number {
  if (!anchors.length) return 0;
  const pts = anchors.map((a) => ({ p: yearToX(a.year, SCALE_W), top: a.top }));
  if (pos <= pts[0].p) return pts[0].top;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    if (pos >= a.p && pos <= b.p) {
      const t = b.p === a.p ? 0 : (pos - a.p) / (b.p - a.p);
      return a.top + (b.top - a.top) * t;
    }
  }
  return pts[pts.length - 1].top;
}

export function scrollToTop(top: number) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
}

/** Tracks scroll, derives the live year from anchors, and handles deep links. */
export function ScrollEngine() {
  useEffect(() => {
    const { setLive, setAnchors } = useChronicle.getState();
    let anchors: Anchor[] = [];
    let raf = 0;
    let urlTimer: number | undefined;
    let deepLinked = false;

    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      const { year, era } = yearForScroll(anchors, window.scrollY);
      const cur = useChronicle.getState();
      if (cur.year !== year || cur.era !== era || Math.abs(cur.progress - progress) > 0.002) {
        setLive(year, era, progress);
      }
      window.clearTimeout(urlTimer);
      urlTimer = window.setTimeout(() => {
        const url = new URL(window.location.href);
        if (progress < 0.002) url.searchParams.delete("y");
        else url.searchParams.set("y", String(year));
        window.history.replaceState(null, "", url);
      }, 300);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const measure = () => {
      anchors = collectAnchors();
      setAnchors(anchors);
      if (!deepLinked && anchors.length) {
        deepLinked = true;
        const params = new URLSearchParams(window.location.search);
        const e = params.get("e");
        const y = params.get("y");
        const target = e ? anchors.find((a) => a.id === e) : undefined;
        if (target) {
          window.scrollTo(0, target.top);
          useChronicle.getState().openDossier(e);
        } else if (y !== null && !Number.isNaN(Number(y))) {
          const pos = yearToX(Number(y), SCALE_W);
          window.scrollTo(0, scrollForPosition(anchors, pos));
        }
      }
      update();
    };

    const onRefresh = () => measure();
    ScrollTrigger.addEventListener("refresh", onRefresh);
    window.addEventListener("scroll", onScroll, { passive: true });
    const t1 = window.setTimeout(() => ScrollTrigger.refresh(), 300);
    const t2 = window.setTimeout(measure, 700);
    void document.fonts?.ready.then(() => ScrollTrigger.refresh());
    window.addEventListener("load", onRefresh);

    return () => {
      ScrollTrigger.removeEventListener("refresh", onRefresh);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("load", onRefresh);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(urlTimer);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
