import type { VerifierMap } from "../types";

// Test-function helpers for the distribution problems.
const phiDelta = (x: number) => Math.cos(x) + x * x + 3;
// phi for delta-prime problem
const phiPrime = (x: number) => 3 * x + x * x + Math.exp(x);
const numDeriv = (f: (x: number) => number, x: number) => (f(x + 1e-6) - f(x - 1e-6)) / 2e-6;

// Brute-force corner search for a 2-variable LP: intersect every pair of constraint lines, keep feasible points.
type Con = [number, number, number]; // a*x + b*y <= c
const bestCorner = (cons: Con[], obj: [number, number], sense: "max" | "min"): number => {
  let best = sense === "max" ? -Infinity : Infinity;
  for (let i = 0; i < cons.length; i++) {
    for (let j = i + 1; j < cons.length; j++) {
      const [a1, b1, c1] = cons[i];
      const [a2, b2, c2] = cons[j];
      const det = a1 * b2 - a2 * b1;
      if (Math.abs(det) < 1e-12) continue;
      const x = (c1 * b2 - c2 * b1) / det;
      const y = (a1 * c2 - a2 * c1) / det;
      if (cons.every(([a, b, c]) => a * x + b * y <= c + 1e-9)) {
        const v = obj[0] * x + obj[1] * y;
        best = sense === "max" ? Math.max(best, v) : Math.min(best, v);
      }
    }
  }
  return best;
};

const baker = (hours: number): Con[] => [
  [1, 2, hours],
  [3, 1, 15],
  [-1, 0, 0],
  [0, -1, 0],
];

export const VERIFY: VerifierMap = {
  // distribution-theory
  "distribution-theory-delta-value": { kind: "numeric", value: () => phiDelta(0) },
  "distribution-theory-shifted-delta": { kind: "numeric", value: () => Math.pow(2, 3) },
  "distribution-theory-abs-slope": { kind: "choice", correct: 1 },
  "distribution-theory-delta-at-a": { kind: "symbolic", f: ({ a }) => a * a + 1 },
  "distribution-theory-delta-prime": { kind: "numeric", value: () => -numDeriv(phiPrime, 0) },
  "distribution-theory-abs-second-slope": { kind: "numeric", value: () => 2 * (Math.cos(0) + 4) },
  "distribution-theory-what-is-delta": { kind: "choice", correct: 2 },

  // monte-carlo
  "monte-carlo-pi-estimate": { kind: "numeric", value: () => (4 * 7854) / 10000 },
  "monte-carlo-pi-formula": { kind: "symbolic", f: ({ h, n }) => (4 * h) / n },
  "monte-carlo-samples-needed": { kind: "choice", correct: 3 },
  "monte-carlo-error-shrink": { kind: "numeric", value: () => 0.05 * Math.sqrt(1000 / 100000) },
  "monte-carlo-integral": { kind: "numeric", value: () => [0.2, 0.4, 0.6, 0.9].reduce((s, x) => s + x * x, 0) / 4 },
  "monte-carlo-standard-error": { kind: "numeric", value: () => Math.sqrt((0.5 * 0.5) / 2500) },
  "monte-carlo-true-statement": { kind: "choice", correct: 3 },

  // linear-programming
  "linear-programming-baker-best": { kind: "numeric", value: () => bestCorner(baker(10), [3, 4], "max") },
  "linear-programming-objective-formula": { kind: "symbolic", f: ({ x, y }) => 3 * x + 4 * y },
  "linear-programming-where-optimum": { kind: "choice", correct: 2 },
  "linear-programming-corner-check": {
    kind: "numeric",
    value: () =>
      bestCorner(
        [
          [1, 1, 8],
          [1, 0, 6],
          [0, 1, 5],
          [-1, 0, 0],
          [0, -1, 0],
        ],
        [2, 5],
        "max",
      ),
  },
  "linear-programming-min-cost": {
    kind: "numeric",
    value: () =>
      bestCorner(
        [
          [-1, -1, -4],
          [-1, -3, -6],
          [-1, 0, 0],
          [0, -1, 0],
        ],
        [2, 3],
        "min",
      ),
  },
  "linear-programming-shadow-price": { kind: "numeric", value: () => bestCorner(baker(12), [3, 4], "max") - bestCorner(baker(10), [3, 4], "max") },

  // numerical-linear-algebra
  "numerical-linear-algebra-condition-diagonal": { kind: "numeric", value: () => Math.max(1, 0.01) / Math.min(1, 0.01) },
  "numerical-linear-algebra-multiplier": { kind: "numeric", value: () => 6 / 2 },
  "numerical-linear-algebra-multiplier-symbolic": { kind: "symbolic", f: ({ a, c }) => c / a },
  "numerical-linear-algebra-solve-lu": {
    kind: "numeric",
    value: () => {
      // Cramer's rule on 2x + y = 5, 6x + 5y = 17.
      const det = 2 * 5 - 1 * 6;
      return (5 * 5 - 1 * 17) / det;
    },
  },
  "numerical-linear-algebra-why-pivot": { kind: "choice", correct: 1 },
  "numerical-linear-algebra-error-bound": { kind: "numeric", value: () => 1000 * 1e-6 * 100 },
  "numerical-linear-algebra-fast-computer": { kind: "choice", correct: 2 },
};
