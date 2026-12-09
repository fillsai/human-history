import { topicSchema, topicBase, type Topic } from "@/lib/schema";
import { SKELETON } from "./skeleton";
import { ALL_EXPLAIN } from "./explain";

import { FULL_INPUTS } from "./graph";

/**
 * ADD A TOPIC: create content/topics/<id>.ts (see _h.ts), import it in content/graph.ts, and remove its
 * stub from content/skeleton.ts. `bun run test` validates schema, prerequisites and KaTeX.
 */


const withExplain = <T extends { id: string }>(t: T) => {
  const explain = ALL_EXPLAIN[t.id];
  if (!explain) throw new Error(`Missing explain block for topic "${t.id}" (add it to content/explain/<era>.ts)`);
  return { ...t, explain };
};

const full: Topic[] = FULL_INPUTS.map((t) => topicSchema.parse(withExplain({ ...t, status: "available" as const, id: t.id })));
const fullIds = new Set(full.map((t) => t.id));

const stubs: Topic[] = SKELETON.filter((s) => !fullIds.has(s.id)).map((s) =>
  topicSchema.parse(withExplain({ ...topicBase.parse(s), status: "planned" as const })),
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
