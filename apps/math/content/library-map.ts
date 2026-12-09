/**
 * Maps the library catalog's mathematical areas to chronological topic ids in the curriculum map.
 * A book is linked to a topic when one of its areas lists that topic AND the book's level suits the topic's
 * difficulty (see LEVEL_DIFFICULTY). Tests check that every id exists.
 */
export const AREAS = [
  "arithmetic",
  "geometry",
  "algebra",
  "trigonometry",
  "calculus",
  "linear-algebra",
  "number-theory",
  "analysis",
  "abstract-algebra",
  "probability",
  "statistics",
  "topology",
  "logic",
  "discrete",
  "differential-equations",
  "complex-analysis",
  "category-theory",
  "algebraic-geometry",
] as const;
export type Area = (typeof AREAS)[number];

export const AREA_LABEL: Record<Area, string> = {
  arithmetic: "Arithmetic",
  geometry: "Geometry",
  algebra: "Algebra",
  trigonometry: "Trigonometry",
  calculus: "Calculus",
  "linear-algebra": "Linear algebra",
  "number-theory": "Number theory",
  analysis: "Analysis",
  "abstract-algebra": "Abstract algebra",
  probability: "Probability",
  statistics: "Statistics",
  topology: "Topology",
  logic: "Logic & sets",
  discrete: "Discrete maths",
  "differential-equations": "Differential equations",
  "complex-analysis": "Complex analysis",
  "category-theory": "Category theory",
  "algebraic-geometry": "Algebraic geometry",
};

export const AREA_TOPICS: Record<Area, string[]> = {
  arithmetic: [
    "tally-counting", "body-counting-number-words", "arithmetic-basics", "place-value", "zero-negatives", "egyptian-fractions", "babylonian-sexagesimal",
    "early-measurement", "hindu-arabic-numerals", "decimal-fractions", "fibonacci-liber-abaci", "irrational-numbers", "counting-rods",
  ],
  geometry: [
    "geometry-basics", "pythagorean-theorem", "euclid-elements", "thales-geometry", "heron-formula", "platonic-solids", "eratosthenes-earth",
    "archimedes-pi", "frustum-volume", "conic-sections-menaechmus", "three-classical-problems", "cartesian-coordinates", "non-euclidean-geometry",
  ],
  algebra: [
    "linear-equations-false-position", "babylonian-quadratics", "al-khwarizmi-algebra", "brahmagupta-quadratic", "symbolic-algebra", "nine-chapters",
    "omar-khayyam-cubics", "cubic-equation-solution", "quartic-equation", "complex-numbers", "fundamental-theorem-algebra",
  ],
  trigonometry: ["hipparchus-trig", "ptolemy-trig", "aryabhata", "regiomontanus-trig", "law-of-cosines", "euler-formula"],
  calculus: [
    "method-of-exhaustion", "cavalieri-indivisibles", "fermat-tangents", "derivative-concept", "integral-concept", "fundamental-theorem-calculus",
    "differentiation-rules", "logarithms", "e-and-natural-log", "newtons-method", "taylor-series", "madhava-series", "multivariable-calculus",
  ],
  "linear-algebra": ["nine-chapters", "linear-systems-determinants", "matrices-linear-algebra", "vector-spaces", "eigenvalues-diagonalization", "inner-product-spaces"],
  "number-theory": [
    "prime-numbers", "perfect-numbers", "diophantus-equations", "chinese-remainder-theorem", "pell-equation", "fermat-number-theory", "euler-number-theory",
    "modular-arithmetic", "quadratic-reciprocity", "prime-number-theorem", "elliptic-curves", "algebraic-number-theory", "rsa-cryptography", "fermat-last-theorem",
  ],
  analysis: [
    "zeno-paradoxes", "geometric-series", "cauchy-limits", "epsilon-delta", "real-numbers-dedekind", "riemann-integral", "lebesgue-measure", "fourier-series",
    "metric-spaces", "hilbert-spaces", "functional-analysis",
  ],
  "abstract-algebra": ["lagrange-permutations", "abel-ruffini", "galois-theory", "group-theory", "rings-and-ideals", "fields-and-extensions", "modules-noether", "lie-groups", "finite-simple-groups"],
  probability: [
    "probability-games", "probability-pascal-fermat", "expected-value", "bernoulli-large-numbers", "bayes-theorem", "normal-distribution",
    "central-limit-theorem", "markov-chains", "kolmogorov-probability", "brownian-ito",
  ],
  statistics: ["least-squares", "normal-distribution", "central-limit-theorem", "regression-correlation", "chi-squared-test", "fisher-inference", "bayes-theorem"],
  topology: ["topology-surfaces", "metric-spaces", "point-set-topology", "fundamental-group", "homology", "smooth-manifolds", "differential-topology", "knot-theory", "poincare-conjecture"],
  logic: [
    "proof-and-deduction", "aristotle-logic", "boolean-logic", "frege-predicate-logic", "cantor-set-theory", "peano-axioms", "transfinite-numbers",
    "russell-paradox", "zfc-set-theory", "hilbert-foundations", "goedel-incompleteness", "model-theory",
  ],
  discrete: [
    "figurate-numbers", "pascals-triangle", "fibonacci-sequence", "generating-functions", "graph-theory-konigsberg", "ramsey-theory", "game-theory",
    "random-graphs", "four-colour-theorem",
  ],
  "differential-equations": ["differential-equations-intro", "linear-ode", "calculus-of-variations", "fourier-heat", "chaos-theory"],
  "complex-analysis": ["complex-numbers", "euler-formula", "complex-analysis-cauchy", "riemann-zeta"],
  "category-theory": ["category-theory", "type-theory", "lambda-calculus"],
  "algebraic-geometry": ["projective-geometry", "cartesian-coordinates", "elliptic-curves", "algebraic-geometry"],
};

export const LEVELS = ["primary", "lower-secondary", "upper-secondary", "undergrad", "grad", "olympiad-jee"] as const;
export type LibraryLevel = (typeof LEVELS)[number];

export const LEVEL_LABEL: Record<LibraryLevel, string> = {
  primary: "Primary",
  "lower-secondary": "Lower secondary",
  "upper-secondary": "Upper secondary",
  undergrad: "Undergraduate",
  grad: "Graduate",
  "olympiad-jee": "Olympiad / exam prep",
};

/** Inclusive topic difficulty range (1 elementary .. 5 graduate) that a book of this level can support. */
export const LEVEL_DIFFICULTY: Record<LibraryLevel, [number, number]> = {
  primary: [1, 2],
  "lower-secondary": [1, 2],
  "upper-secondary": [2, 3],
  undergrad: [3, 4],
  grad: [4, 5],
  "olympiad-jee": [2, 4],
};
