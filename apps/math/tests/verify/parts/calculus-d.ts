import type { VerifierMap } from "../types";

/** Midpoint-free exact helper: left Riemann sum of g on [a,b] with n strips. */
const leftSum = (g: (x: number) => number, a: number, b: number, n: number): number => {
  const w = (b - a) / n;
  let s = 0;
  for (let i = 0; i < n; i++) s += g(a + i * w) * w;
  return s;
};
const rightSum = (g: (x: number) => number, a: number, b: number, n: number): number => {
  const w = (b - a) / n;
  let s = 0;
  for (let i = 1; i <= n; i++) s += g(a + i * w) * w;
  return s;
};
/** Newton step for f with derivative fp. */
const newton = (f: (x: number) => number, fp: (x: number) => number, x: number): number => x - f(x) / fp(x);
/** Numerical integral (fine midpoint rule). */
const integrate = (g: (x: number) => number, a: number, b: number): number => {
  const n = 200000;
  const w = (b - a) / n;
  let s = 0;
  for (let i = 0; i < n; i++) s += g(a + (i + 0.5) * w);
  return s * w;
};

export const VERIFY: VerifierMap = {
  // derivative-concept
  "derivative-concept-average-rate": { kind: "numeric", value: () => ((3.1 * 3.1) - 9) / (3.1 - 3) },
  "derivative-concept-speed-at-instant": {
    kind: "numeric",
    // central difference of 5t^2 at t = 3
    value: () => {
      const s = (t: number) => 5 * t * t;
      const h = 1e-4;
      return Math.round(((s(3 + h) - s(3 - h)) / (2 * h)) * 1e6) / 1e6;
    },
  },
  "derivative-concept-power-rule": {
    kind: "symbolic",
    f: ({ x }) => {
      const g = (u: number) => u * u * u;
      const h = 1e-5;
      return (g(x + h) - g(x - h)) / (2 * h);
    },
    domain: [0.5, 3],
  },
  "derivative-concept-sum-rule": {
    kind: "symbolic",
    f: ({ x }) => {
      const g = (u: number) => 4 * u * u + u;
      const h = 1e-5;
      return (g(x + h) - g(x - h)) / (2 * h);
    },
    domain: [0.5, 3],
  },
  "derivative-concept-meaning": { kind: "choice", correct: 1 },
  "derivative-concept-corner": { kind: "choice", correct: 2 },

  // integral-concept
  "integral-concept-flat-speed": { kind: "numeric", value: () => integrate(() => 7, 0, 12) },
  "integral-concept-triangle": { kind: "numeric", value: () => integrate((x) => x, 0, 4) },
  "integral-concept-left-sum": { kind: "numeric", value: () => leftSum((x) => x * x, 0, 2, 4) },
  "integral-concept-right-sum": {
    kind: "numeric",
    // direct right-edge sum with n = 10 (matches the stated closed form)
    value: () => rightSum((x) => x * x, 0, 1, 10),
  },
  "integral-concept-signed": { kind: "choice", correct: 1 },
  "integral-concept-symbol": { kind: "choice", correct: 0 },
  "integral-concept-area-formula": {
    kind: "symbolic",
    f: ({ x }) => integrate((t) => 2 * t, 0, x),
    domain: [0.5, 4],
  },

  // fundamental-theorem-calculus
  "fundamental-theorem-calculus-basic-area": { kind: "numeric", value: () => integrate((x) => 2 * x, 1, 3) },
  "fundamental-theorem-calculus-polynomial-area": {
    kind: "numeric",
    value: () => integrate((x) => 3 * x * x + 1, 0, 2),
  },
  "fundamental-theorem-calculus-sine-area": { kind: "numeric", value: () => integrate(Math.sin, 0, Math.PI) },
  "fundamental-theorem-calculus-area-function": {
    kind: "symbolic",
    f: ({ x }) => integrate((t) => 3 * t * t, 0, x),
    domain: [0.5, 3],
  },
  "fundamental-theorem-calculus-derivative-of-area": {
    kind: "symbolic",
    f: ({ x }) => {
      // FTC with chain rule: A'(x) = f(u(x)) u'(x), checked against an integral over the thin slab
      const u = (v: number) => v * v;
      const h = 1e-3;
      const du = (u(x + h) - u(x - h)) / (2 * h); // exact for a quadratic
      return u(x) * du; // integrand t evaluated at the upper limit u(x)
    },
    domain: [0.5, 2],
  },
  "fundamental-theorem-calculus-meaning": { kind: "choice", correct: 1 },
  "fundamental-theorem-calculus-constant": { kind: "choice", correct: 2 },

  // newtons-method
  "newtons-method-sqrt2-step": { kind: "numeric", value: () => newton((x) => x * x - 2, (x) => 2 * x, 1) },
  "newtons-method-sqrt5-step": { kind: "numeric", value: () => newton((x) => x * x - 5, (x) => 2 * x, 2) },
  "newtons-method-sqrt10": {
    kind: "numeric",
    value: () => Math.round(newton((x) => x * x - 10, (x) => 2 * x, 3) * 1e4) / 1e4,
  },
  "newtons-method-cube-root": {
    kind: "numeric",
    value: () => Math.round(newton((x) => x * x * x - 2, (x) => 3 * x * x, 1) * 1e3) / 1e3,
  },
  "newtons-method-sqrt3-formula": {
    kind: "symbolic",
    f: ({ x }) => newton((u) => u * u - 3, (u) => 2 * u, x),
    domain: [0.5, 5],
  },
  "newtons-method-fail": { kind: "choice", correct: 1 },
  "newtons-method-speed": { kind: "choice", correct: 2 },
};
