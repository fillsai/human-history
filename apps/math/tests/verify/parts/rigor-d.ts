import { isPrime, type VerifierMap } from "../types";

const sum = (a: number[]): number => a.reduce((s, v) => s + v, 0);

/** Least squares slope by the covariance / variance definition. */
const slope = (pts: Array<[number, number]>): { b: number; a: number } => {
  const mx = sum(pts.map((p) => p[0])) / pts.length;
  const my = sum(pts.map((p) => p[1])) / pts.length;
  const b = sum(pts.map((p) => (p[0] - mx) * (p[1] - my))) / sum(pts.map((p) => (p[0] - mx) ** 2));
  return { b, a: my - b * mx };
};
const PTS: Array<[number, number]> = [
  [1, 1],
  [2, 3],
  [3, 2],
  [4, 5],
  [5, 4],
];

// Peano-style recursive definitions, evaluated by unfolding the successor rules.
const add = (a: number, b: number): number => (b === 0 ? a : add(a, b - 1) + 1);
const mul = (a: number, b: number): number => (b === 0 ? 0 : add(mul(a, b - 1), a));
const pow = (a: number, b: number): number => (b === 0 ? 1 : mul(pow(a, b - 1), a));

export const VERIFY: VerifierMap = {
  // frege-predicate-logic
  // Over the naturals: (A) exists y forall x y>x false (y>y); (B) forall x exists y y>x true (y=x+1);
  // (C) exists x forall y y>x false (y=x); (D) forall x,y y>x false.
  "frege-predicate-logic-order": { kind: "choice", correct: 1 },
  // Negation of a universal is an existential of the negation; option 2 equals the original statement.
  "frege-predicate-logic-negate": { kind: "choice", correct: 2 },
  "frege-predicate-logic-count-primes": {
    kind: "numeric",
    value: () => {
      let c = 0;
      for (let x = 1; x <= 10; x++) if (isPrime(x)) c++;
      return c;
    },
  },
  "frege-predicate-logic-squares": {
    kind: "numeric",
    value: () => {
      let c = 0;
      for (let x = 1; x <= 20; x++) {
        let found = false;
        for (let y = 1; y <= 20; y++) if (y * y === x) found = true;
        if (found) c++;
      }
      return c;
    },
  },
  // Non-integer sample points are used, so use the closed form: (n^2 - n) off-diagonal ordered pairs, half have x<y.
  "frege-predicate-logic-pairs": { kind: "symbolic", f: ({ n }) => (n * n - n) / 2 },
  // "some S is E" needs a witness with both properties; the conditional version is true with any non-square.
  "frege-predicate-logic-translate": { kind: "choice", correct: 1 },

  // regression-correlation
  "regression-correlation-slope": { kind: "numeric", value: () => slope(PTS).b },
  "regression-correlation-predict": {
    kind: "numeric",
    value: () => {
      const { a } = slope(PTS);
      return a + slope(PTS).b * 6;
    },
  },
  // r = -0.8: negative sign means opposite directions, 0.8 is strong; correlation does not prove cause.
  "regression-correlation-interpret": { kind: "choice", correct: 0 },
  // A common cause (hot weather) is the sensible explanation.
  "regression-correlation-cause": { kind: "choice", correct: 2 },
  "regression-correlation-rsq": { kind: "numeric", value: () => Math.round((-0.6 * -0.6) * 1e6) / 1e6 },
  // slope = cov/var_x = r*sy*sx/sx^2 = r*sy/sx
  "regression-correlation-slope-formula": { kind: "symbolic", f: ({ r, u, v }) => (r * u) / v },

  // vector-spaces
  "vector-spaces-combo": {
    kind: "numeric",
    value: () => {
      const u = [2, 1, 0];
      const v = [1, -1, 4];
      return sum(u.map((ui, i) => 3 * ui - v[i]));
    },
  },
  // x+y=1 misses the origin and is not closed under addition.
  "vector-spaces-not-space": { kind: "choice", correct: 1 },
  "vector-spaces-dependent": {
    kind: "numeric",
    value: () => {
      // determinant of [[1,2],[3,k]] = k - 6 = 0; search integer k.
      for (let k = -50; k <= 50; k++) if (1 * k - 2 * 3 === 0) return k;
      return NaN;
    },
  },
  // dimension = 3 free coordinates minus rank of the single constraint (rank 1).
  "vector-spaces-dimension": {
    kind: "numeric",
    value: () => {
      const n = 3;
      const constraintRank = 1;
      return n - constraintRank;
    },
  },
  "vector-spaces-coordinate": { kind: "symbolic", f: ({ t }) => 3 * 2 + t * 1 },
  // (1,1) and (1,-1): determinant -2 != 0; the others have determinant 0.
  "vector-spaces-independent": { kind: "choice", correct: 3 },

  // peano-axioms
  "peano-axioms-add": { kind: "numeric", value: () => add(2, 3) },
  "peano-axioms-mult": { kind: "numeric", value: () => mul(3, 2) },
  // Loop S(3)=0 makes 0 a successor, violating rule 3 only.
  "peano-axioms-rule3": { kind: "choice", correct: 1 },
  // S(1)=2=S(2) with 1 != 2: injectivity (rule 4) fails; 0 is not a successor and each n has one S.
  "peano-axioms-injective": { kind: "choice", correct: 2 },
  // Gauss pairing: sum of 1..m is m(m+1)/2 with m = n+1.
  "peano-axioms-induction-step": { kind: "symbolic", f: ({ n }) => ((n + 1) * (n + 2)) / 2 },
  "peano-axioms-power": { kind: "numeric", value: () => pow(2, 3) },
};
