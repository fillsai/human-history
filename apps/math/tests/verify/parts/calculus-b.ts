import type { VerifierMap } from "../types";

const powMod = (base: number, exp: number, mod: number): number => {
  let r = 1;
  for (let i = 0; i < exp; i++) r = (r * base) % mod;
  return r;
};

export const VERIFY: VerifierMap = {
  // fermat-number-theory
  "fermat-number-theory-remainder-3-100": { kind: "numeric", value: () => powMod(3, 100, 7) },
  "fermat-number-theory-remainder-2-100": { kind: "numeric", value: () => powMod(2, 100, 11) },
  // n divides 2^n - 2 for n = 5, 7, 11, 9 ? only 9 fails (index 3)
  "fermat-number-theory-which-fails": { kind: "choice", correct: [5, 7, 11, 9].findIndex((n) => (powMod(2, n, n) - 2 + n) % n !== 0) },
  "fermat-number-theory-a-to-the-p": { kind: "numeric", value: () => powMod(5, 13, 13) },
  "fermat-number-theory-cube-factor": { kind: "symbolic", f: ({ a }) => (a - 1) * a * (a + 1) },
  "fermat-number-theory-seven-222": { kind: "numeric", value: () => powMod(7, 222, 11) },

  // projective-geometry
  "projective-geometry-parallel-meet": { kind: "choice", correct: 2 },
  "projective-geometry-infinity-slope": {
    kind: "symbolic",
    // Solve mx - y + pz = 0 and mx - y + qz = 0 via the cross product of line triples; read off y when x = 1.
    f: ({ m }) => {
      const p = 3;
      const q = 8;
      const l1 = [m, -1, p];
      const l2 = [m, -1, q];
      const pt = [l1[1] * l2[2] - l1[2] * l2[1], l1[2] * l2[0] - l1[0] * l2[2], l1[0] * l2[1] - l1[1] * l2[0]];
      return pt[1] / pt[0];
    },
  },
  "projective-geometry-pascal-hexagons": {
    kind: "numeric",
    value: () => {
      // Distinct cyclic orderings of 6 labelled points up to rotation and reflection (brute force).
      const seen = new Set<string>();
      const perm = (rest: number[], cur: number[]): void => {
        if (rest.length === 0) {
          const variants: string[] = [];
          for (const seq of [cur, [...cur].reverse()]) {
            for (let s = 0; s < 6; s++) variants.push(seq.slice(s).concat(seq.slice(0, s)).join(""));
          }
          seen.add(variants.sort()[0]);
          return;
        }
        rest.forEach((x, i) => perm(rest.filter((_, j) => j !== i), cur.concat(x)));
      };
      perm([0, 1, 2, 3, 4, 5], []);
      return seen.size;
    },
  },
  "projective-geometry-dual-statement": { kind: "choice", correct: 2 },
  "projective-geometry-infinity-numbers": {
    kind: "numeric",
    value: () => {
      const l1 = [2, 3, -1];
      const l2 = [2, 3, -7];
      const pt = [l1[1] * l2[2] - l1[2] * l2[1], l1[2] * l2[0] - l1[0] * l2[2], l1[0] * l2[1] - l1[1] * l2[0]];
      return (pt[1] / pt[0]) * 3; // scale so first coordinate is 3
    },
  },
  "projective-geometry-infinity-place": { kind: "choice", correct: 0 },

  // graph-theory-konigsberg
  "graph-theory-konigsberg-degree-sum": { kind: "numeric", value: () => 2 * 10 },
  "graph-theory-konigsberg-edges-k6": {
    kind: "numeric",
    value: () => {
      let e = 0;
      for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) e++;
      return e;
    },
  },
  "graph-theory-konigsberg-which-trail": {
    kind: "choice",
    // Degrees: K4 -> 3,3,3,3 ; star -> 4,1,1,1,1 ; K5 -> 4 x5 ; K3,3 -> 3 x6. Only K5 has <= 2 odd vertices.
    correct: [[3, 3, 3, 3], [4, 1, 1, 1, 1], [4, 4, 4, 4, 4], [3, 3, 3, 3, 3, 3]].findIndex(
      (d) => d.filter((x) => x % 2 === 1).length <= 2,
    ),
  },
  "graph-theory-konigsberg-degree-sum-formula": { kind: "symbolic", f: ({ m }) => m + m },
  "graph-theory-konigsberg-add-bridge": {
    kind: "numeric",
    value: () => {
      const deg = [5, 3, 3, 3];
      deg[1]++;
      deg[2]++;
      return deg.filter((d) => d % 2 === 1).length;
    },
  },
  "graph-theory-konigsberg-strokes": { kind: "numeric", value: () => Math.max(1, 6 / 2) },

  // euler-formula
  "euler-formula-real-part-pi3": { kind: "numeric", value: () => Math.cos(Math.PI / 3) },
  "euler-formula-real-part-3pi4": { kind: "numeric", value: () => Math.cos((3 * Math.PI) / 4) },
  "euler-formula-full-turn": { kind: "choice", correct: 2 },
  "euler-formula-double-angle": { kind: "symbolic", f: ({ x }) => Math.cos(x) ** 2 - Math.sin(x) ** 2 },
  "euler-formula-minus-i": {
    kind: "numeric",
    value: () => {
      for (let x = 0; x < 2 * Math.PI; x += 0.0001) {
        if (Math.abs(Math.cos(x)) < 1e-3 && Math.sin(x) < -0.999) return x;
      }
      return NaN;
    },
  },
  "euler-formula-de-moivre": { kind: "numeric", value: () => Math.cos((8 * Math.PI) / 12) },
};
