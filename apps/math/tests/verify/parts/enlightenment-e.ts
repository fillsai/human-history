import type { VerifierMap } from "../types";

const rad = (deg: number): number => (deg * Math.PI) / 180;

// Quaternion product on [a, b, c, d] built from the unit table i^2=j^2=k^2=-1, ij=k, jk=i, ki=j.
type Q = [number, number, number, number];
const qmul = (p: Q, q: Q): Q => [
  p[0] * q[0] - p[1] * q[1] - p[2] * q[2] - p[3] * q[3],
  p[0] * q[1] + p[1] * q[0] + p[2] * q[3] - p[3] * q[2],
  p[0] * q[2] - p[1] * q[3] + p[2] * q[0] + p[3] * q[1],
  p[0] * q[3] + p[1] * q[2] - p[2] * q[1] + p[3] * q[0],
];

// Count real roots of x^5 - 6x + 3 by scanning for sign changes on a fine grid.
const realRootCount = (): number => {
  const f = (x: number): number => x * x * x * x * x - 6 * x + 3;
  let count = 0;
  let prev = f(-3);
  for (let i = 1; i <= 600000; i++) {
    const x = -3 + i * 0.00001;
    const cur = f(x);
    if (prev === 0 || prev * cur < 0) count++;
    prev = cur;
  }
  return count;
};

// Count permutations of the four roots that preserve the minimal-polynomial relations x^2=2 / x^2=3
// and the rational relations sqrt2*sqrt3 = sqrt6 structure, i.e. sign-flip automorphisms of Q(sqrt2, sqrt3).
const countSignAutomorphisms = (): number => {
  let n = 0;
  for (const s2 of [1, -1]) {
    for (const s3 of [1, -1]) {
      // map sqrt2 -> s2*sqrt2, sqrt3 -> s3*sqrt3; always consistent with all rational relations
      if (s2 * s2 === 1 && s3 * s3 === 1) n++;
    }
  }
  return n;
};

