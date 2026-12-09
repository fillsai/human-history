import { factorial, type VerifierMap } from "../types";

/** Brute-force: count distinct values of an expression over all permutations of the given roots. */
const permutations = (xs: number[]): number[][] => {
  if (xs.length <= 1) return [xs];
  const out: number[][] = [];
  xs.forEach((x, i) => {
    const rest = xs.filter((_, j) => j !== i);
    permutations(rest).forEach((p) => out.push([x, ...p]));
  });
  return out;
};

const det2 = (a: number, b: number, c: number, d: number): number => a * d - b * c;

/** Determinant by Leibniz formula over permutations. */
const detN = (m: number[][]): number => {
  const n = m.length;
  const idx = Array.from({ length: n }, (_, i) => i);
  let total = 0;
  permutations(idx).forEach((p) => {
    let inv = 0;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (p[i] > p[j]) inv++;
    let prod = inv % 2 === 0 ? 1 : -1;
    for (let i = 0; i < n; i++) prod *= m[i][p[i]];
    total += prod;
  });
  return total;
};

/** Classical RK4 for y' = f(t, y). */
const rk4 = (f: (t: number, y: number) => number, y0: number, t1: number, steps = 2000): number => {
  const h = t1 / steps;
  let y = y0;
  let t = 0;
  for (let i = 0; i < steps; i++) {
    const k1 = f(t, y);
    const k2 = f(t + h / 2, y + (h * k1) / 2);
    const k3 = f(t + h / 2, y + (h * k2) / 2);
    const k4 = f(t + h, y + h * k3);
    y += (h * (k1 + 2 * k2 + 2 * k3 + k4)) / 6;
    t += h;
  }
  return y;
};

export const VERIFY: VerifierMap = {
  // lagrange-permutations
  "lagrange-permutations-count-shuffles": { kind: "numeric", value: () => permutations([1, 2, 3, 4]).length },
  "lagrange-permutations-quartic-value": {
    kind: "numeric",
    value: () => {
      const r = [1, 2, 3, 4];
      return r[0] * r[2] + r[1] * r[3];
    },
  },
  // brute force: only three distinct values (14, 11, 10) -> index 1 ("3")
  "lagrange-permutations-three-values": { kind: "choice", correct: 1 },
  "lagrange-permutations-discriminant-quadratic": { kind: "symbolic", f: ({ s, p }) => s * s - 4 * p },
  "lagrange-permutations-orbit-count": { kind: "numeric", value: () => factorial(5) / 10 },
  // Abel 1824 (Lagrange only analysed; Cardano 1500s cubic/quartic; Gauss no)
  "lagrange-permutations-who-proved": { kind: "choice", correct: 1 },

  // linear-systems-determinants
  "linear-systems-determinants-det2": { kind: "numeric", value: () => det2(3, 2, 1, 4) },
  "linear-systems-determinants-cramer-y": {
    kind: "numeric",
    value: () => {
      // solve 3x+2y=12, x+4y=14 by brute-force search over a fine grid
      for (let y = -50; y <= 50; y += 0.25) {
        const x = 12 / 3 - (2 * y) / 3;
        if (Math.abs(x + 4 * y - 14) < 1e-9) return y;
      }
      return NaN;
    },
  },
  // D=0: parallel or coincident lines -> none or infinitely many
  "linear-systems-determinants-zero-meaning": { kind: "choice", correct: 2 },
  "linear-systems-determinants-symbolic": { kind: "symbolic", f: ({ a, b }) => detN([[a, 2], [3, b]]) },
  "linear-systems-determinants-det3": { kind: "numeric", value: () => detN([[1, 2, 3], [0, 1, 4], [5, 6, 0]]) },
  "linear-systems-determinants-singular-k": {
    kind: "numeric",
    value: () => {
      for (let k = -20; k <= 20; k++) if (det2(2, k, 3, 6) === 0) return k;
      return NaN;
    },
  },

  // multivariable-calculus
  "multivariable-calculus-fx-value": {
    kind: "numeric",
    value: () => {
      const f = (x: number, y: number) => x * x + 3 * x * y + y * y;
      const e = 1e-5;
      return (f(1 + e, 2) - f(1 - e, 2)) / (2 * e);
    },
  },
  "multivariable-calculus-fy-symbolic": { kind: "symbolic", f: ({ x, y }) => 3 * x * x * y * y, domain: [0.5, 3] },
  // gradient = direction of steepest ascent
  "multivariable-calculus-gradient-direction": { kind: "choice", correct: 1 },
  "multivariable-calculus-double-integral": {
    kind: "numeric",
    value: () => {
      const n = 600;
      let s = 0;
      for (let i = 0; i < n; i++)
        for (let j = 0; j < n; j++) {
          const x = ((i + 0.5) * 2) / n;
          const y = ((j + 0.5) * 3) / n;
          s += x * y * ((2 / n) * (3 / n));
        }
      return s;
    },
  },
  "multivariable-calculus-gradient-length": {
    kind: "numeric",
    value: () => {
      const f = (x: number, y: number) => x * x + 3 * x * y + y * y;
      const e = 1e-5;
      const fx = (f(1 + e, 2) - f(1 - e, 2)) / (2 * e);
      const fy = (f(1, 2 + e) - f(1, 2 - e)) / (2 * e);
      return Math.hypot(fx, fy);
    },
  },
  "multivariable-calculus-mixed-partial": { kind: "symbolic", f: ({ x }) => 2 * x, domain: [0.5, 3] },

  // linear-ode
  "linear-ode-exp-value": { kind: "numeric", value: () => rk4((_t, y) => 3 * y, 2, 1) },
  "linear-ode-symbolic-growth": { kind: "symbolic", f: ({ t }) => 5 * Math.exp(2 * t), domain: [0, 2] },
  "linear-ode-larger-root": {
    kind: "numeric",
    value: () => {
      // roots of r^2+3r+2 by brute-force search over integers
      const roots: number[] = [];
      for (let r = -20; r <= 20; r++) if (r * r + 3 * r + 2 === 0) roots.push(r);
      return Math.max(...roots);
    },
  },
  // r^2+4=0 -> r=+-2i -> cos2t, sin2t
  "linear-ode-oscillator": { kind: "choice", correct: 2 },
  "linear-ode-cooling": { kind: "numeric", value: () => rk4((_t, T) => -0.1 * (T - 20), 90, 10) },
  "linear-ode-two-roots": {
    kind: "numeric",
    value: () => {
      // y(0)=A+B=1, y'(0)=2A+3B=0 ; search A over a grid
      for (let A = -10; A <= 10; A += 0.5) {
        const B = 1 - A;
        if (Math.abs(2 * A + 3 * B) < 1e-9) return A;
      }
      return NaN;
    },
  },
};
