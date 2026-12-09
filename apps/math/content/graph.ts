import type { TopicInput } from "@/lib/schema";
import { SKELETON } from "./skeleton";

// BEGIN GENERATED TOPICS (scripts/register-topics.ts)
import t_archimedes_pi from "./topics/archimedes-pi";
import t_arithmetic_basics from "./topics/arithmetic-basics";
import t_babylonian_quadratics from "./topics/babylonian-quadratics";
import t_babylonian_sexagesimal from "./topics/babylonian-sexagesimal";
import t_babylonian_square_roots from "./topics/babylonian-square-roots";
import t_body_counting_number_words from "./topics/body-counting-number-words";
import t_clay_tokens from "./topics/clay-tokens";
import t_early_measurement from "./topics/early-measurement";
import t_egyptian_fractions from "./topics/egyptian-fractions";
import t_egyptian_numerals from "./topics/egyptian-numerals";
import t_euclid_elements from "./topics/euclid-elements";
import t_frustum_volume from "./topics/frustum-volume";
import t_geometry_basics from "./topics/geometry-basics";
import t_irrational_numbers from "./topics/irrational-numbers";
import t_linear_equations_false_position from "./topics/linear-equations-false-position";
import t_lunar_calendars from "./topics/lunar-calendars";
import t_place_value from "./topics/place-value";
import t_plimpton_322 from "./topics/plimpton-322";
import t_prime_numbers from "./topics/prime-numbers";
import t_pythagorean_theorem from "./topics/pythagorean-theorem";
import t_sumerian_numerals from "./topics/sumerian-numerals";
import t_tally_counting from "./topics/tally-counting";
import t_zero_negatives from "./topics/zero-negatives";

export const FULL_INPUTS: TopicInput[] = [
  t_archimedes_pi,
  t_arithmetic_basics,
  t_babylonian_quadratics,
  t_babylonian_sexagesimal,
  t_babylonian_square_roots,
  t_body_counting_number_words,
  t_clay_tokens,
  t_early_measurement,
  t_egyptian_fractions,
  t_egyptian_numerals,
  t_euclid_elements,
  t_frustum_volume,
  t_geometry_basics,
  t_irrational_numbers,
  t_linear_equations_false_position,
  t_lunar_calendars,
  t_place_value,
  t_plimpton_322,
  t_prime_numbers,
  t_pythagorean_theorem,
  t_sumerian_numerals,
  t_tally_counting,
  t_zero_negatives,
];
// END GENERATED TOPICS

/** Raw id / era / prerequisite graph with no validation, so authoring scripts can run before every explainer exists. */
export const RAW_GRAPH: { id: string; era: string; prerequisites: string[] }[] = [
  ...FULL_INPUTS.map((t) => ({ id: t.id, era: t.era, prerequisites: t.prerequisites ?? [] })),
  ...SKELETON.filter((s) => !FULL_INPUTS.some((f) => f.id === s.id)).map((s) => ({ id: s.id, era: s.era, prerequisites: s.prerequisites })),
];

