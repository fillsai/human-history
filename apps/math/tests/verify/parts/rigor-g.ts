import type { VerifierMap } from "../types";

const dot = (a: number[], b: number[]): number => a.reduce((s, x, i) => s + x * b[i], 0);

/** Two-step chance from S to R for the weather chain, by matrix multiplication. */
const weatherP = [
  [0.8, 0.2],
  [0.4, 0.6],
];

export const VERIFY: VerifierMap = {
  // lebesgue-measure
  "lebesgue-measure-union": { kind: "numeric", value: () => 1 + (2.5 - 2) + 0 },
  "lebesgue-measure-cover": {
    kind: "numeric",
    value: () => {
      let s = 0;
      for (let n = 1; n <= 200; n++) s += 0.3 / Math.pow(2, n);
      return s;
    },
  },
  // Rationals are countable, null set: integral 1*0 + 0*1 = 0 -> option "0" (index 2).
  "lebesgue-measure-dirichlet": { kind: "choice", correct: 2 },
  "lebesgue-measure-sorting": { kind: "symbolic", f: ({ c, d, m, n }) => c * m + d * n },
  // Removed total is 1, so measure 0 (index 3).
  "lebesgue-measure-cantor": { kind: "choice", correct: 3 },
  "lebesgue-measure-layers": {
    kind: "numeric",
    value: () => {
      const N = 200000;
      let s = 0;
      for (let i = 0; i < N; i++) s += 1 - Math.sqrt((i + 0.5) / N);
      return s / N;
    },
  },

  // inner-product-spaces
  "inner-product-spaces-dot": { kind: "numeric", value: () => dot([1, 2, 3], [4, -5, 6]) },
  "inner-product-spaces-length": { kind: "numeric", value: () => Math.sqrt(dot([2, 3, 6], [2, 3, 6])) },
  // (1,2).(2,-1)=0 only (index 1).
  "inner-product-spaces-orthogonal": { kind: "choice", correct: 1 },
  "inner-product-spaces-symbolic": { kind: "symbolic", f: ({ a, b }) => dot([a, 2], [3, b]) },
  "inner-product-spaces-projection": { kind: "numeric", value: () => dot([2, 3], [1, 1]) / dot([1, 1], [1, 1]) },
  // Cauchy-Schwarz (index 1).
  "inner-product-spaces-cs": { kind: "choice", correct: 1 },

  // metric-spaces
  "metric-spaces-taxi": { kind: "numeric", value: () => Math.abs(4 - 1) + Math.abs(6 - 2) },
  "metric-spaces-max": { kind: "numeric", value: () => Math.max(Math.abs(-1 - 3), Math.abs(5 - 2)) },
  // (x-y)^2 violates triangle inequality (index 1).
  "metric-spaces-fail": { kind: "choice", correct: 1 },
  "metric-spaces-sup": {
    kind: "numeric",
    value: () => {
      let m = 0;
      for (let i = 0; i <= 100000; i++) {
        const x = i / 100000;
        m = Math.max(m, Math.abs(x - x * x));
      }
      return m;
    },
  },
  "metric-spaces-symbolic": { kind: "symbolic", f: ({ x, y }) => Math.abs(x - 1) + Math.abs(y - 1), domain: [1, 5] },
  // Ball of radius 1/2 is only {p} (index 1).
  "metric-spaces-discrete": { kind: "choice", correct: 1 },

  // markov-chains
  "markov-chains-two-step": {
    kind: "numeric",
    value: () => {
      let s = 0;
      for (let k = 0; k < 2; k++) s += weatherP[0][k] * weatherP[k][1];
      return s;
    },
  },
  "markov-chains-stationary": {
    kind: "numeric",
    value: () => {
      let v = [1, 0];
      for (let i = 0; i < 500; i++) v = [v[0] * weatherP[0][0] + v[1] * weatherP[1][0], v[0] * weatherP[0][1] + v[1] * weatherP[1][1]];
      return v[0];
    },
  },
  "markov-chains-spell": {
    kind: "numeric",
    value: () => {
      // E[length] = sum_{k>=1} k * 0.8^(k-1) * 0.2
      let s = 0;
      for (let k = 1; k < 5000; k++) s += k * Math.pow(0.8, k - 1) * 0.2;
      return s;
    },
  },
  "markov-chains-property": { kind: "choice", correct: 2 },
  "markov-chains-symbolic": { kind: "symbolic", f: ({ p, q }) => p * p + (1 - p) * q, domain: [0, 1] },
  // Periodic: stationary (1/2,1/2), P^n does not converge (index 2).
  "markov-chains-periodic": { kind: "choice", correct: 2 },
};
