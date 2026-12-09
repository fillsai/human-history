import type { VerifierMap } from "../types";

const tri = (n: number): number => { let s = 0; for (let i = 1; i <= n; i++) s += i; return s; };
const isPrimeN = (n: number): boolean => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
const triSet = new Set<number>(Array.from({ length: 20 }, (_, i) => tri(i + 1)));

export const VERIFY: VerifierMap = {
  // thales-geometry
  "thales-geometry-angle-b": { kind: "numeric", value: () => 180 - 90 - 35 },
  "thales-geometry-tree": { kind: "numeric", value: () => 14.4 * (1.8 / 2.4) },
  // diameter 10, right angle at C: BC = sqrt(10^2 - 6^2); also check by coordinates
  "thales-geometry-chord": {
    kind: "numeric",
    value: () => {
      // A=(-5,0), B=(5,0); C on circle with |AC| = 6 -> x = -5 + 36/10, y = sqrt(25 - x^2)
      const x = -5 + 36 / 10, y = Math.sqrt(25 - x * x);
      return Math.hypot(5 - x, y);
    },
  },
  "thales-geometry-isosceles": { kind: "numeric", value: () => 180 - 90 - 25 },
  "thales-geometry-height-formula": { kind: "symbolic", f: ({ h, s, t }) => (t * h) / s },
  "thales-geometry-tradition": { kind: "choice", correct: 0 },
  "thales-geometry-converse": { kind: "choice", correct: 2 },

  // proof-and-deduction
  "proof-and-deduction-euler-3": { kind: "numeric", value: () => 5 * 5 + 5 + 41 },
  "proof-and-deduction-counterexample": {
    kind: "numeric",
    value: () => { for (let n = 0; n < 1000; n++) if (!isPrimeN(n * n + n + 41)) return n; return NaN; },
  },
  "proof-and-deduction-odd-sum": { kind: "symbolic", f: ({ a, b }) => ((2 * a + 1) + (2 * b + 1)) / 2 },
  "proof-and-deduction-which-proof": { kind: "choice", correct: 1 },
  "proof-and-deduction-contradiction-start": { kind: "choice", correct: 0 },
  "proof-and-deduction-false-claim": { kind: "choice", correct: [3, 9, 15, 2].findIndex((p) => isPrimeN(p) && p % 2 === 0) },

  // figurate-numbers
  "figurate-numbers-t10": { kind: "numeric", value: () => tri(10) },
  "figurate-numbers-odd-sum": { kind: "numeric", value: () => { let s = 0; for (let k = 0; k < 12; k++) s += 2 * k + 1; return s; } },
  "figurate-numbers-find-n": { kind: "numeric", value: () => { for (let n = 1; n < 1000; n++) if (tri(n) === 105) return n; return NaN; } },
  "figurate-numbers-pentagonal": {
    kind: "numeric",
    // pentagonal numbers by gnomon growth: add 3k+1 each step
    value: () => { let p = 1; for (let k = 1; k < 6; k++) p += 3 * k + 1; return p; },
  },
  "figurate-numbers-formula": { kind: "symbolic", f: ({ n }) => ((n - 1) * n) / 2 + (n * (n + 1)) / 2 },
  "figurate-numbers-which-triangular": { kind: "choice", correct: [20, 25, 21, 30].findIndex((x) => triSet.has(x)) },
  "figurate-numbers-why-picture": { kind: "choice", correct: 1 },

  // zeno-paradoxes
  "zeno-paradoxes-partial-sum": { kind: "numeric", value: () => { let s = 0; for (let k = 1; k <= 5; k++) s += 1 / 2 ** k; return s; } },
  "zeno-paradoxes-achilles-time": {
    kind: "numeric",
    // sum leg times: gap g, leg time g/10, new gap g/10 * 1
    value: () => { let gap = 100, t = 0; for (let i = 0; i < 200; i++) { const dt = gap / 10; t += dt; gap = dt * 1; } return t; },
  },
  "zeno-paradoxes-third": { kind: "numeric", value: () => { let s = 0; for (let k = 1; k <= 60; k++) s += 1 / 3 ** k; return s; } },
  "zeno-paradoxes-geometric": {
    kind: "symbolic",
    f: ({ a, r }) => { let s = 0, term = a; for (let i = 0; i < 5000; i++) { s += term; term *= r; } return s; },
    domain: [0.05, 0.9],
  },
  "zeno-paradoxes-remaining": { kind: "symbolic", f: ({ n }) => 1 - (1 - 1 / 2 ** n) },
  "zeno-paradoxes-conclusion": { kind: "choice", correct: 1 },
  "zeno-paradoxes-source": { kind: "choice", correct: 1 },
};
