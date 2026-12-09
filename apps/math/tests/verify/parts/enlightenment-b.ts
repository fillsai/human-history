import { gcd, type VerifierMap } from "../types";

const totient = (n: number): number => {
  let c = 0;
  for (let k = 1; k <= n; k++) if (gcd(k, n) === 1) c++;
  return c;
};

const powMod = (base: number, exp: number, mod: number): number => {
  let result = 1;
  for (let i = 0; i < exp; i++) result = (result * base) % mod;
  return result;
};

export const VERIFY: VerifierMap = {
  // ---- bayes-theorem ----
  "bayes-theorem-natural-freq": {
    kind: "numeric",
    value: () => {
      const sickPos = 1000 * 0.02 * 0.95;
      const healthyPos = 1000 * 0.98 * 0.1;
      return sickPos / (sickPos + healthyPos);
    },
  },
  "bayes-theorem-urns": {
    kind: "numeric",
    value: () => {
      const pa = 0.5 * (3 / 4);
      const pb = 0.5 * (1 / 4);
      return pa / (pa + pb);
    },
  },
  "bayes-theorem-formula-choice": { kind: "choice", correct: 2 },
  "bayes-theorem-base-rate": { kind: "choice", correct: 3 },
  "bayes-theorem-symbolic": {
    kind: "symbolic",
    f: ({ p }) => (0.9 * p) / (0.9 * p + 0.1 * (1 - p)),
    domain: [0.01, 0.99],
  },
  "bayes-theorem-two-tests": {
    kind: "numeric",
    value: () => {
      const sick = 0.5 * 0.9 * 0.9;
      const healthy = 0.5 * 0.1 * 0.1;
      return sick / (sick + healthy);
    },
  },

  // ---- euler-number-theory ----
  "euler-number-theory-phi-30": { kind: "numeric", value: () => totient(30) },
  "euler-number-theory-phi-360": { kind: "numeric", value: () => totient(360) },
  "euler-number-theory-prime": { kind: "choice", correct: 1 },
  "euler-number-theory-last-digit": { kind: "numeric", value: () => powMod(7, 222, 10) },
  "euler-number-theory-pq": {
    kind: "symbolic",
    f: ({ p, q }) => (p - 1) * (q - 1),
  },
  // 3, 7, 9 coprime to 10; 5 is not.
  "euler-number-theory-not-coprime": { kind: "choice", correct: 3 },

  // ---- fundamental-theorem-algebra ----
  "fundamental-theorem-algebra-count": { kind: "numeric", value: () => [1, 0, 0, 0, 0, 0, -3, 1].length - 1 },
  // real polynomial: conjugate of 2+3i is 2-3i
  "fundamental-theorem-algebra-conjugate": { kind: "choice", correct: 1 },
  "fundamental-theorem-algebra-real-part": {
    kind: "numeric",
    value: () => {
      // z^2 - 6z + 13: real part of roots is -b/(2a) when discriminant < 0
      const disc = 36 - 4 * 13;
      return disc < 0 ? 6 / 2 : (6 + Math.sqrt(disc)) / 2;
    },
  },
  "fundamental-theorem-algebra-real-factor": {
    kind: "symbolic",
    // (x-(1+i))(x-(1-i)) = (x-1)^2 + 1
    f: ({ x }) => (x - 1) * (x - 1) + 1,
  },
  "fundamental-theorem-algebra-sumsq": {
    kind: "numeric",
    value: () => {
      // brute-force integer roots of x^3 - 6x^2 + 11x - 6
      const roots: number[] = [];
      for (let r = -20; r <= 20; r++) if (r * r * r - 6 * r * r + 11 * r - 6 === 0) roots.push(r);
      if (roots.length !== 3) throw new Error("expected 3 integer roots");
      return roots.reduce((s, r) => s + r * r, 0);
    },
  },
  "fundamental-theorem-algebra-claim": { kind: "choice", correct: 3 },

  // ---- modular-arithmetic ----
  "modular-arithmetic-reduce": { kind: "numeric", value: () => 123 % 7 },
  "modular-arithmetic-product": { kind: "numeric", value: () => (17 * 23) % 12 },
  "modular-arithmetic-inverse": {
    kind: "numeric",
    value: () => {
      for (let b = 1; b < 9; b++) if ((4 * b) % 9 === 1) return b;
      return -1;
    },
  },
  // 5,7,11 coprime to 12; gcd(8,12)=4
  "modular-arithmetic-no-inverse": { kind: "choice", correct: 3 },
  "modular-arithmetic-power": { kind: "numeric", value: () => powMod(3, 45, 7) },
  "modular-arithmetic-form": { kind: "symbolic", f: ({ k }) => 7 * k + 4 },
};
