import type { TopicInput } from "@/lib/schema";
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


export const FULL_INPUTS: TopicInput[] = [tally, arithmetic, placeValue, babylonian, egyptian, geometry, pythagoras, irrational, euclid, primes, archimedes, zero];

/** Raw id / era / prerequisite graph with no validation, so authoring scripts can run before every explainer exists. */
export const RAW_GRAPH: { id: string; era: string; prerequisites: string[] }[] = [
  ...FULL_INPUTS.map((t) => ({ id: t.id, era: t.era, prerequisites: t.prerequisites ?? [] })),
  ...SKELETON.filter((s) => !FULL_INPUTS.some((f) => f.id === s.id)).map((s) => ({ id: s.id, era: s.era, prerequisites: s.prerequisites })),
];

