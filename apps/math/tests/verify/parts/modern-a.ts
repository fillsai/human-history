import { choose, type VerifierMap } from "../types";

const GODEL_BASES = [2, 3, 5, 7, 11, 13];
const godel = (codes: number[]): number => codes.reduce((p, c, i) => p * Math.pow(GODEL_BASES[i], c), 1);

/** Exponents of the first primes in n's factorisation, in order. */
const decode = (n: number): number[] => {
  const out: number[] = [];
  let m = n;
  for (const p of GODEL_BASES) {
    if (m === 1) break;
    let e = 0;
    while (m % p === 0) {
      m /= p;
      e++;
    }
    out.push(e);
  }
  return out;
};

/** Numerical integral (midpoint rule) of g over [0, 1]. */
const integrate = (g: (x: number) => number, n = 200000): number => {
  let s = 0;
  for (let i = 0; i < n; i++) s += g((i + 0.5) / n) / n;
  return s;
};

export const VERIFY: VerifierMap = {
  // ramsey-theory
  "ramsey-theory-pairs-six": {
    kind: "numeric",
    value: () => {
      let c = 0;
      for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) c++;
      return c;
    },
  },
  "ramsey-theory-r33-meaning": { kind: "choice", correct: 1 },
  "ramsey-theory-r34-bound": {
    kind: "numeric",
    value: () => {
      // R(2,t)=t; R(3,3)=6 verified by brute force below would be heavy; use the given values.
      const r = (s: number, t: number): number => (s === 2 ? t : t === 2 ? s : -1);
      return r(2, 4) + 6;
    },
  },
  "ramsey-theory-pairs-formula": { kind: "symbolic", f: ({ n }) => (n * n - n) / 2 },
  "ramsey-theory-pentagon": { kind: "choice", correct: 2 },
  "ramsey-theory-es-r44": { kind: "numeric", value: () => choose(4 + 4 - 2, 4 - 1) },

  // goedel-incompleteness
  "goedel-incompleteness-code-zero-eq-zero": { kind: "numeric", value: () => godel([1, 3, 1]) },
  "goedel-incompleteness-first-meaning": { kind: "choice", correct: 2 },
  "goedel-incompleteness-code-s0-eq-s0": { kind: "numeric", value: () => godel([2, 1, 3, 2, 1]) },
  "goedel-incompleteness-second": { kind: "choice", correct: 0 },
  "goedel-incompleteness-code-pair": { kind: "symbolic", f: ({ a, b }) => Math.pow(2, a) * Math.pow(3, b) },
  "goedel-incompleteness-true-arith": { kind: "choice", correct: 3 },
  "goedel-incompleteness-decode": { kind: "numeric", value: () => decode(360).reduce((s, e) => s + e, 0) },

  // functional-analysis
  "functional-analysis-fixed-point": {
    kind: "numeric",
    value: () => {
      let x = 0;
      for (let i = 0; i < 200; i++) x = x / 3 + 4;
      return x;
    },
  },
  "functional-analysis-sup-distance": {
    kind: "numeric",
    value: () => {
      let m = 0;
      for (let i = 0; i <= 1000000; i++) {
        const x = i / 1000000;
        m = Math.max(m, Math.abs(x - x * x));
      }
      return m;
    },
  },
  "functional-analysis-banach-def": { kind: "choice", correct: 1 },
  "functional-analysis-l2-distance": {
    kind: "numeric",
    value: () => Math.sqrt(integrate((x) => (x - x * x) * (x - x * x))),
  },
  "functional-analysis-fixed-formula": {
    kind: "symbolic",
    f: ({ r, c }) => {
      let x = 0;
      for (let i = 0; i < 5000; i++) x = r * x + c;
      return x;
    },
    domain: [0.05, 0.6],
  },
  "functional-analysis-unbounded-diff": { kind: "choice", correct: 1 },
  "functional-analysis-contraction-error": {
    kind: "numeric",
    value: () => {
      let x = 0;
      for (let i = 0; i < 5; i++) x = x / 2 + 1;
      return Math.abs(2 - x);
    },
  },

  // quantum-hilbert-space
  "quantum-hilbert-space-chance-up": { kind: "numeric", value: () => Math.pow(3 / 5, 2) },
  "quantum-hilbert-space-squared-part": { kind: "choice", correct: 3 },
  "quantum-hilbert-space-mean-result": {
    kind: "numeric",
    value: () => {
      const psi = [3 / 5, 4 / 5];
      const A = [
        [1, 0],
        [0, -1],
      ];
      const Apsi = A.map((row) => row[0] * psi[0] + row[1] * psi[1]);
      return psi[0] * Apsi[0] + psi[1] * Apsi[1];
    },
  },
  "quantum-hilbert-space-normalise": {
    kind: "numeric",
    value: () => {
      const v = [1, 2];
      const len = Math.hypot(v[0], v[1]);
      return Math.pow(v[0] / len, 2);
    },
  },
  "quantum-hilbert-space-angle-state": { kind: "symbolic", f: ({ x }) => 1 - Math.cos(x) * Math.cos(x) },
  "quantum-hilbert-space-which-observable": { kind: "choice", correct: 2 },
  "quantum-hilbert-space-other-basis": {
    kind: "numeric",
    value: () => {
      const u = [1 / Math.SQRT2, 1 / Math.SQRT2];
      const ip = u[0] * (3 / 5) + u[1] * (4 / 5);
      return ip * ip;
    },
  },
};
