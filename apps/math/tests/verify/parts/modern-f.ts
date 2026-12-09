import type { VerifierMap } from "../types";

const logistic = (r: number, x0: number, n: number): number => {
  let x = x0;
  for (let i = 0; i < n; i++) x = r * x * (1 - x);
  return x;
};

// Direct DFT bin k of a real list, returned as [re, im].
const dft = (x: number[], k: number): [number, number] => {
  let re = 0;
  let im = 0;
  const N = x.length;
  for (let n = 0; n < N; n++) {
    const a = (-2 * Math.PI * k * n) / N;
    re += x[n] * Math.cos(a);
    im += x[n] * Math.sin(a);
  }
  return [re, im];
};

const T = (n: number): number => (n <= 1 ? 0 : 2 * T(n / 2) + n / 2);

export const VERIFY: VerifierMap = {
  // nonstandard-analysis: st of the difference quotient equals the real limit as h -> 0
  "nonstandard-analysis-slope-x2": {
    kind: "numeric",
    value: () => {
      const h = 1e-7;
      return Math.round((((5 + h) ** 2 - 25) / h) * 1e4) / 1e4;
    },
  },
  "nonstandard-analysis-positive-infinitesimal": { kind: "choice", correct: 1 },
  "nonstandard-analysis-slope-x3": {
    kind: "symbolic",
    f: ({ x }) => {
      const h = 1e-6;
      return ((x + h) ** 3 - (x - h) ** 3) / (2 * h);
    },
  },
  "nonstandard-analysis-ratio": {
    kind: "numeric",
    value: () => {
      const e = 1e-9;
      return Math.round((5 * e * e + 2 * e) / e);
    },
  },
  "nonstandard-analysis-infinite-ratio": {
    kind: "numeric",
    value: () => {
      const H = 1e8;
      return Math.round((3 * H * H + H) / (H * H + 5));
    },
  },
  "nonstandard-analysis-standard-part-fact": { kind: "choice", correct: 2 },

  // chaos-theory
  "chaos-theory-logistic-step": { kind: "numeric", value: () => logistic(3.2, 0.5, 2) },
  "chaos-theory-logistic-r4": { kind: "numeric", value: () => logistic(4, 0.2, 2) },
  "chaos-theory-not-random": { kind: "choice", correct: 1 },
  "chaos-theory-doubling-steps": {
    kind: "numeric",
    value: () => {
      let e = 1 / 1024;
      let n = 0;
      while (e < 0.5) {
        e *= 2;
        n++;
      }
      return n;
    },
  },
  "chaos-theory-fixed-point": {
    kind: "numeric",
    value: () => {
      let x = 0.3;
      for (let i = 0; i < 2000; i++) x = 2.5 * x * (1 - x);
      return x;
    },
  },
  "chaos-theory-logistic-slope": {
    kind: "symbolic",
    f: ({ r, x }) => {
      const f = (t: number): number => r * t * (1 - t);
      const h = 1e-6;
      return (f(x + h) - f(x - h)) / (2 * h);
    },
  },
  "chaos-theory-lyapunov": { kind: "numeric", value: () => Math.round(Math.log(2) * 100) / 100 },

  // forcing-continuum
  "forcing-continuum-subsets": {
    kind: "symbolic",
    // each member in or out: product of n factors of 2 (non-integer n via exp/log continuation)
    f: ({ n }) => Math.exp(n * Math.log(2)),
  },
  "forcing-continuum-conditions": {
    kind: "numeric",
    value: () => {
      let c = 0;
      for (let a = 0; a < 2; a++)
        for (let b = 0; b < 2; b++)
          for (let d = 0; d < 2; d++) for (let e = 0; e < 2; e++) c++;
      return c;
    },
  },
  "forcing-continuum-what-ch-says": { kind: "choice", correct: 2 },
  "forcing-continuum-who-showed-what": { kind: "choice", correct: 1 },
  "forcing-continuum-years-gap": { kind: "numeric", value: () => 1963 - 1900 },
  "forcing-continuum-consistency": { kind: "choice", correct: 2 },

  // fast-fourier-transform
  "fast-fourier-transform-direct-cost": { kind: "numeric", value: () => 1024 * 1024 },
  "fast-fourier-transform-fast-cost": {
    kind: "numeric",
    value: () => {
      let l = 0;
      for (let m = 1024; m > 1; m /= 2) l++;
      return 1024 * l;
    },
  },
  "fast-fourier-transform-speedup": {
    kind: "numeric",
    value: () => (1024 * 1024) / (1024 * Math.log2(1024)),
  },
  "fast-fourier-transform-x2": { kind: "numeric", value: () => dft([1, 2, 3, 4], 2)[0] },
  "fast-fourier-transform-why-fast": { kind: "choice", correct: 2 },
  "fast-fourier-transform-gauss": { kind: "choice", correct: 1 },
  "fast-fourier-transform-recurrence": { kind: "numeric", value: () => T(16) },
  "fast-fourier-transform-formula": { kind: "symbolic", f: ({ n }) => (n / 2) * Math.log2(n), domain: [2, 64] },
};
