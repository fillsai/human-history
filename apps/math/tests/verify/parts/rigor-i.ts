import type { VerifierMap } from "../types";

// ---- elliptic curve y^2 = x^3 + 1 group law (floating point, exact for the small points used) ----
type Pt = { x: number; y: number } | null; // null = point at infinity
const near = (a: number, b: number): boolean => Math.abs(a - b) < 1e-9;
const addPts = (P: Pt, Q: Pt): Pt => {
  if (P === null) return Q;
  if (Q === null) return P;
  let m: number;
  if (near(P.x, Q.x)) {
    if (near(P.y, -Q.y)) return null; // vertical line
    m = (3 * P.x * P.x) / (2 * P.y);
  } else {
    m = (Q.y - P.y) / (Q.x - P.x);
  }
  const x3 = m * m - P.x - Q.x;
  const y3 = m * (P.x - x3) - P.y;
  return { x: x3, y: y3 };
};
const onCurve = (P: Pt): boolean => P === null || near(P.y * P.y, P.x * P.x * P.x + 1);

// ---- homology helpers ----
const cubeCounts = () => {
  const verts: number[] = [];
  for (let i = 0; i < 8; i++) verts.push(i);
  let E = 0;
  for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) {
    const d = i ^ j;
    if (d === 1 || d === 2 || d === 4) E++;
  }
  // faces: fix one coordinate (3 choices) to 0 or 1
  let F = 0;
  for (let c = 0; c < 3; c++) for (let v = 0; v < 2; v++) F++;
  return { V: verts.length, E, F };
};

export const VERIFY: VerifierMap = {
  // ---------------- elliptic-curves ----------------
  "elliptic-curves-add": {
    kind: "numeric",
    value: () => {
      const P: Pt = { x: 2, y: 3 }, Q: Pt = { x: 0, y: 1 };
      if (!onCurve(P) || !onCurve(Q)) return NaN;
      const S = addPts(P, Q);
      return S === null ? NaN : S.x;
    },
  },
  "elliptic-curves-order": {
    kind: "numeric",
    value: () => {
      const Q: Pt = { x: 0, y: 1 };
      let R: Pt = Q;
      for (let n = 1; n <= 50; n++) {
        if (R === null) return n;
        R = addPts(R, Q);
        if (R === null) return n + 1;
      }
      return NaN;
    },
  },
  "elliptic-curves-count": {
    kind: "numeric",
    value: () => {
      let n = 1; // point at infinity
      for (let x = 0; x < 5; x++) for (let y = 0; y < 5; y++) if ((y * y) % 5 === (x * x * x + 1) % 5) n++;
      return n;
    },
  },
  "elliptic-curves-slope": { kind: "symbolic", f: ({ x, y }) => (3 * x * x) / (2 * y) },
  // Option 1 only: the name comes from elliptic integrals (ellipse arc length). The curve is not an ellipse,
  // Euler did not show it is a stretched circle, and it has one point at infinity.
  "elliptic-curves-name": { kind: "choice", correct: 1 },
  // Option 2: finite generation (Mordell). Not finiteness (y^2=x^3-2 style curves with positive rank exist),
  // not integer coordinates (e.g. (-1,0)... other curves have fractional points), not always order 6.
  "elliptic-curves-mordell": { kind: "choice", correct: 2 },

  // ---------------- fisher-inference ----------------
  "fisher-inference-tea": {
    kind: "numeric",
    value: () => {
      // enumerate every 4-subset of 8 cups; the true milk-first set is {0,1,2,3}
      let total = 0, right = 0;
      for (let mask = 0; mask < 256; mask++) {
        let bits = 0;
        for (let i = 0; i < 8; i++) if (mask & (1 << i)) bits++;
        if (bits !== 4) continue;
        total++;
        if (mask === 0b1111) right++;
      }
      return right / total;
    },
  },
  "fisher-inference-se": { kind: "numeric", value: () => 12 / Math.sqrt(36) },
  "fisher-inference-interval": { kind: "numeric", value: () => 52 + 1.96 * 2 },
  "fisher-inference-allheads": {
    kind: "numeric",
    value: () => { let p = 1; for (let i = 0; i < 10; i++) p *= 0.5; return p; },
  },
  "fisher-inference-sesym": { kind: "symbolic", f: ({ s, n }) => s / Math.sqrt(n), domain: [1, 50] },
  // A p-value is P(result at least this extreme | null true): option 1.
  "fisher-inference-pvalue": { kind: "choice", correct: 1 },

  // ---------------- homology ----------------
  "homology-network": {
    kind: "numeric",
    value: () => {
      // cycle-space dimension = E - rank(boundary matrix); a connected graph on V vertices has rank V - 1
      const V = 6, E = 9;
      return E - (V - 1);
    },
  },
  "homology-cube": {
    kind: "numeric",
    value: () => { const { V, E, F } = cubeCounts(); return V - E + F; },
  },
  "homology-torus-b1": {
    kind: "numeric",
    value: () => {
      // brute force: find b1 with b0 - b1 + b2 = chi for chi = 0, b0 = b2 = 1
      for (let b1 = 0; b1 < 20; b1++) if (1 - b1 + 1 === 0) return b1;
      return NaN;
    },
  },
  "homology-genus": { kind: "symbolic", f: ({ g }) => 1 - 2 * g + 1, domain: [0, 10] },
  // sphere: b0=1,b1=0,b2=1 (circle b2=0; torus b1=2; two circles b1=2).
  "homology-kinds": { kind: "choice", correct: 2 },
  // a loop is a hole iff it is a cycle that is not a boundary.
  "homology-boundary": { kind: "choice", correct: 1 },

  // ---------------- algebraic-number-theory ----------------
  "algebraic-number-theory-norm": {
    kind: "numeric",
    value: () => {
      // (3 + 2 s)(3 - 2 s) with s^2 = -5
      const a = 3, b = 2;
      return a * a - b * b * -5;
    },
  },
  "algebraic-number-theory-21": {
    kind: "numeric",
    value: () => {
      const a = 1, b = 2;
      return a * a - b * b * -5;
    },
  },
  "algebraic-number-theory-count": {
    kind: "numeric",
    value: () => {
      let n = 0;
      for (let a = -10; a <= 10; a++) for (let b = -10; b <= 10; b++) if (a * a + 5 * b * b === 6) n++;
      return n;
    },
  },
  "algebraic-number-theory-normformula": {
    kind: "symbolic",
    f: ({ a, b }) => (a + b * Math.sqrt(5)) * (a - b * Math.sqrt(5)) + 10 * b * b,
  },
  // option 0: 6 = 2*3 = (1+s)(1-s) with norms 4,9,6,6 so all irreducible and non-associate.
  "algebraic-number-theory-fail": { kind: "choice", correct: 0 },
  // option 1: ideals factor uniquely into prime ideals.
  "algebraic-number-theory-ideal": { kind: "choice", correct: 1 },
};
