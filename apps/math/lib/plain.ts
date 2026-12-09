import type { Explain } from "@/lib/schema";

/** Maximum words in one sentence of any explainer or simplified lesson text. */
export const MAX_SENTENCE_WORDS = 30;
/** Average sentence length cap for `inSimpleWords`. */
export const MAX_MEAN_WORDS = 20;

/**
 * Words a 12-year-old will not know. Each must be glossed (explained in place) the first time it
 * appears in an explainer block. Lower-case stems; matching also allows a trailing s / es / d / ed / ing.
 */
export const JARGON: string[] = [
  "axiom", "lemma", "corollary", "theorem", "isomorphism", "homomorphism", "homeomorphism", "manifold", "functor", "category",
  "eigenvalue", "eigenvector", "polynomial", "derivative", "integral", "differential", "logarithm", "exponent", "coefficient",
  "irrational", "transcendental", "algebraic", "abelian", "homology", "cohomology", "homotopy", "compact", "metric",
  "cardinality", "ordinal", "countable", "bijection", "injective", "surjective", "isometry", "tensor", "stochastic",
  "asymptotic", "diophantine", "congruence", "modulus", "permutation", "combinatorial", "convergence", "infinitesimal",
  "hypotenuse", "quadratic", "cubic", "parabola", "hyperbola", "ellipse", "matrix", "matrices", "determinant", "boolean",
  "epsilon", "topological", "topology", "lattice", "ideal", "isometric", "orthogonal", "invariant", "involution", "bijective",
  "heuristic", "predicate", "syllogism", "deduction", "induction", "recursion", "recursive", "formalism", "formalize",
  "calculus", "trigonometry", "sine", "cosine", "tangent", "coordinate", "variance", "distribution", "sigma", "measure",
  "sequence", "series", "limit", "function", "set", "group", "ring", "field", "vector", "space", "graph", "tree", "prime",
  "factorial", "binomial", "complex number", "imaginary", "analytic", "holomorphic", "entropy", "automaton", "undecidable",
  "decidable", "nonlinear", "dynamical", "chaotic", "fractal", "sheaf", "scheme", "cohomological", "galois", "modular form",
  "elliptic curve", "zeta", "riemann", "lebesgue", "hilbert", "banach",
].filter((w) => !["limit", "function", "set", "group", "ring", "field", "space", "graph", "tree", "prime", "measure", "sequence", "series", "sine", "tangent", "ideal", "category", "sigma", "calculus", "galois", "riemann", "lebesgue", "hilbert", "banach", "zeta", "scheme", "coordinate", "distribution", "variance", "vector", "complex number", "imaginary", "fractal", "chaotic", "dynamical", "nonlinear", "factorial", "binomial", "recursion", "recursive"].includes(w));

