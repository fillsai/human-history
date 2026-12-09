import type { VerifierMap } from "../types";

const crd = (deg: number, R = 60) => 2 * R * Math.sin((deg * Math.PI) / 360);

export const VERIFY: VerifierMap = {
  // geometric-series
  "geometric-series-finite": {
    kind: "numeric",
    value: () => [3, 6, 12, 24, 48].reduce((s, x) => s + x, 0),
  },
  "geometric-series-infinite": {
    kind: "numeric",
    value: () => {
      let s = 0;
      let t = 8;
      for (let i = 0; i < 200; i++) {
        s += t;
        t /= 2;
      }
      return s;
    },
  },
  "geometric-series-diverge": { kind: "choice", correct: 2 },
  "geometric-series-decimal": {
    kind: "numeric",
    value: () => {
      let s = 0;
      let t = 0.6;
      for (let i = 0; i < 60; i++) {
        s += t;
        t /= 10;
      }
      return s;
    },
  },
  "geometric-series-formula": {
    kind: "symbolic",
    // closed form from S - rS = a - a r^n (valid for real n; integer n checked by summation in the lesson)
    f: ({ a, r, n }) => (a - a * Math.pow(r, n)) / (1 - r),
  },
  "geometric-series-parabola": {
    kind: "numeric",
    value: () => {
      let s = 0;
      let t = 12;
      for (let i = 0; i < 100; i++) {
        s += t;
        t /= 4;
      }
      return s;
    },
  },

  // archimedes-sphere-parabola
  "archimedes-sphere-parabola-ball": { kind: "numeric", value: () => (4 / 3) * Math.PI * 27 },
  "archimedes-sphere-parabola-ratio": { kind: "choice", correct: 1 },
  "archimedes-sphere-parabola-segment": {
    kind: "numeric",
    // integral check: segment of y = x^2 under y = h has area 4/3 of its triangle; scale to triangle 15
    value: () => {
      const N = 200000;
      let area = 0;
      for (let i = 0; i < N; i++) {
        const x = -1 + ((i + 0.5) * 2) / N;
        area += (1 - x * x) * (2 / N);
      }
      return (area / 1) * 15; // triangle for h=1 has area 1
    },
  },
  "archimedes-sphere-parabola-cone": {
    kind: "numeric",
    value: () => {
      const r = 1.7;
      const cone = (Math.PI * r * r * 2 * r) / 3;
      const can = Math.PI * r * r * 2 * r;
      return (10 / cone) * can;
    },
  },
  "archimedes-sphere-parabola-surface": {
    kind: "symbolic",
    f: ({ r }) => 2 * Math.PI * r * 2 * r,
  },
  "archimedes-sphere-parabola-attitude": { kind: "choice", correct: 2 },
  "archimedes-sphere-parabola-cut": {
    kind: "numeric",
    value: () => {
      const N = 400000;
      let area = 0;
      for (let i = 0; i < N; i++) {
        const x = -2 + ((i + 0.5) * 4) / N;
        area += (4 - x * x) * (4 / N);
      }
      return area;
    },
  },

  // apollonius-conics
  "apollonius-conics-sum": {
    kind: "numeric",
    value: () => {
      const a = 5, b = 3, c = Math.sqrt(a * a - b * b);
      const x = 3, y = b * Math.sqrt(1 - (x * x) / (a * a));
      return Math.hypot(x - c, y) + Math.hypot(x + c, y);
    },
  },
  "apollonius-conics-name": { kind: "choice", correct: 2 },
  "apollonius-conics-focal": { kind: "numeric", value: () => Math.sqrt(25 - 9) },
  "apollonius-conics-parabola": { kind: "numeric", value: () => Math.sqrt(4 * 9) },
  "apollonius-conics-slice": { kind: "choice", correct: 3 },
  "apollonius-conics-ysq": { kind: "symbolic", f: ({ x }) => 9 - (9 * x * x) / 25, domain: [-4, 4] },

  // hipparchus-trig
  "hipparchus-trig-sixty": { kind: "numeric", value: () => crd(60) },
  "hipparchus-trig-diameter": { kind: "numeric", value: () => crd(180) },
  "hipparchus-trig-ninety": { kind: "numeric", value: () => Math.hypot(60, 60) },
  "hipparchus-trig-onetwenty": { kind: "numeric", value: () => Math.sqrt(120 * 120 - 60 * 60) },
  "hipparchus-trig-identity": { kind: "choice", correct: 2 },
  "hipparchus-trig-crd": { kind: "symbolic", f: ({ t }) => Math.hypot(Math.cos(t) - 1, Math.sin(t)), domain: [0.1, 3] },
  "hipparchus-trig-side": { kind: "numeric", value: () => (100 * 84.85) / 120 },
  "hipparchus-trig-source": { kind: "choice", correct: 1 },
};
