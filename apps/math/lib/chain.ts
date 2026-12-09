/** Pure graph helpers for the focus panel and chain highlighting. */
export interface ChainTopic {
  id: string;
  prerequisites: string[];
  status: "available" | "planned";
  difficulty: number;
}

export function dependentsOf(topics: ChainTopic[]): Record<string, string[]> {
  const m: Record<string, string[]> = {};
  for (const t of topics) for (const p of t.prerequisites) (m[p] ??= []).push(t.id);
  return m;
}

/** Every topic `id` transitively needs, back to the roots (excludes `id`). */
export function ancestors(id: string, byId: Record<string, ChainTopic>): Set<string> {
  const out = new Set<string>();
  const stack = [...(byId[id]?.prerequisites ?? [])];
  while (stack.length) {
    const cur = stack.pop()!;
    if (out.has(cur) || !byId[cur]) continue;
    out.add(cur);
    stack.push(...byId[cur].prerequisites);
  }
  return out;
}

/** Every topic that transitively builds on `id` (excludes `id`). */
export function descendants(id: string, dependents: Record<string, string[]>): Set<string> {
  const out = new Set<string>();
  const stack = [...(dependents[id] ?? [])];
  while (stack.length) {
    const cur = stack.pop()!;
    if (out.has(cur)) continue;
    out.add(cur);
    stack.push(...(dependents[cur] ?? []));
  }
  return out;
}

export type TopicState = "done" | "ready" | "locked" | "planned";

export function topicState(t: ChainTopic, completed: Record<string, number>): TopicState {
  if (t.status === "planned") return "planned";
  if (completed[t.id]) return "done";
  return t.prerequisites.every((p) => completed[p]) ? "ready" : "locked";
}

/** "Learnable now": a written lesson that is not finished and whose prerequisites are all complete. */
export function learnableNow(t: ChainTopic, completed: Record<string, number>): boolean {
  return topicState(t, completed) === "ready";
}

/** The next guided step in chronological order, or undefined when every lesson is done. */
export function nextStep<T extends ChainTopic & { year: number }>(topics: T[], completed: Record<string, number>): T | undefined {
  return [...topics].sort((a, b) => a.year - b.year || a.id.localeCompare(b.id)).find((t) => learnableNow(t, completed));
}
