import { isPrime, type VerifierMap } from "../types";

/** Count the primes up to n by trial division. */
const piOf = (n: number): number => {
  let c = 0;
  for (let i = 2; i <= n; i++) if (isPrime(i)) c++;
  return c;
};

/** Brute-force: number of x in 0..4 with 3x = 1 mod 5. */
const inverseMod = (a: number, m: number): number => {
  for (let x = 0; x < m; x++) if ((a * x) % m === 1) return x;
  return NaN;
};

/** Count length-2 words over {a,A,b,B} with no cancelling neighbours. */
const reducedWords2 = (): number => {
  const letters = [0, 1, 2, 3]; // a=0, A=1, b=2, B=3; inverse of l is l ^ 1
  let c = 0;
  for (const p of letters) for (const q of letters) if (q !== (p ^ 1)) c++;
  return c;
};

export const VERIFY: VerifierMap = {
  // fields-and-extensions
  "fields-and-extensions-inverse-clock5": { kind: "numeric", value: () => inverseMod(3, 5) },
  "fields-and-extensions-product-sqrt2": {
    kind: "numeric",
    value: () => {
      // (p + q r)(s + t r) with r^2 = 2
      const [p, q, s, t] = [1, 1, 3, 2];
      return p * s + 2 * q * t + (p * t + q * s);
    },
  },
  // whole numbers: no 1/2; 6-clock: 2*3=0; 7-clock: all nonzero invertible; evens: no 1.
  "fields-and-extensions-which-field": { kind: "choice", correct: 2 },
  "fields-and-extensions-conjugate-product": { kind: "symbolic", f: ({ a, b }) => a * a - 2 * b * b },
  "fields-and-extensions-tower-degree": {
    kind: "numeric",
    // [L:Q] is a multiple of lcm(2,3)=6 and at most 3*2=6.
    value: () => {
      for (let d = 1; d <= 6; d++) if (d % 2 === 0 && d % 3 === 0) return d;
      return NaN;
    },
  },
  // sqrt9 = 3 is rational, others irrational
  "fields-and-extensions-no-new-number": { kind: "choice", correct: 3 },

  // fundamental-group
  "fundamental-group-net-winding": { kind: "numeric", value: () => [-1, -1, 1].reduce((s, x) => s + x, 0) },
  // only the sphere has trivial pi_1
  "fundamental-group-trivial-shape": { kind: "choice", correct: 2 },
  "fundamental-group-three-loops": { kind: "numeric", value: () => 3 + 4 - 2 },
  "fundamental-group-symbolic-net": { kind: "symbolic", f: ({ a, b }) => a - b },
  // torus: Z x Z (abelian, two generators)
  "fundamental-group-torus-group": { kind: "choice", correct: 1 },
  "fundamental-group-figure-eight-words": { kind: "numeric", value: reducedWords2 },

  // transfinite-numbers
  "transfinite-numbers-hotel-shift": {
    kind: "numeric",
    value: () => {
      const occupied = new Set<number>();
      for (let n = 1; n <= 1000; n++) occupied.add(n + 3);
      let free = 0;
      for (let r = 1; r <= 500; r++) if (!occupied.has(r)) free++;
      return free;
    },
  },
  // 1+w = w; w+1 != w; w+1 != 1+w; w*2 = w+w != w
  "transfinite-numbers-ordinal-sum": { kind: "choice", correct: 1 },
  "transfinite-numbers-subsets-count": {
    kind: "numeric",
    value: () => {
      let count = 0;
      for (let mask = 0; mask < 1 << 10; mask++) count++;
      return count;
    },
  },
  "transfinite-numbers-bus-room": { kind: "symbolic", f: ({ k }) => 2 * k - 1 },
  // omega+1 has a last element; omega does not; same cardinality
  "transfinite-numbers-why-not-equal": { kind: "choice", correct: 2 },
  "transfinite-numbers-diagonal": { kind: "choice", correct: 0 },

  // prime-number-theorem
  "prime-number-theorem-estimate-1000": { kind: "numeric", value: () => 1000 / Math.log(1000) },
  "prime-number-theorem-ratio-100": { kind: "numeric", value: () => piOf(100) / (100 / Math.log(100)) },
  "prime-number-theorem-meaning": { kind: "choice", correct: 2 },
  // primality of one number is not given by the theorem
  "prime-number-theorem-misreading": { kind: "choice", correct: 0 },
  "prime-number-theorem-short-range": { kind: "symbolic", f: ({ h, x }) => h / Math.log(x), domain: [2, 50] },
  "prime-number-theorem-relative-error": {
    kind: "numeric",
    value: () => {
      const x = 1e6;
      const truth = piOf(x);
      const est = x / Math.log(x);
      return ((truth - est) / truth) * 100;
    },
  },
};
