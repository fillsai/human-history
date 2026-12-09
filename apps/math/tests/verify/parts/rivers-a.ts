import type { VerifierMap } from "../types";

const minWeights = (target: number, set: number[]): number => {
  let best = Infinity;
  for (let m = 0; m < 1 << set.length; m++) {
    let sum = 0, n = 0;
    set.forEach((w, i) => { if (m & (1 << i)) { sum += w; n++; } });
    if (sum === target) best = Math.min(best, n);
  }
  return best;
};
const reachable = (set: number[]): Set<number> => {
  const out = new Set<number>();
  for (let m = 0; m < 1 << set.length; m++) out.add(set.reduce((s, w, i) => s + (m & (1 << i) ? w : 0), 0));
  return out;
};
// solve x + x/n = b by a brute-force scan over exact rationals (x = k/n)
const heap = (n: number, b: number): number => {
  for (let k = 1; k < 100000; k++) { const x = k / n; if (Math.abs(x + x / n - b) < 1e-9) return x; }
  return NaN;
};
// solve x^2 + s*x = c by search
const side = (s: number, c: number): number => {
  for (let k = 0; k < 100000; k++) { const x = k / 1000; if (Math.abs(x * x + s * x - c) < 1e-9) return x; }
  return NaN;
};

export const VERIFY: VerifierMap = {
  "early-measurement-weights-45": { kind: "numeric", value: () => minWeights(45, [1, 2, 4, 8, 16, 32, 64]) },
  "early-measurement-rod-fingers": { kind: "numeric", value: () => { let f = 0; for (let c = 0; c < 12; c++) f += 30; return f; } },
  "early-measurement-why-standard": { kind: "choice", correct: 2 },
  "early-measurement-mina-shekels": { kind: "numeric", value: () => { let s = 20; for (let i = 0; i < 3; i++) s += 60; return s; } },
  "early-measurement-field-area": { kind: "symbolic", f: ({ a, b }) => a * 12 * (b * 12) },
  "early-measurement-brick-volume": { kind: "numeric", value: () => { const h = 7, w = 2 * h, l = 4 * h; return l * w * h; } },
  "early-measurement-doubling-set": {
    kind: "choice",
    correct: (() => { const r = reachable([1, 2, 4, 8, 16, 32]); return ["63", "64", "50", "37"].findIndex((o) => !r.has(Number(o))); })(),
  },

  "linear-equations-false-position-half": { kind: "numeric", value: () => heap(2, 12) },
  "linear-equations-false-position-third": { kind: "numeric", value: () => heap(3, 16) },
  "linear-equations-false-position-fifth": { kind: "numeric", value: () => heap(5, 18) },
  "linear-equations-false-position-fails": { kind: "choice", correct: 2 },
  "linear-equations-false-position-rhind24": { kind: "numeric", value: () => 19 / (1 + 1 / 7) },
  "linear-equations-false-position-formula": { kind: "symbolic", f: ({ g, r, b }) => (g * b) / r },

  "babylonian-quadratics-six-sides": { kind: "numeric", value: () => side(6, 16) },
  "babylonian-quadratics-ten-sides": { kind: "numeric", value: () => side(10, 39) },
  "babylonian-quadratics-bm13901": { kind: "numeric", value: () => side(1, 0.75) },
  "babylonian-quadratics-corner": { kind: "choice", correct: 1 }, // 33 + 4^2 = 49
  "babylonian-quadratics-formula": { kind: "symbolic", f: ({ b, c }) => (-b + Math.sqrt(b * b + 4 * c)) / 2, domain: [1, 10] },
  "babylonian-quadratics-sum-product": {
    kind: "numeric",
    value: () => { for (let x = 1; x < 14; x++) if (x * (14 - x) === 48) return Math.max(x, 14 - x); return NaN; },
  },
};
