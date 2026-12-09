/** Usage: bun run scripts/check-explain.ts [era ...]  Checks content/explain/<era>.ts against the schema, graph and readability rules. */
import { explainSchema } from "../lib/schema";
import { readabilityIssues } from "../lib/plain";
import { RAW_GRAPH } from "../content/graph";
import { ALL_EXPLAIN } from "../content/explain";

const eras = process.argv.slice(2);
let bad = 0;
const DEPENDENTS: Record<string, string[]> = {};
for (const t of RAW_GRAPH) for (const p of t.prerequisites) (DEPENDENTS[p] ??= []).push(t.id);
const ids = RAW_GRAPH.filter((t) => eras.length === 0 || eras.includes(t.era)).map((t) => t.id);
for (const id of ids) {
  const raw = ALL_EXPLAIN[id];
  if (!raw) {
    console.log(`MISSING ${id}`);
    bad++;
    continue;
  }
  const p = explainSchema.safeParse(raw);
  if (!p.success) {
    console.log(`SCHEMA ${id}: ${p.error.issues.map((i) => i.path.join(".") + " " + i.message).join("; ")}`);
    bad++;
    continue;
  }
  const dep = new Set(DEPENDENTS[id] ?? []);
  for (const u of p.data.whatItUnlocks) if (!dep.has(u)) { console.log(`UNLOCK ${id}: ${u} does not list ${id} as a prerequisite`); bad++; }
  if (dep.size > 0 && p.data.whatItUnlocks.length < Math.min(dep.size, 3)) { console.log(`UNLOCK ${id}: list at least ${Math.min(dep.size, 3)} of [${[...dep].join(", ")}]`); bad++; }
  for (const i of readabilityIssues(p.data)) { console.log(`READ ${id} [${i.where}]: ${i.problem}`); bad++; }
}
console.log(bad === 0 ? `OK ${ids.length} topics` : `${bad} problems`);
process.exit(bad ? 1 : 0);
