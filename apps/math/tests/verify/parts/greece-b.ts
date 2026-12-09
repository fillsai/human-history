import type { VerifierMap } from "../types";

// bisection for a root of f on [lo, hi] (f increasing)
const bisect = (f: (x: number) => number, lo: number, hi: number): number => {
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2;
    if (f(mid) < 0) lo = mid; else hi = mid;
  }
  return (lo + hi) / 2;
};
const lowerSum = (f: (x: number) => number, n: number): number => {
  let s = 0;
  for (let k = 0; k < n; k++) s += f(k / n) / n;
  return s;
};
const upperSum = (f: (x: number) => number, n: number): number => {
  let s = 0;
  for (let k = 1; k <= n; k++) s += f(k / n) / n;
  return s;
};

for (const n of [3, 7, 12]) {
  const brute = upperSum((x) => x * x, n) - lowerSum((x) => x * x, n);
  const closed = ((n + 1) * (2 * n + 1)) / (6 * n * n) - ((n - 1) * (2 * n - 1)) / (6 * n * n);
  if (Math.abs(brute - closed) > 1e-12) throw new Error("greece-b: closed form mismatch");
}

export const VERIFY: VerifierMap = {
  // --- three-classical-problems ---
  "three-classical-problems-double-edge": { kind: "numeric", value: () => (2 * 2 * 2) / 1 },
  "three-classical-problems-cube-edge": { kind: "numeric", value: () => bisect((x) => x * x * x - 2 * 27, 0, 10) },
  "three-classical-problems-circle-square-side": { kind: "numeric", value: () => Math.sqrt(Math.PI * 2 * 2) },
  // Lindemann (1882, pi transcendental) -> squaring the circle = option 1
  "three-classical-problems-lindemann": { kind: "choice", correct: 1 },
  // r = x/a, 2a = a r^3 => x^3 = a^3 r^3 = 2a^3
  "three-classical-problems-mean-prop": { kind: "symbolic", f: ({ a }) => { const r = Math.cbrt(2); const x = a * r; return x * x * x; } },
  // only option 1 is true (impossibility is tool-specific; Greeks never solved with compass+straightedge; Wantzel/Lindemann are 19th c.)
  "three-classical-problems-which-tools": { kind: "choice", correct: 3 },

  // --- eudoxus-proportion ---
  "eudoxus-proportion-find-fourth": { kind: "numeric", value: () => { for (let x = 0.01; x < 100; x += 0.01) if (Math.abs(x * 4 - 3 * 20) < 1e-6) return Math.round(x * 100) / 100; return NaN; } },
  // 7*5=35 < 4*9=36 -> 7:9 < 4:5, so option 1
  "eudoxus-proportion-bigger": { kind: "choice", correct: 1 },
  "eudoxus-proportion-sqrt2-test": { kind: "numeric", value: () => Math.round((5 * Math.sqrt(2) - 7) * 100) / 100 },
  "eudoxus-proportion-sqrt2-17-12": { kind: "numeric", value: () => Math.round((12 * Math.sqrt(2) - 17) * 100) / 100 },
  "eudoxus-proportion-solve-d": { kind: "symbolic", f: ({ a, b, c }) => (b * c) / a },
  "eudoxus-proportion-why-def": { kind: "choice", correct: 2 },

  // --- method-of-exhaustion ---
  "method-of-exhaustion-hexagon-in": { kind: "numeric", value: () => 0.5 * 6 * Math.sin(Math.PI / 3) },
  "method-of-exhaustion-hexagon-out": { kind: "numeric", value: () => 6 * Math.tan(Math.PI / 6) },
  "method-of-exhaustion-12gon": { kind: "numeric", value: () => (12 / 2) * Math.sin((2 * Math.PI) / 12) },
  "method-of-exhaustion-lower-sum": { kind: "numeric", value: () => lowerSum((x) => x * x, 5) },
  "method-of-exhaustion-gap": {
    kind: "symbolic",
    // closed forms of the sums (checked against brute force in the sanity assertion below)
    f: ({ n }) => ((n + 1) * (2 * n + 1)) / (6 * n * n) - ((n - 1) * (2 * n - 1)) / (6 * n * n),
    domain: [1, 20],
  },
  "method-of-exhaustion-why-exact": { kind: "choice", correct: 1 },

  // --- conic-sections-menaechmus ---
  "conic-sections-menaechmus-cut-parallel": { kind: "choice", correct: 2 },
  // x^4 = 2x, x>0
  "conic-sections-menaechmus-cube-x": { kind: "numeric", value: () => bisect((x) => x ** 4 - 2 * x, 0.5, 5) },
  // x^2 = a y and y^2 = 2 a x, x>0 : y = x^2/a with x^3 = 2a^3
  "conic-sections-menaechmus-cube-y": { kind: "symbolic", f: ({ a }) => { const x = bisect((t) => t ** 3 - 2 * a ** 3, 0, 10 * a); return (x * x) / a; } },
  "conic-sections-menaechmus-focus": { kind: "numeric", value: () => Math.sqrt(25 - 9) },
  "conic-sections-menaechmus-parabola-point": { kind: "numeric", value: () => Math.sqrt(8 * 8) },
  // minus sign between squares: option 1
  "conic-sections-menaechmus-hyperbola-eq": { kind: "choice", correct: 1 },
};