/** Strip $math$, markdown emphasis and links so counts reflect words a reader reads. */
export function plainText(s: string): string {
  return s
    .replace(/\$\$?[^$]+\$\$?/g, "X")
    .replace(/\*\*?([^*]+)\*\*?/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

export function sentencesOf(s: string): string[] {
  return plainText(s)
    .split(/(?<=[.!?])\s+(?=[A-Z"“(])/)
    .map((x) => x.trim())
    .filter(Boolean);
}

export function wordCount(s: string): number {
  return s.split(/\s+/).filter(Boolean).length;
}

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * A jargon word counts as glossed when, somewhere in the same text, it is
 * - followed by a parenthetical:             "a theorem (a fact that has been proved)"
 * - introduced by "called/named/known as/the word": "a list called a sequence"
 * - followed by "means/is/are/stands for/refers to", ", meaning", ", which", ", or", a dash or a colon.
 */
export function isGlossed(term: string, text: string): boolean {
  const t = `${esc(term)}(?:s|es|d|ed|ing)?`;
  const patterns = [
    new RegExp(`\\b${t}\\s*\\(`, "i"),
    new RegExp(`\\b(?:called|named|known as|the word|the term|so-called|dubbed)\\s+["“*]*(?:\\w+\\s+){0,2}${t}\\b`, "i"),
    new RegExp(`\\b${t}["”*]*\\s*(?:means|is|are|was|were|stands for|refers to)\\b`, "i"),
    new RegExp(`\\b${t}["”*]*\\s*(?:,\\s*(?:which|meaning|or|that is|i\\.e\\.)|[—–:]|\\s-\\s)`, "i"),
  ];
  return patterns.some((p) => p.test(text));
}

export function jargonIn(text: string): string[] {
  const flat = plainText(text);
  return JARGON.filter((w) => new RegExp(`\\b${esc(w)}(?:s|es|d|ed|ing)?\\b`, "i").test(flat));
}

/** Jargon words used in `text` that are never glossed in it. */
export function unglossedJargon(text: string): string[] {
  return jargonIn(text).filter((w) => !isGlossed(w, plainText(text)));
}

export function explainText(e: Explain): string {
  return [e.inSimpleWords, e.analogy, e.whyItMattered, e.commonConfusion, e.tryIt].join(" ");
}

export interface ReadabilityIssue {
  where: string;
  problem: string;
}

/** Readability gate for one explainer. Returns an empty list when it passes. */
export function readabilityIssues(e: Explain): ReadabilityIssue[] {
  const out: ReadabilityIssue[] = [];
  const fields: [keyof Explain, string][] = [
    ["inSimpleWords", e.inSimpleWords],
    ["analogy", e.analogy],
    ["whyItMattered", e.whyItMattered],
    ["commonConfusion", e.commonConfusion],
    ["tryIt", e.tryIt],
  ];
  for (const [name, text] of fields) {
    for (const s of sentencesOf(text)) {
      const n = wordCount(s);
      if (n > MAX_SENTENCE_WORDS) out.push({ where: name, problem: `sentence has ${n} words (max ${MAX_SENTENCE_WORDS}): "${s.slice(0, 70)}..."` });
    }
  }
  const sents = sentencesOf(e.inSimpleWords);
  if (sents.length < 3 || sents.length > 5) out.push({ where: "inSimpleWords", problem: `has ${sents.length} sentences (want 3 to 5)` });
  const mean = sents.reduce((a, s) => a + wordCount(s), 0) / Math.max(1, sents.length);
  if (mean > MAX_MEAN_WORDS) out.push({ where: "inSimpleWords", problem: `mean sentence length ${mean.toFixed(1)} (max ${MAX_MEAN_WORDS})` });
  const bad = unglossedJargon(explainText(e));
  if (bad.length) out.push({ where: "text", problem: `unglossed jargon: ${bad.join(", ")}` });
  return out;
}

/** The part of a lesson a Simple-mode reader sees, as prose lines (no detailed blocks, svg, tables or display math). */
export function simpleLessonText(lesson: string): string {
  const noDetail = lesson.replace(/^:::detailed[\s\S]*?^:::\s*$/gm, "");
  const noDisplay = noDetail.replace(/\$\$[\s\S]*?\$\$/g, " ").replace(/<svg[\s\S]*?<\/svg>/g, " ").replace(/<figure[\s\S]*?<\/figure>/g, " ");
  return noDisplay
    .split("\n")
    .filter((l) => !l.trim().startsWith("|"))
    .map((l) => l.replace(/^#{1,3}\s+/, "").replace(/^>\s?/, "").replace(/^(-|\d+\.)\s+/, "").replace(/ \|\|\| /g, ". "))
    .join("\n");
}

export interface LessonIssue {
  problem: string;
}

/** Plain-language gate for a full lesson. */
export function lessonIssues(lesson: string): LessonIssue[] {
  const out: LessonIssue[] = [];
  if (!/^> \*\*In simple words\.?\*\*/.test(lesson.trim())) out.push({ problem: 'lesson must start with a "> **In simple words.**" box' });
  const qc = /^## Quick check\s*\n([\s\S]*)$/m.exec(lesson);
  if (!qc) out.push({ problem: 'lesson must end with a "## Quick check" section' });
  else {
    const items = qc[1].split("\n").filter((l) => /^\d+\. /.test(l));
    if (items.length < 3) out.push({ problem: `Quick check has ${items.length} questions (need 3)` });
    for (const it of items) if (!it.includes(" ||| ")) out.push({ problem: `Quick check item has no answer: "${it.slice(0, 40)}"` });
    if (/^:::detailed/m.test(qc[1])) out.push({ problem: "Quick check must come after every detailed block" });
  }
  const text = simpleLessonText(lesson);
  for (const para of text.split(/\n+/)) {
    for (const s of sentencesOf(para)) {
      const n = wordCount(s);
      if (n > MAX_SENTENCE_WORDS) out.push({ problem: `sentence has ${n} words: "${s.slice(0, 70)}..."` });
    }
  }
  const bad = unglossedJargon(text);
  if (bad.length) out.push({ problem: `unglossed jargon: ${bad.join(", ")}` });
  return out;
}
