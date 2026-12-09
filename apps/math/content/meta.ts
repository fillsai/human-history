import type { Era, EraKey, Strand } from "@/lib/schema";

/** Chronological eras. Year ranges are astronomical (negative = BCE). */
export const ERAS: Era[] = [
  { key: "counting", name: "Counting", start: -40000, end: -3000, blurb: "Notches on bone, tallies, and the first sense of number." },
  { key: "rivers", name: "River Valleys", start: -3000, end: -600, blurb: "Scribes of Sumer, Babylon and Egypt turn counting into arithmetic, fractions and practical geometry." },
  { key: "greece", name: "Greek Proof", start: -600, end: 300, blurb: "Mathematics becomes deduction: theorems, axioms, irrational numbers, conic sections, and the first limits." },
  { key: "transmission", name: "India, China & Islam", start: 300, end: 1200, blurb: "Zero, decimal numerals, algebra and algorithms travel and grow across Asia and the Islamic world." },
  { key: "renaissance", name: "Renaissance", start: 1200, end: 1600, blurb: "Europe absorbs the old learning, then solves the cubic, invents complex numbers and symbolic algebra." },
  { key: "calculus", name: "Calculus & Chance", start: 1600, end: 1750, blurb: "Coordinates, logarithms, probability, and the invention of calculus." },
  { key: "enlightenment", name: "Enlightenment", start: 1750, end: 1850, blurb: "Euler, Gauss and Cauchy: analysis matures, number theory and symmetry appear, geometry breaks free of Euclid." },
  { key: "rigor", name: "Rigor & Abstraction", start: 1850, end: 1930, blurb: "Limits are made precise, infinity is tamed, structures (groups, rings, spaces) replace formulas, topology is born." },
  { key: "modern", name: "Modern", start: 1930, end: 2030, blurb: "Incompleteness, computation, category theory, and the great modern proofs." },
];

export const ERA_BY_KEY = Object.fromEntries(ERAS.map((e) => [e.key, e])) as Record<EraKey, Era>;

export function eraForYear(year: number): EraKey {
  const e = ERAS.find((x) => year >= x.start && year < x.end);
  if (!e) throw new Error(`No era for year ${year}`);
  return e.key;
}

export interface StrandMeta {
  key: Strand;
  name: string;
  short: string;
  color: string;
  blurb: string;
}

export const STRAND_META: StrandMeta[] = [
  { key: "numbers", name: "Number & Arithmetic", short: "Number", color: "#f2c94c", blurb: "Counting, numerals, fractions, real and complex numbers." },
  { key: "geometry", name: "Geometry", short: "Geometry", color: "#56ccf2", blurb: "Shape, measure, space and coordinates." },
  { key: "algebra", name: "Algebra & Linear Algebra", short: "Algebra", color: "#bb86fc", blurb: "Equations, structures, symmetry, vectors and matrices." },
  { key: "analysis", name: "Calculus & Analysis", short: "Analysis", color: "#6fcf97", blurb: "Limits, change, accumulation, series and functions." },
  { key: "discrete", name: "Number Theory & Discrete", short: "Discrete", color: "#f2994a", blurb: "Primes, congruences, graphs and combinatorics." },
  { key: "probability", name: "Probability & Statistics", short: "Chance", color: "#eb5757", blurb: "Reasoning with uncertainty and data." },
  { key: "logic", name: "Logic & Foundations", short: "Logic", color: "#9bb0ff", blurb: "Proof, sets, axioms and what can be known." },
  { key: "topology", name: "Topology & Modern Geometry", short: "Topology", color: "#2dd4bf", blurb: "Continuity, surfaces, manifolds and shape without distance." },
  { key: "computation", name: "Computation & Applied", short: "Compute", color: "#f78fb3", blurb: "Algorithms, numerical methods, information and complexity." },
];

export const STRAND_BY_KEY = Object.fromEntries(STRAND_META.map((s) => [s.key, s])) as Record<Strand, StrandMeta>;

export const DIFFICULTY_LABEL: Record<number, string> = {
  1: "Elementary",
  2: "School",
  3: "Early undergraduate",
  4: "Advanced undergraduate",
  5: "Graduate / research",
};

export function formatYear(y: number): string {
  if (y < 0) return `${Math.abs(y).toLocaleString("en-US")} BCE`;
  return `${y} CE`;
}
