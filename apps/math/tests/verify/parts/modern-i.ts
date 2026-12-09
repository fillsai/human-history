import type { VerifierMap } from "../types";

// Backpropagation helper: tiny network h = w1*x, yhat = w2*h, L = (yhat - y)^2 / 2.
const tiny = (x: number, w1: number, w2: number, y: number) => {
  const h = w1 * x;
  const yhat = w2 * h;
  const dy = yhat - y;
  return { h, dw2: dy * h, dw1: dy * w2 * x };
};

export const VERIFY: VerifierMap = {
  // ---- backpropagation ----
  "backpropagation-slope-w1": { kind: "numeric", value: () => tiny(3, 1, 2, 5).dw1 },
  "backpropagation-slope-w2": { kind: "numeric", value: () => tiny(3, 1, 2, 5).dw2 },
  "backpropagation-sigmoid-slope": {
    kind: "numeric",
    value: () => {
      const sig = (z: number) => 1 / (1 + Math.exp(-z));
      const loss = (w: number) => 0.5 * (sig(w * 2) - 1) ** 2;
      const e = 1e-6;
      return Math.round(((loss(e) - loss(-e)) / (2 * e)) * 1e6) / 1e6;
    },
  },
  "backpropagation-param-count": {
    kind: "numeric",
    value: () => {
      const sizes = [3, 4, 2];
      let total = 0;
      for (let i = 1; i < sizes.length; i++) total += sizes[i - 1] * sizes[i] + sizes[i];
      return total;
    },
  },
  // Negative slope: increasing w lowers the loss -> "Increase w".
  "backpropagation-direction": { kind: "choice", correct: 1 },
  // Reuse of later slopes is the reason.
  "backpropagation-why-backwards": { kind: "choice", correct: 0 },
  // w2(w1 x) = (w1 w2) x.
  "backpropagation-linear-collapse": { kind: "choice", correct: 1 },
  "backpropagation-symbolic-slope": { kind: "symbolic", f: ({ w, x, y }) => x * (w * x - y) },

  // ---- fermat-last-theorem ----
  "fermat-last-theorem-years": { kind: "numeric", value: () => 1995 - 1637 },
  "fermat-last-theorem-near-miss": { kind: "numeric", value: () => Math.pow(9, 3) - (Math.pow(6, 3) + Math.pow(8, 3)) },
  "fermat-last-theorem-square-triple": {
    kind: "numeric",
    value: () => {
      for (let c = 1; c < 100; c++) if (25 + 144 === c * c) return c;
      return NaN;
    },
  },
  // Only n = 2 has solutions (3,4,5).
  "fermat-last-theorem-which-n": { kind: "choice", correct: 2 },
  // n = pm gives (a^m)^p + (b^m)^p = (c^m)^p.
  "fermat-last-theorem-reduction": { kind: "choice", correct: 1 },
  // Frey curve / Ribet / Wiles modularity.
  "fermat-last-theorem-bridge": { kind: "choice", correct: 0 },
  "fermat-last-theorem-symbolic": { kind: "symbolic", f: ({ a, b }) => Math.cbrt(a ** 3 + b ** 3), domain: [1, 5] },

  // ---- poincare-conjecture ----
  "poincare-conjecture-on-sphere": { kind: "numeric", value: () => Math.sqrt(1 - 3 * 0.25) },
  "poincare-conjecture-years": { kind: "numeric", value: () => 2003 - 1904 },
  "poincare-conjecture-ambient": {
    kind: "numeric",
    value: () => {
      // A sphere in R^k has dimension k - 1; find the smallest k giving dimension 3.
      for (let k = 1; k < 20; k++) if (k - 1 === 3) return k;
      return NaN;
    },
  },
  "poincare-conjecture-statement": { kind: "choice", correct: 0 },
  // Only the sphere has no holes.
  "poincare-conjecture-torus": { kind: "choice", correct: 1 },
  // Smale 1961 (n>=5), Freedman 1982 (n=4), Perelman 2002-03 (n=3).
  "poincare-conjecture-order": { kind: "choice", correct: 1 },
  "poincare-conjecture-symbolic": { kind: "symbolic", f: ({ r }) => 4 * Math.PI * r * r },
};
