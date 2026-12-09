import type { VerifierMap } from "../types";

/** Integrate y' = f(t, y) with classical RK4 from (t0, y0) to t1. */
const rk4 = (f: (t: number, y: number) => number, t0: number, y0: number, t1: number, n = 2000): number => {
  const h = (t1 - t0) / n;
  let t = t0;
  let y = y0;
  for (let i = 0; i < n; i++) {
    const k1 = f(t, y);
    const k2 = f(t + h / 2, y + (h * k1) / 2);
    const k3 = f(t + h / 2, y + (h * k2) / 2);
    const k4 = f(t + h, y + h * k3);
    y += (h * (k1 + 2 * k2 + 2 * k3 + k4)) / 6;
    t += h;
  }
  return y;
};

/** Coefficients of a product of power series truncated at degree n. */
const mul = (a: number[], b: number[], n: number): number[] => {
  const c = new Array<number>(n + 1).fill(0);
  for (let i = 0; i <= n; i++) for (let j = 0; i + j <= n; j++) c[i + j] += (a[i] ?? 0) * (b[j] ?? 0);
  return c;
};

export const VERIFY: VerifierMap = {
  // differential-equations-intro
  "differential-equations-intro-growth-value": { kind: "numeric", value: () => rk4((_t, y) => 3 * y, 0, 2, 1) },
  // y=e^{2t}: y'=2y. Others: 2e^t gives y, t^2 gives 2t != 2t^2, 2t gives 2 != 4t.
  "differential-equations-intro-solution-choice": { kind: "choice", correct: 1 },
  "differential-equations-intro-decay-value": { kind: "numeric", value: () => rk4((_t, y) => -0.5 * y, 0, 80, 2) },
  "differential-equations-intro-particular": { kind: "symbolic", f: ({ x }) => 5 * Math.exp(2 * x) },
  "differential-equations-intro-integrate-rate": { kind: "symbolic", f: ({ x }) => (x * x * x) / 3 + 1 },
  "differential-equations-intro-cooling": { kind: "numeric", value: () => rk4((_t, T) => -0.2 * (T - 20), 0, 90, 5) },

  // generating-functions
  "generating-functions-choose-two": {
    kind: "numeric",
    value: () => {
      let p = [1];
      for (let i = 0; i < 5; i++) p = mul(p, [1, 1], 5);
      return p[2];
    },
  },
  // 1/(1-x)=1+x+..., x/(1-x) starts at x, 1/(1+x) alternates, 1-x is finite
  "generating-functions-geometric-choice": { kind: "choice", correct: 0 },
  "generating-functions-two-dice-nine": {
    kind: "numeric",
    value: () => {
      let c = 0;
      for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a + b === 9) c++;
      return c;
    },
  },
  "generating-functions-powers-of-three": { kind: "symbolic", f: ({ x }) => 1 / (1 - 3 * x) },
  "generating-functions-fibonacci-ten": {
    kind: "numeric",
    value: () => {
      // coefficients of x/(1-x-x^2): c_n = c_{n-1}+c_{n-2} for n>=2, c_0=0, c_1=1
      const c = [0, 1];
      for (let n = 2; n <= 10; n++) c[n] = c[n - 1] + c[n - 2];
      return c[10];
    },
  },
  "generating-functions-linear-weights": {
    kind: "numeric",
    value: () => {
      const ones = new Array<number>(5).fill(1);
      return mul(ones, ones, 4)[4];
    },
  },

  // calculus-of-variations
  "calculus-of-variations-energy-parabola": {
    kind: "numeric",
    value: () => {
      const n = 100000;
      let s = 0;
      for (let i = 0; i < n; i++) {
        const x = (i + 0.5) / n;
        s += (2 * x) ** 2 / n;
      }
      return s;
    },
  },
  // Straight line is shortest but not quickest; steeper start gives early speed; fastest is a cycloid, not circle.
  "calculus-of-variations-fastest-choice": { kind: "choice", correct: 1 },
  // d/dx(2y') - 2y = 0 -> y'' = y
  "calculus-of-variations-el-choice": { kind: "choice", correct: 0 },
  // y''=1, y(0)=0, y(1)=0 -> y = x^2/2 + c x, c = -1/2
  "calculus-of-variations-extremal-symbolic": { kind: "symbolic", f: ({ x }) => (x * x) / 2 - x / 2 },
  "calculus-of-variations-line-extremal": { kind: "symbolic", f: ({ x }) => 3 * x },
  "calculus-of-variations-line-value": {
    kind: "numeric",
    value: () => {
      // brute-force: minimise discrete energy over perturbations y = 3x + a*sin(pi x); minimum should be at a=0
      const energy = (a: number) => {
        const n = 20000;
        let s = 0;
        for (let i = 0; i < n; i++) {
          const x = (i + 0.5) / n;
          const dy = 3 + a * Math.PI * Math.cos(Math.PI * x);
          s += (dy * dy) / n;
        }
        return s;
      };
      let best = Infinity;
      for (let a = -1; a <= 1; a += 0.05) best = Math.min(best, energy(a));
      return best;
    },
  },
};
