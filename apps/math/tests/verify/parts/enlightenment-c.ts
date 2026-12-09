import type { VerifierMap } from "../types";

const squaresMod = (p: number): number[] => {
  const s = new Set<number>();
  for (let x = 1; x < p; x++) s.add((x * x) % p);
  return Array.from(s).sort((a, b) => a - b);
};

const fit = (pts: number[][]): { a: number; b: number } => {
  const n = pts.length;
  let sx = 0;
  let sy = 0;
  let sxy = 0;
  let sxx = 0;
  for (const [x, y] of pts) {
    sx += x;
    sy += y;
    sxy += x * y;
    sxx += x * x;
  }
  const b = (n * sxy - sx * sy) / (n * sxx - sx * sx);
  return { a: (sy - b * sx) / n, b };
};

// midpoint-rule integral of f over [lo, hi]
const integrate = (f: (x: number) => number, lo: number, hi: number): number => {
  const n = 200000;
  const h = (hi - lo) / n;
  let s = 0;
  for (let i = 0; i < n; i++) s += f(lo + (i + 0.5) * h) * h;
  return s;
};

export const VERIFY: VerifierMap = {
  // quadratic-reciprocity
  "quadratic-reciprocity-count-squares": { kind: "numeric", value: () => squaresMod(13).length },
  // squares mod 11 = {1,3,4,5,9}; options 2,6,3,7 -> only 3
  "quadratic-reciprocity-which-square": {
    kind: "choice",
    correct: [2, 6, 3, 7].findIndex((v) => squaresMod(11).indexOf(v) >= 0),
  },
  // 11 = 4 is a square mod 7; both 3 mod 4 so answers opposite; brute force: 7 not a square mod 11
  "quadratic-reciprocity-flip-three-mod-four": { kind: "choice", correct: squaresMod(11).indexOf(7) < 0 ? 0 : 1 },
  "quadratic-reciprocity-root-mod-19": {
    kind: "numeric",
    value: () => {
      for (let x = 1; x < 19; x++) if ((x * x) % 19 === 7) return x;
      return NaN;
    },
  },
  "quadratic-reciprocity-exponent": { kind: "symbolic", f: ({ p, q }) => ((p - 1) / 2) * ((q - 1) / 2) },
  "quadratic-reciprocity-solutions-mod-29": {
    kind: "numeric",
    value: () => {
      let c = 0;
      for (let x = 0; x < 29; x++) if ((x * x) % 29 === 5) c++;
      return c;
    },
  },

  // least-squares
  "least-squares-mean": {
    kind: "numeric",
    value: () => {
      let best = 0;
      let bestS = Infinity;
      for (let c = 0; c <= 10; c += 0.01) {
        const s = (2 - c) ** 2 + (4 - c) ** 2 + (9 - c) ** 2;
        if (s < bestS) {
          bestS = s;
          best = c;
        }
      }
      return Math.round(best * 100) / 100;
    },
  },
  "least-squares-total-error": {
    kind: "numeric",
    value: () => [[1, 1], [2, 2], [3, 2], [4, 4]].reduce((s, [x, y]) => s + (y - 0.9 * x) ** 2, 0),
  },
  "least-squares-slope": { kind: "numeric", value: () => fit([[0, 1], [1, 3], [2, 4]]).b },
  "least-squares-prediction": {
    kind: "numeric",
    value: () => {
      const { a, b } = fit([[0, 1], [1, 3], [2, 4]]);
      return a + b * 3;
    },
  },
  "least-squares-two-values": { kind: "symbolic", f: ({ p, q }) => (p + q) / 2 },
  // squares cancel nothing, are positive, weight big misses; not exact fit, not origin, not the only measure
  "least-squares-why-square": { kind: "choice", correct: 0 },
  // normal equation dS/da=0 -> residuals sum to zero
  "least-squares-residual-sum": { kind: "choice", correct: 2 },

  // fourier-series
  "fourier-series-period": { kind: "numeric", value: () => (2 * Math.PI) / 4 },
  "fourier-series-b1": {
    kind: "numeric",
    value: () => (1 / Math.PI) * (integrate((x) => Math.sin(x), 0, Math.PI) - integrate((x) => Math.sin(x), -Math.PI, 0)),
  },
  // b_2 = (1/pi)(int_0^pi sin2x - int_-pi^0 sin2x) = 0
  "fourier-series-even-harmonic": { kind: "choice", correct: 2 },
  "fourier-series-three-terms": {
    kind: "numeric",
    value: () => {
      const x = Math.PI / 2;
      return (4 / Math.PI) * (Math.sin(x) + Math.sin(3 * x) / 3 + Math.sin(5 * x) / 5);
    },
  },
  "fourier-series-coefficient-formula": {
    kind: "symbolic",
    f: ({ n }) => (1 / Math.PI) * (2 / n) * (1 - Math.cos(n * Math.PI)),
    domain: [1, 1],
  },
  "fourier-series-leibniz": {
    kind: "numeric",
    value: () => {
      // value of the bracket forced by (4/pi)*S = 1; cross-check with a long partial sum
      const forced = Math.PI / 4;
      let s = 0;
      for (let k = 0; k < 2000000; k++) s += (k % 2 === 0 ? 1 : -1) / (2 * k + 1);
      return Math.abs(s - forced) < 1e-5 ? forced : NaN;
    },
  },
  // Gibbs: overshoot persists at ~9% of jump, moves toward jump
  "fourier-series-gibbs": { kind: "choice", correct: 2 },

  // central-limit-theorem
  "central-limit-theorem-mean-of-sum": {
    kind: "numeric",
    value: () => {
      let m = 0;
      for (let f = 1; f <= 6; f++) m += f / 6;
      return 100 * m;
    },
  },
  "central-limit-theorem-sd-36-dice": {
    kind: "numeric",
    value: () => {
      let m = 0;
      let m2 = 0;
      for (let f = 1; f <= 6; f++) {
        m += f / 6;
        m2 += (f * f) / 6;
      }
      return Math.sqrt(36 * (m2 - m * m));
    },
  },
  "central-limit-theorem-standard-error": { kind: "symbolic", f: ({ s, n }) => Math.sqrt(n * s * s) / n },
  "central-limit-theorem-need-bell": { kind: "choice", correct: 1 },
  "central-limit-theorem-interval-95": { kind: "numeric", value: () => 1.96 * (16 / Math.sqrt(64)) },
  // Cauchy has no finite mean/variance
  "central-limit-theorem-cauchy": { kind: "choice", correct: 2 },
};
