import { topicSchema, topicBase, type Topic, type TopicInput } from "@/lib/schema";
import { SKELETON } from "./skeleton";

import tally from "./topics/tally-counting";
import arithmetic from "./topics/arithmetic-basics";
import placeValue from "./topics/place-value";
import babylonian from "./topics/babylonian-sexagesimal";
import egyptian from "./topics/egyptian-fractions";
import geometry from "./topics/geometry-basics";
import pythagoras from "./topics/pythagorean-theorem";
import irrational from "./topics/irrational-numbers";
import euclid from "./topics/euclid-elements";
import primes from "./topics/prime-numbers";
import archimedes from "./topics/archimedes-pi";
import zero from "./topics/zero-negatives";

/**
 * ADD A TOPIC: create content/topics/<id>.ts (see _h.ts), import it below, and remove its
 * stub from content/skeleton.ts. `bun run test` validates schema, prerequisites and KaTeX.
 */
const FULL_INPUTS: TopicInput[] = [tally, arithmetic, placeValue, babylonian, egyptian, geometry, pythagoras, irrational, euclid, primes, archimedes, zero];

const full: Topic[] = FULL_INPUTS.map((t) => topicSchema.parse({ ...t, status: "available" }));
const fullIds = new Set(full.map((t) => t.id));

const stubs: Topic[] = SKELETON.filter((s) => !fullIds.has(s.id)).map((s) =>
  topicSchema.parse({ ...topicBase.parse(s), status: "planned" }),
);

export const TOPICS: Topic[] = [...full, ...stubs].sort((a, b) => a.year - b.year || a.id.localeCompare(b.id));
export const TOPIC_BY_ID: Record<string, Topic> = Object.fromEntries(TOPICS.map((t) => [t.id, t]));

/** Topics that list `id` as a prerequisite. */
export const DEPENDENTS: Record<string, string[]> = (() => {
  const m: Record<string, string[]> = {};
  for (const t of TOPICS) for (const p of t.prerequisites) (m[p] ??= []).push(t.id);
  return m;
})();

export const AVAILABLE = TOPICS.filter((t) => t.status === "available");
