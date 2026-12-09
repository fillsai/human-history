/** Usage: bun run scripts/new-topic.ts <topic-id>  Prints the exact planned metadata (and its explainer) so authors copy it verbatim. */
import { SKELETON } from "../content/skeleton";
import { ALL_EXPLAIN } from "../content/explain";

for (const id of process.argv.slice(2)) {
  const s = SKELETON.find((x) => x.id === id);
  if (!s) { console.log(`// ${id}: no planned stub (already registered?)`); continue; }
  const j = JSON.stringify;
  console.log(`// ---- ${id} ----`);
  console.log(`  id: ${j(s.id)},\n  title: ${j(s.title)},\n  strand: ${j(s.strand)},\n  era: ${j(s.era)},\n  year: ${s.year},\n  yearNote: ${j(s.yearNote ?? "")},\n  origin: ${j(s.origin)},\n  prerequisites: ${j(s.prerequisites)},\n  difficulty: ${s.difficulty},\n  summary: ${j(s.summary)},`);
  const e = ALL_EXPLAIN[id];
  if (e) console.log(`// explainer (already authored, do not edit; your lesson should agree with it and may reuse its analogy):\n// ${j(e).slice(0, 900)}`);
}
