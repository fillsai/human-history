import { factorial, type VerifierMap } from "../types";

/** Generalized binomial coefficient C(r, k) by direct count-down. */
const gbin = (r: number, k: number): number => {
  let c = 1;
  for (let i = 0; i < k; i++) c = (c * (r - i)) / (i + 1);
  return c;
};
/** Central-difference derivative, used as an independent check of hand-derived slopes. */
const slope = (f: (x: number) => number, x: number): number => {
  const h = 1e-5;
  return (f(x + h) - f(x - h)) / (2 * h);
};
/** k-th derivative at a by repeated central differences (low k only). */
const round = (v: number, d: number): number => Math.round(v * 10 ** d) / 10 ** d;

export const VERIFY: VerifierMap = {
  // ---- binomial-series ----
  "binomial-series-sqrt-coeff": { kind: "numeric", value: () => gbin(0.5, 2) },
  // Series stops only when r is a nonnegative integer: r = 6 (index 2).
  "binomial-series-finite": {
    kind: "choice",
    correct: [0.5, -1, 6, -1.5].findIndex((r) => r >= 0 && Number.isInteger(r)),
  },
  "binomial-series-neg-two": { kind: "numeric", value: () => gbin(-2, 3) },
  "binomial-series-approx": {
    kind: "numeric",
    value: () => {
      let s = 0;
      for (let k = 0; k < 3; k++) s += gbin(0.5, k) * 0.1 ** k;
      return round(s, 4);
    },
  },
  "binomial-series-three-terms": {
    kind: "symbolic",
    f: ({ x }) => gbin(0.5, 0) + gbin(0.5, 1) * x + gbin(0.5, 2) * x * x,
  },
  "binomial-series-third-root": { kind: "numeric", value: () => round(gbin(1 / 3, 2), 3) },

  // ---- e-and-natural-log ----
  "e-and-natural-log-monthly": { kind: "numeric", value: () => round((1 + 1 / 12) ** 12, 2) },
  // Values climb 2, 2.25, ... and settle at e = sum of 1/k!.
  "e-and-natural-log-limit": {
    kind: "choice",
    correct: (() => {
      let e = 0;
      for (let k = 0; k < 20; k++) e += 1 / factorial(k);
      const n = 1e7;
      const v = (1 + 1 / n) ** n;
      return Math.abs(v - e) < 1e-6 && e > 2.7 && e < 2.75 ? 2 : -1;
    })(),
  },
  "e-and-natural-log-continuous": {
    kind: "numeric",
    value: () => {
      let e05 = 0;
      for (let k = 0; k < 25; k++) e05 += 0.5 ** k / factorial(k);
      return round(1000 * e05, 2);
    },
  },
  "e-and-natural-log-formula": { kind: "symbolic", f: ({ t }) => 500 * Math.exp(0.04 * t), domain: [0, 20] },
  // ln(e^3) + ln 1 = 3 + 0 (index 2).
  "e-and-natural-log-inverse": {
    kind: "choice",
    correct: [Math.exp(3), 4, 3, 0].findIndex((v) => Math.abs(Math.log(Math.exp(3)) + Math.log(1) - v) < 1e-9),
  },
  "e-and-natural-log-doubling": {
    kind: "numeric",
    value: () => {
      // bisection on e^(0.035 t) = 2
      let lo = 0;
      let hi = 100;
      for (let i = 0; i < 100; i++) {
        const mid = (lo + hi) / 2;
        if (Math.exp(0.035 * mid) < 2) lo = mid;
        else hi = mid;
      }
      return round(lo, 1);
    },
  },

  // ---- differentiation-rules ----
  "differentiation-rules-product-slope": {
    kind: "numeric",
    value: () => Math.round(slope((x) => x * x * (3 * x + 1), 2)),
  },
  "differentiation-rules-chain": { kind: "symbolic", f: ({ x }) => 15 * (3 * x + 1) ** 4 },
  // Product rule: f'g + fg' (index 2).
  "differentiation-rules-which-product": {
    kind: "choice",
    correct: (() => {
      // test with f = x^2, g = x^3 at x = 2: true (fg)' = 5 x^4 = 80
      const x = 2;
      const truth = slope((t) => t ** 2 * t ** 3, x);
      const f = x ** 2;
      const g = x ** 3;
      const fp = 2 * x;
      const gp = 3 * x ** 2;
      const cands = [fp * gp, fp * g - f * gp, fp * g + f * gp, fp + gp];
      return cands.findIndex((c) => Math.abs(c - truth) < 1e-3);
    })(),
  },
  "differentiation-rules-quotient": {
    kind: "numeric",
    value: () => round(slope((x) => x / (x + 1), 1), 6),
  },
  "differentiation-rules-product-symbolic": { kind: "symbolic", f: ({ x }) => 4 * x ** 3 + 6 * x ** 2 },
  "differentiation-rules-sqrt-chain": {
    kind: "numeric",
    value: () => round(slope((x) => Math.sqrt(x * x + 1), 2), 3),
  },

  // ---- taylor-series ----
  "taylor-series-exp-coeff": { kind: "numeric", value: () => round(1 / factorial(3), 3) },
  "taylor-series-sin-approx": { kind: "numeric", value: () => round(0.5 - 0.5 ** 3 / factorial(3), 4) },
  // cos: 1 - x^2/2! + x^4/4! (index 1).
  "taylor-series-cos-start": {
    kind: "choice",
    correct: (() => {
      const x = 0.1;
      const cands = [
        x - x ** 3 / 6 + x ** 5 / 120,
        1 - x ** 2 / 2 + x ** 4 / 24,
        1 + x + x ** 2 / 2,
        1 - x ** 2 / 6 + x ** 4 / 120,
      ];
      const err = cands.map((c) => Math.abs(c - Math.cos(x)));
      return err.indexOf(Math.min(...err));
    })(),
  },
  "taylor-series-ln-poly": {
    kind: "symbolic",
    f: ({ x }) => {
      const u = x - 1;
      // derivatives of ln at 1: 0, 1, -1, 2 divided by k!
      return 0 + (1 / 1) * u + (-1 / 2) * u * u + (2 / 6) * u ** 3;
    },
    domain: [0.5, 1.5],
  },
  // x^4 about 1: coefficient of (x-1)^2 is C(4,2) = 6 via expansion of (1+u)^4.
  "taylor-series-quartic-centre": {
    kind: "numeric",
    value: () => {
      const f2 = (x: number) => slope((t) => slope((s) => s ** 4, t), x);
      return Math.round(f2(1) / 2);
    },
  },
  // Terms 2^k/k grow, so the series diverges at x=3 yet ln 3 exists (index 1).
  "taylor-series-limits": {
    kind: "choice",
    correct: (() => {
      let sum = 0;
      let prev = 0;
      for (let k = 1; k <= 60; k++) {
        prev = sum;
        sum += ((k % 2 ? 1 : -1) * 2 ** k) / k;
      }
      const diverges = Math.abs(sum - prev) > 1e6;
      return diverges && Number.isFinite(Math.log(3)) ? 1 : -1;
    })(),
  },
};
