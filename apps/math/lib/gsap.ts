"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

let registered = false;
export function registerGsap() {
  if (!registered && typeof window !== "undefined") {
    gsap.registerPlugin(useGSAP);
    registered = true;
  }
}
registerGsap();

export { gsap, useGSAP };

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
