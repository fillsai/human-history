import { gcd, type VerifierMap } from "../types";

type M2 = [[number, number], [number, number]];
const mul = (a: M2, b: M2): M2 => [
  [a[0][0] * b[0][0] + a[0][1] * b[1][0], a[0][0] * b[0][1] + a[0][1] * b[1][1]],
  [a[1][0] * b[0][0] + a[1][1] * b[1][0], a[1][0] * b[0][1] + a[1][1] * b[1][1]],
];

export const VERIFY: VerifierMap = {
  // real-numbers-dedekind
  "real-numbers-dedekind-next-fraction": {
    kind: "numeric",
    value: () => {
      const q = 4 / 3;
      return (2 * q + 2) / (q + 2);
    },
  },
  // only {q <= 1} has a greatest element
  "real-numbers-dedekind-not-a-cut": { kind: "choice", correct: 2 },
  "real-numbers-dedekind-sum-of-cuts": {
    kind: "numeric",
    value: () => {
      // sup of a+b with a<2, b<3 (approach from below)
      let best = 0;
      for (let k = 1; k <= 1000; k++) best = Math.max(best, 2 - 1 / k + (3 - 1 / k));
      return Math.round(best);
    },
  },
  "real-numbers-dedekind-step-formula": { kind: "symbolic", f: ({ q }) => (2 * q + 2) / (q + 2), domain: [0.1, 3] },
  // least upper bound property is option 0
  "real-numbers-dedekind-completeness": { kind: "choice", correct: 0 },
  "real-numbers-dedekind-babylonian": {
    kind: "numeric",
    value: () => {
      let x = 1;
      for (let k = 0; k < 3; k++) x = 0.5 * (x + 2 / x);
      return x;
    },
  },

  // rings-and-ideals
  "rings-and-ideals-generator": {
    kind: "numeric",
    value: () => {
      let best = Infinity;
      for (let x = -20; x <= 20; x++) for (let y = -20; y <= 20; y++) {
        const v = 12 * x + 18 * y;
        if (v > 0 && v < best) best = v;
      }
      return best;
    },
  },
  // multiples of 5 only
  "rings-and-ideals-which-ideal": { kind: "choice", correct: 2 },
  "rings-and-ideals-smallest-positive": {
    kind: "numeric",
    value: () => {
      let best = Infinity;
      for (let x = -30; x <= 30; x++) for (let y = -30; y <= 30; y++) {
        const v = 35 * x + 21 * y;
        if (v > 0 && v < best) best = v;
      }
      return best;
    },
  },
  "rings-and-ideals-units-mod-12": {
    kind: "numeric",
    value: () => {
      let n = 0;
      for (let u = 0; u < 12; u++) for (let v = 0; v < 12; v++) if ((u * v) % 12 === 1) { n++; break; }
      return n;
    },
  },
  // (x^2-1)/(x-1)
  "rings-and-ideals-polynomial-factor": { kind: "symbolic", f: ({ x }) => (x * x - 1) / (x - 1), domain: [2, 6] },
  // 2*3 = 0 in Z/6 (option 1); gcd check
  "rings-and-ideals-divide-fails": { kind: "choice", correct: gcd(2, 6) > 1 && (2 * 3) % 6 === 0 ? 1 : -1 },

  // lie-groups
  "lie-groups-add-angles": { kind: "numeric", value: () => 30 + 40 },
  "lie-groups-dimension-so4": {
    kind: "numeric",
    value: () => {
      // count independent skew-symmetric entries above the diagonal of a 4x4 matrix
      let c = 0;
      for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) c++;
      return c;
    },
  },
  "lie-groups-bracket": {
    kind: "numeric",
    value: () => {
      const X: M2 = [[0, 1], [0, 0]];
      const Y: M2 = [[0, 0], [1, 0]];
      return mul(X, Y)[0][0] - mul(Y, X)[0][0];
    },
  },
  "lie-groups-exp-entry": {
    kind: "symbolic",
    f: ({ t }) => {
      // sum the exponential series of tJ and read the top-left entry
      const J: M2 = [[0, -1], [1, 0]];
      let term: M2 = [[1, 0], [0, 1]];
      let sum = 0;
      for (let k = 0; k < 40; k++) {
        sum += term[0][0];
        const next = mul(term, J);
        term = [[(next[0][0] * t) / (k + 1), (next[0][1] * t) / (k + 1)], [(next[1][0] * t) / (k + 1), (next[1][1] * t) / (k + 1)]];
      }
      return sum;
    },
  },
  // planes commute, 3D does not
  "lie-groups-commutes": { kind: "choice", correct: 0 },
  // J*J = -I
  "lie-groups-power-of-j": { kind: "choice", correct: 2 },

  // cantor-set-theory
  "cantor-set-theory-integer-position": {
    kind: "numeric",
    value: () => {
      const list: number[] = [0];
      for (let k = 1; k < 10; k++) list.push(k, -k);
      return list.indexOf(-3) + 1;
    },
  },
  "cantor-set-theory-odd-pairing": { kind: "symbolic", f: ({ n }) => 1 + 2 * (n - 1), domain: [1, 20] },
  "cantor-set-theory-power-set": {
    kind: "numeric",
    value: () => {
      let c = 0;
      for (let mask = 0; mask < 1 << 5; mask++) c++;
      return c;
    },
  },
  "cantor-set-theory-diagonal-number": {
    kind: "numeric",
    value: () => {
      const diag = [1, 6, 1];
      const digits = diag.map((d) => (d === 5 ? 4 : 5));
      return digits[0] / 10 + digits[1] / 100 + digits[2] / 1000;
    },
  },
  // reals in (0,1) are uncountable
  "cantor-set-theory-which-countable": { kind: "choice", correct: 3 },
  // a part can equal the whole in size
  "cantor-set-theory-evens-misconception": { kind: "choice", correct: 1 },
};
