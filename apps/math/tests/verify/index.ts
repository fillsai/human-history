import type { VerifierMap } from "./types";

/** Every tests/verify/parts/*.ts exports `VERIFY: VerifierMap`; they are merged here (Vite glob, so parts can be added in parallel). */
const modules = import.meta.glob<{ VERIFY: VerifierMap }>("./parts/*.ts", { eager: true });

export const VERIFY: VerifierMap = {};
for (const [file, m] of Object.entries(modules)) {
  for (const [id, v] of Object.entries(m.VERIFY)) {
    if (id in VERIFY) throw new Error(`duplicate verifier for ${id} (${file})`);
    VERIFY[id] = v;
  }
}

/** The twelve seed lessons predate the independent verification pass; they are covered by the self-grading test only. */
export const LEGACY_TOPICS = new Set([
  "tally-counting", "arithmetic-basics", "place-value", "babylonian-sexagesimal", "egyptian-fractions", "geometry-basics",
  "pythagorean-theorem", "irrational-numbers", "euclid-elements", "prime-numbers", "archimedes-pi", "zero-negatives",
]);
