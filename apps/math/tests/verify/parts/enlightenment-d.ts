import type { VerifierMap } from "../types";

const cbrt = (v: number): number => (v < 0 ? -Math.pow(-v, 1 / 3) : Math.pow(v, 1 / 3));

// Numerical contour integral of g around |z| = r (anticlockwise), trapezoid rule on the angle.
const loop = (g: (re: number, im: number) => [number, number], r: number): [number, number] => {
  const n = 20000;
  let sr = 0;
  let si = 0;
  for (let k = 0; k < n; k++) {
    const th = (2 * Math.PI * k) / n;
    const zr = r * Math.cos(th);
    const zi = r * Math.sin(th);
    const dzr = -r * Math.sin(th);
    const dzi = r * Math.cos(th);
    const [fr, fi] = g(zr, zi);
    sr += fr * dzr - fi * dzi;
    si += fr * dzi + fi * dzr;
  }
  const h = (2 * Math.PI) / n;
  return [sr * h, si * h];
};

export const VERIFY: VerifierMap = {
  // cauchy-limits
  "cauchy-limits-factor": {
    kind: "numeric",
    value: () => {
      // after cancelling (x-2): the quotient equals x+2; take it at x = 2
      const q = (x: number) => (x * x - 4) / (x - 2);
      return Math.round(q(2 + 1e-7));
    },
  },
  "cauchy-limits-meaning": { kind: "choice", correct: 1 },
  "cauchy-limits-delta-numeric": { kind: "numeric", value: () => 0.06 / 3 },
  "cauchy-limits-delta-symbolic": { kind: "symbolic", f: ({ t }) => t / 5 },
  "cauchy-limits-sequence-n": {
    kind: "numeric",
    value: () => {
      let last = 0;
      for (let n = 1; n < 5000; n++) if (!(1 / (n + 1) < 0.001)) last = n;
      return last + 1;
    },
  },
  "cauchy-limits-discontinuity": { kind: "choice", correct: 2 },

  // fourier-heat
  "fourier-heat-steady": { kind: "numeric", value: () => 0 + ((100 - 0) / 1) * 0.3 },
  "fourier-heat-sign": { kind: "choice", correct: 0 },
  "fourier-heat-decay": { kind: "numeric", value: () => Math.exp(-9 * 0.1) },
  "fourier-heat-point": {
    kind: "numeric",
    value: () => {
      const x = Math.PI / 2;
      const t = 0.5;
      return Math.exp(-t) * Math.sin(x) + 3 * Math.exp(-4 * t) * Math.sin(2 * x);
    },
  },
  "fourier-heat-symbolic": { kind: "symbolic", f: ({ x, t }) => Math.sin(2 * x) * Math.exp(-4 * t) },
  "fourier-heat-time": {
    kind: "numeric",
    value: () => {
      // k * n^2 * t = 1 with k = 0.5, n = 1
      for (let t = 0; t < 10; t += 0.0005) if (Math.exp(-0.5 * t) <= Math.exp(-1) + 1e-12) return Math.round(t * 1000) / 1000;
      return NaN;
    },
  },

  // abel-ruffini
  "abel-ruffini-quadratic": {
    kind: "numeric",
    value: () => {
      const [a, b, c] = [1, -5, 6];
      return Math.max((-b + Math.sqrt(b * b - 4 * a * c)) / (2 * a), (-b - Math.sqrt(b * b - 4 * a * c)) / (2 * a));
    },
  },
  "abel-ruffini-meaning": { kind: "choice", correct: 2 },
  "abel-ruffini-shuffles": {
    kind: "numeric",
    value: () => {
      const perms = (a: number[]): number[][] =>
        a.length <= 1 ? [a] : a.flatMap((v, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map((p) => [v, ...p]));
      return perms([1, 2, 3, 4]).length;
    },
  },
  "abel-ruffini-cardano-d": { kind: "symbolic", f: ({ p, q }) => (q * q) / 4 + (p * p * p) / 27 },
  "abel-ruffini-cardano-value": { kind: "numeric", value: () => cbrt(10 + Math.sqrt(108)) + cbrt(10 - Math.sqrt(108)) },
  "abel-ruffini-real-roots": {
    kind: "choice",
    // count sign changes of x^5 - 6x + 3 on a fine grid
    correct: (() => {
      const f = (x: number) => x ** 5 - 6 * x + 3;
      let c = 0;
      for (let x = -3; x < 3; x += 0.001) if (f(x) * f(x + 0.001) < 0) c++;
      return ["1", "3", "5", "0"].indexOf(String(c));
    })(),
  },

  // complex-analysis-cauchy
  "complex-analysis-cauchy-circle-1z": {
    kind: "numeric",
    value: () => {
      // 1/z = (x - iy)/(x^2+y^2)
      const [, im] = loop((x, y) => [x / (x * x + y * y), -y / (x * x + y * y)], 1);
      // (re + i im)/(2 pi i) has real part im/(2 pi)
      return im / (2 * Math.PI);
    },
  },
  // z^2 analytic; conj z, |z|, Re z fail Cauchy-Riemann
  "complex-analysis-cauchy-analytic": { kind: "choice", correct: 1 },
  "complex-analysis-cauchy-v-part": { kind: "symbolic", f: ({ x, y }) => 2 * x * y },
  "complex-analysis-cauchy-real-integral": {
    kind: "numeric",
    value: () => {
      let s = 0;
      const h = 0.001;
      for (let x = -20000; x < 20000; x += h) s += (1 / ((x + h / 2) ** 2 + 4)) * h;
      return s;
    },
  },
  "complex-analysis-cauchy-two-poles": {
    kind: "numeric",
    value: () => {
      // 1/(z^2-1); denominator (z^2-1) = (x^2-y^2-1) + i(2xy)
      const [re, im] = loop((x, y) => {
        const dr = x * x - y * y - 1;
        const di = 2 * x * y;
        const m = dr * dr + di * di;
        return [dr / m, -di / m];
      }, 2);
      // divide by 2*pi*i; real part = im/(2pi)
      return Math.abs(im / (2 * Math.PI)) < 1e-9 && Math.abs(re) < 1e-9 ? 0 : im / (2 * Math.PI);
    },
  },
  "complex-analysis-cauchy-theorem": { kind: "choice", correct: 3 },
};
