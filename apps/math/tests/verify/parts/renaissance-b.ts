import type { VerifierMap } from "../types";

const rad = (d: number): number => (d * Math.PI) / 180;
const deg = (r: number): number => (r * 180) / Math.PI;

export const VERIFY: VerifierMap = {
  // madhava-series
  "madhava-series-four-terms": { kind: "numeric", value: () => { let s = 0; for (let k = 0; k < 4; k++) s += (k % 2 === 0 ? 1 : -1) / (2 * k + 1); return 4 * s; } },
  "madhava-series-sine-one": { kind: "numeric", value: () => { const x = 1; let s = 0, f = 1; for (let k = 0; k < 3; k++) { const n = 2 * k + 1; f = 1; for (let i = 2; i <= n; i++) f *= i; s += (k % 2 === 0 ? 1 : -1) * Math.pow(x, n) / f; } return s; } },
  // arctan(x) = pi/4 only at x = 1 (tan 45deg = 1); options: 0, 1, pi, 2
  "madhava-series-which-x": { kind: "choice", correct: [0, 1, Math.PI, 2].findIndex((x) => Math.abs(Math.atan(x) - Math.PI / 4) < 1e-12) },
  // 3 terms = 52/15 > pi; omitted term 4/7 ~ 0.571 so error < 4/7; true error 0.325 (>0.1)
  "madhava-series-error": {
    kind: "choice",
    correct: (() => {
      const s = 4 * (1 - 1 / 3 + 1 / 5);
      const err = s - Math.PI;
      const opts = [err < 0 && err > -4 / 7, err > 0 && err < 4 / 7, err > 0 && err < 0.1, err === 0];
      return opts.findIndex((o) => o);
    })(),
  },
  "madhava-series-third-term": { kind: "symbolic", f: ({ x }) => Math.pow(x, 5) / (5 * 4 * 3 * 2 * 1) },
  "madhava-series-history": { kind: "choice", correct: 3 },

  // perspective-geometry
  "perspective-geometry-tree-height": { kind: "numeric", value: () => (0.5 * 6) / 12 },
  "perspective-geometry-floor-row": { kind: "numeric", value: () => (1 * 1.6) / 4 },
  "perspective-geometry-fence": { kind: "numeric", value: () => 12 * (5 / 15) },
  "perspective-geometry-meeting": { kind: "choice", correct: 2 },
  "perspective-geometry-projection": { kind: "symbolic", f: ({ d, x, z }) => (x / z) * d },
  // lines parallel to the picture plane keep direction; level lines into depth and lines straight away converge
  "perspective-geometry-parallel": { kind: "choice", correct: 3 },

  // regiomontanus-trig
  "regiomontanus-trig-law-of-sines": { kind: "numeric", value: () => 10 / Math.sin(rad(40)) * Math.sin(rad(60)) },
  "regiomontanus-trig-law-of-cosines": { kind: "numeric", value: () => Math.sqrt(7 * 7 + 8 * 8 - 2 * 7 * 8 * Math.cos(rad(60))) },
  "regiomontanus-trig-spherical-side": { kind: "numeric", value: () => deg(Math.acos(Math.cos(rad(60)) * Math.cos(rad(45)))) },
  "regiomontanus-trig-third-angle": { kind: "numeric", value: () => 180 - (50 + 60) },
  "regiomontanus-trig-sphere-sum": { kind: "choice", correct: 2 },
  "regiomontanus-trig-cosine-rule-formula": { kind: "symbolic", f: ({ a, b, t }) => Math.hypot(a - b * Math.cos(t), b * Math.sin(t)) },

  // symbolic-algebra
  "symbolic-algebra-solve-linear": { kind: "numeric", value: () => { for (let x = -100; x <= 100; x += 0.25) if (4 * x + 7 === 31) return x; return NaN; } },
  "symbolic-algebra-rule-value": { kind: "numeric", value: () => 2 * 10 + 1 },
  "symbolic-algebra-other-root": { kind: "numeric", value: () => { for (let r = -50; r <= 50; r++) if (r * r - 9 * r + 14 === 0 && r !== 2) return r; return NaN; } },
  "symbolic-algebra-linear-formula": { kind: "symbolic", f: ({ a, b, c }) => (c - b) / a },
  "symbolic-algebra-difference-squares": { kind: "symbolic", f: ({ a, b }) => (a + b) ** 2 - (a - b) ** 2 },
  "symbolic-algebra-letter-meaning": { kind: "choice", correct: 1 },
  "symbolic-algebra-history": { kind: "choice", correct: 1 },
};