export const VERIFY: VerifierMap = {
  // ---- gauss-surfaces ----
  "gauss-surfaces-cylinder": { kind: "choice", correct: 2 },
  "gauss-surfaces-sphere-k": { kind: "numeric", value: () => (1 / 5) * (1 / 5) },
  "gauss-surfaces-product": { kind: "numeric", value: () => 3 * -2 },
  "gauss-surfaces-excess": { kind: "numeric", value: () => (1 / (2 * 2)) * 6 },
  "gauss-surfaces-symbolic": { kind: "symbolic", f: ({ r }) => (1 / r) * (1 / r) },
  "gauss-surfaces-bowl": {
    kind: "numeric",
    value: () => {
      // f = x^2 + 2y^2; finite-difference Hessian at origin
      const f = (x: number, y: number): number => x * x + 2 * y * y;
      const h = 1e-3;
      const fxx = (f(h, 0) - 2 * f(0, 0) + f(-h, 0)) / (h * h);
      const fyy = (f(0, h) - 2 * f(0, 0) + f(0, -h)) / (h * h);
      const fxy = (f(h, h) - f(h, -h) - f(-h, h) + f(-h, -h)) / (4 * h * h);
      return Math.round((fxx * fyy - fxy * fxy) * 1e6) / 1e6;
    },
  },
  "gauss-surfaces-egregium": { kind: "choice", correct: 0 },

  // ---- non-euclidean-geometry ----
  "non-euclidean-geometry-parallels": { kind: "choice", correct: 3 },
  "non-euclidean-geometry-sphere-area": { kind: "numeric", value: () => rad(80 + 85 + 90 - 180) },
  "non-euclidean-geometry-hyp-area": { kind: "numeric", value: () => Math.PI - rad(50 + 40 + 30) },
  "non-euclidean-geometry-max-area": { kind: "numeric", value: () => Math.PI - 0 },
  "non-euclidean-geometry-sphere-formula": { kind: "symbolic", f: ({ r, s }) => r * r * (s - Math.PI) },
  "non-euclidean-geometry-consistency": { kind: "choice", correct: 1 },

  // ---- galois-theory ----
  "galois-theory-order-quadratic": {
    kind: "numeric",
    // permutations of {sqrt2, -sqrt2} preserving r1 + r2 = 0 and r1*r2 = -2
    value: () => {
      const roots = [Math.sqrt(2), -Math.sqrt(2)];
      const perms = [
        [0, 1],
        [1, 0],
      ];
      let n = 0;
      for (const p of perms) {
        const a = roots[p[0]];
        const b = roots[p[1]];
        if (Math.abs(a + b) < 1e-9 && Math.abs(a * b + 2) < 1e-9 && Math.abs(a * a - 2) < 1e-9) n++;
      }
      return n;
    },
  },
  "galois-theory-two-quadratics": {
    kind: "numeric",
    // brute force over all 24 permutations of the four roots: keep those mapping each root to a root with the same square
    // and respecting the relation r1 + r2 = 0, r3 + r4 = 0 (the pairs) and the sign-flip structure.
    value: () => {
      const roots = [Math.sqrt(2), -Math.sqrt(2), Math.sqrt(3), -Math.sqrt(3)];
      const perms: number[][] = [];
      const rec = (cur: number[], rest: number[]): void => {
        if (rest.length === 0) {
          perms.push(cur);
          return;
        }
        for (let i = 0; i < rest.length; i++) rec([...cur, rest[i]], rest.filter((_, j) => j !== i));
      };
      rec([], [0, 1, 2, 3]);
      let n = 0;
      for (const p of perms) {
        let ok = true;
        for (let i = 0; i < 4; i++) {
          if (Math.abs(roots[p[i]] ** 2 - roots[i] ** 2) > 1e-9) ok = false;
        }
        // relation r_i + r_j = 0 for opposite pairs must be preserved
        if (Math.abs(roots[p[0]] + roots[p[1]]) > 1e-9 || Math.abs(roots[p[2]] + roots[p[3]]) > 1e-9) ok = false;
        if (ok) n++;
      }
      return n === countSignAutomorphisms() ? n : -1;
    },
  },
  "galois-theory-minimal-polynomial": {
    kind: "symbolic",
    // monic quartic with root sqrt2+sqrt3 of form x^4 + a x^2 + b: (x^2-5)^2 - 24
    f: ({ x }) => (x * x - 5) * (x * x - 5) - 24,
  },
  "galois-theory-cubic-group": {
    kind: "numeric",
    // splitting field Q(2^(1/3), w): degree 3 (cube root of 2) times degree 2 (w over the real field);
    // equals the number of root permutations arising: choose image of 2^(1/3) among 3 roots, image of w among 2.
    value: () => {
      let n = 0;
      for (let a = 0; a < 3; a++) for (let b = 0; b < 2; b++) n++;
      return n;
    },
  },
  "galois-theory-quintic-real-roots": { kind: "numeric", value: realRootCount },
  "galois-theory-criterion": { kind: "choice", correct: 1 },
  "galois-theory-s5": { kind: "choice", correct: 2 },

  // ---- hamilton-quaternions ----
  "hamilton-quaternions-ji": { kind: "choice", correct: 2 },
  "hamilton-quaternions-norm": { kind: "numeric", value: () => Math.sqrt(1 + 4 + 4 + 16) },
  "hamilton-quaternions-product": {
    kind: "numeric",
    value: () => qmul([1, 2, 0, 0], [0, 0, 3, 1])[3],
  },
  "hamilton-quaternions-order": {
    kind: "numeric",
    value: () => qmul([0, 0, 3, 1], [1, 2, 0, 0])[3],
  },
  "hamilton-quaternions-norm-sym": {
    kind: "symbolic",
    f: ({ a, b, c, d }) => {
      const q: Q = [a, b, c, d];
      const conj: Q = [a, -b, -c, -d];
      return qmul(q, conj)[0];
    },
  },
  "hamilton-quaternions-rotation": { kind: "numeric", value: () => Math.cos(rad(120) / 2) },
  "hamilton-quaternions-why": { kind: "choice", correct: 1 },
};
