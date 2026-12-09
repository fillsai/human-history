import { z } from "zod";

/** Strands = horizontal lanes of the map (the branches of mathematics). */
export const STRANDS = [
  "numbers",
  "geometry",
  "algebra",
  "analysis",
  "discrete",
  "probability",
  "logic",
  "topology",
  "computation",
] as const;
export type Strand = (typeof STRANDS)[number];

export const ERA_KEYS = [
  "counting",
  "rivers",
  "greece",
  "transmission",
  "renaissance",
  "calculus",
  "enlightenment",
  "rigor",
  "modern",
] as const;
export type EraKey = (typeof ERA_KEYS)[number];

export const idSchema = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "kebab-case id");

export const eraSchema = z.object({
  key: z.enum(ERA_KEYS),
  name: z.string().min(2),
  /** Inclusive start / exclusive end, astronomical year (negative = BCE). */
  start: z.number().int(),
  end: z.number().int(),
  blurb: z.string().min(10),
});
export type Era = z.infer<typeof eraSchema>;

export const strandSchema = z.object({
  key: z.enum(STRANDS),
  name: z.string(),
  blurb: z.string(),
});

// ---------- practice problems ----------
const problemBase = {
  id: idSchema,
  /** Markdown with $inline$ and $$display$$ KaTeX. */
  prompt: z.string().min(3),
  /** Progressive hints, gentlest first. */
  hints: z.array(z.string().min(2)).max(4).default([]),
  /** Full worked solution (markdown). */
  solution: z.string().min(5),
  /** 1 = warm-up, 2 = standard, 3 = challenge. */
  level: z.union([z.literal(1), z.literal(2), z.literal(3)]).default(2),
};

export const numericProblem = z.object({
  ...problemBase,
  kind: z.literal("numeric"),
  /** Accepts integers, decimals, fractions ("3/4"), and mixed forms. */
  answer: z.number(),
  tolerance: z.number().min(0).default(0),
  unit: z.string().optional(),
});

export const choiceProblem = z.object({
  ...problemBase,
  kind: z.literal("choice"),
  options: z.array(z.string().min(1)).min(2).max(6),
  correct: z.number().int().min(0),
});

export const symbolicProblem = z.object({
  ...problemBase,
  kind: z.literal("symbolic"),
  /** Reference expression, e.g. "a^2+b^2". Graded by numeric equivalence. */
  answer: z.string().min(1),
  variables: z.array(z.string().regex(/^[a-z]$/)).default([]),
});

export const problemSchema = z.discriminatedUnion("kind", [numericProblem, choiceProblem, symbolicProblem]);
export type Problem = z.infer<typeof problemSchema>;
export type NumericProblem = z.infer<typeof numericProblem>;
export type ChoiceProblem = z.infer<typeof choiceProblem>;
export type SymbolicProblem = z.infer<typeof symbolicProblem>;

// ---------- reference material ----------
export const formulaSchema = z.object({
  name: z.string().min(2),
  tex: z.string().min(1),
  note: z.string().optional(),
});

export const cheatSheetSchema = z.object({
  formulas: z.array(formulaSchema).default([]),
  keyIdeas: z.array(z.string().min(3)).min(2),
  pitfalls: z.array(z.string().min(3)).default([]),
});
export type CheatSheet = z.infer<typeof cheatSheetSchema>;

export const glossarySchema = z.object({
  term: z.string().min(2),
  definition: z.string().min(5),
  /** Word origin (Greek/Latin/Arabic/Sanskrit...). */
  etymology: z.string().optional(),
  /** Who coined or first used it, and when. */
  origin: z.string().optional(),
  /** One-line definition in everyday words (shown first; `definition` is the precise version). */
  plain: z.string().min(5).optional(),
});
export type GlossaryTerm = z.infer<typeof glossarySchema>;

// ---------- plain-language layer ----------
/**
 * The plain-words explainer every topic must have (Sprint C). Written for a curious 12-year-old:
 * short sentences, no jargon without a gloss. Checked by tests/plain.test.ts.
 */
export const explainSchema = z.object({
  /** 3-5 short sentences: what this is, in everyday words. */
  inSimpleWords: z.string().min(120),
  /** One everyday comparison. */
  analogy: z.string().min(30),
  /** The real problem people were trying to solve. */
  whyItMattered: z.string().min(30),
  /** Ids of ideas that directly build on this one (a subset of the topics that list it as a prerequisite). */
  whatItUnlocks: z.array(idSchema).max(5).default([]),
  /** One typical misunderstanding, and the fix. */
  commonConfusion: z.string().min(30),
  /** A 30-second mental exercise. */
  tryIt: z.string().min(30),
});
export type Explain = z.infer<typeof explainSchema>;
/** Shape of a content/explain/<era>.ts file: topic id -> explainer. */
export type ExplainMap = Record<string, z.input<typeof explainSchema>>;

// ---------- topics ----------
export const topicBase = z.object({
  id: idSchema,
  title: z.string().min(2),
  strand: z.enum(STRANDS),
  era: z.enum(ERA_KEYS),
  /** Approximate year of the key discovery (negative = BCE). */
  year: z.number().int(),
  yearNote: z.string().optional(),
  /** Culture or people credited. */
  origin: z.string().min(2),
  prerequisites: z.array(idSchema).default([]),
  /** 1 elementary, 2 school, 3 early undergraduate, 4 advanced undergraduate, 5 graduate / research. */
  difficulty: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
  summary: z.string().min(10),
});

export const topicSchema = topicBase
  .extend({
    status: z.enum(["available", "planned"]),
    /** Required for every topic, stub or full. */
    explain: explainSchema,
    lesson: z.string().optional(),
    objectives: z.array(z.string()).default([]),
    minutes: z.number().int().positive().optional(),
    problems: z.array(problemSchema).default([]),
    sheet: cheatSheetSchema.optional(),
    glossary: z.array(glossarySchema).default([]),
  })
  .superRefine((t, ctx) => {
    if (t.status === "available") {
      if (!t.lesson || t.lesson.length < 400) ctx.addIssue({ code: "custom", message: `${t.id}: lesson missing or too short` });
      if (t.problems.length < 4) ctx.addIssue({ code: "custom", message: `${t.id}: needs at least 4 problems` });
      if (!t.sheet) ctx.addIssue({ code: "custom", message: `${t.id}: needs a cheat sheet` });
      if (t.objectives.length < 2) ctx.addIssue({ code: "custom", message: `${t.id}: needs objectives` });
    }
    for (const p of t.problems) {
      if (p.kind === "choice" && p.correct >= p.options.length) ctx.addIssue({ code: "custom", message: `${p.id}: correct index out of range` });
    }
    if (t.prerequisites.includes(t.id)) ctx.addIssue({ code: "custom", message: `${t.id}: depends on itself` });
  });

export type Topic = z.infer<typeof topicSchema>;
export type TopicStub = z.infer<typeof topicBase>;

/** Authoring shape for a full topic file (status is implied "available"). */
export type TopicInput = Omit<z.input<typeof topicSchema>, "status" | "explain">;
