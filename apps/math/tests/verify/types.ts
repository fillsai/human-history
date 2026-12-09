/**
 * Independent re-derivations of every authored problem answer.
 *
 * A verifier is written by someone who did NOT write the problem: they read the prompt, work the answer out
 * again from scratch (in plain JS), and record it here. tests/verify.test.ts then checks that the authored
 * answer agrees. Never copy the authored answer into a verifier; compute it.
 */
export type Verifier =
  /** `value` recomputes the numeric answer. */
  | { kind: "numeric"; value: () => number }
  /** `f` recomputes the symbolic answer as a function of its variables (compared at several sample points). */
  | { kind: "symbolic"; f: (v: Record<string, number>) => number; domain?: [number, number] }
  /** The verifier's own judgement of the correct option index, after reasoning about every option. */
  | { kind: "choice"; correct: number };

export type VerifierMap = Record<string, Verifier>;

/** Greatest common divisor, handy in verifiers. */
export const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
export const isPrime = (n: number): boolean => {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
  return true;
};
export const factorial = (n: number): number => (n <= 1 ? 1 : n * factorial(n - 1));
export const choose = (n: number, k: number): number => {
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
  return Math.round(r);
};
