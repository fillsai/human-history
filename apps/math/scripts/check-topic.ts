/**
 * Usage (from apps/math): bun run scripts/check-topic.ts <topic-id> [...]
 * Fast author feedback for content/topics/<id>.ts: schema, plain-language lesson gate, KaTeX, problem self-grading,
 * baseline metadata. Independent answer verification lives in tests/verify/<era>.ts and runs in vitest.
 */
import { topicSchema } from "../lib/schema";
import { lessonIssues } from "../lib/plain";
import { renderMd, renderMath } from "../lib/md";
import { grade } from "../lib/grade";
import { ALL_EXPLAIN } from "../content/explain";
import { SKELETON } from "../content/skeleton";
import { FULL_INPUTS } from "../content/graph";
import { slug } from "../lib/search";
import baseline from "../tests/baseline-topics.json";

let bad = 0;
const registeredTerms = new Map<string, string>();
for (const f of FULL_INPUTS) for (const g of f.glossary ?? []) registeredTerms.set(slug(g.term), f.id);
const batchTerms = new Map<string, string>();
const fail = (id: string, msg: string) => { console.log(`FAIL ${id}: ${msg}`); bad++; };
const seen = new Set<string>();
for (const id of process.argv.slice(2)) {
  let mod: { default: Record<string, unknown> };
  try { mod = await import(`../content/topics/${id}.ts`); } catch (e) { fail(id, `cannot import: ${(e as Error).message}`); continue; }
  const raw = { ...mod.default, status: "available", explain: ALL_EXPLAIN[id] };
  const r = topicSchema.safeParse(raw);
  if (!r.success) { for (const i of r.error.issues) fail(id, `${i.path.join(".")} ${i.message}`); continue; }
  const t = r.data;
  const b = baseline.find((x) => x.id === id);
  if (!b) fail(id, "not in baseline (unknown topic id)");
  else {
    const got = { id: t.id, title: t.title, strand: t.strand, era: t.era, year: t.year, difficulty: t.difficulty, prerequisites: t.prerequisites };
    if (JSON.stringify(got) !== JSON.stringify(b)) fail(id, `metadata differs from baseline: ${JSON.stringify(b)}`);
  }
  const stub = SKELETON.find((s) => s.id === id);
  if (stub && stub.yearNote !== t.yearNote) fail(id, "yearNote must be copied from the planned entry (run scripts/new-topic.ts)");
  if (!t.yearNote) fail(id, "yearNote is required");
  for (const i of lessonIssues(t.lesson!)) fail(id, `lesson: ${i.problem}`);
  if (t.lesson!.length < 4000) fail(id, `lesson only ${t.lesson!.length} chars (at least 4000, aim for 5500+)`);
  try { renderMd(t.lesson!); } catch (e) { fail(id, `lesson KaTeX: ${(e as Error).message}`); }
  for (const p of t.problems) {
    if (seen.has(p.id)) fail(id, `duplicate problem id ${p.id}`);
    seen.add(p.id);
    if (!p.id.startsWith(`${id}-`)) fail(id, `problem id ${p.id} must start with "${id}-"`);
    for (const [k, s] of [["prompt", p.prompt], ["solution", p.solution], ...p.hints.map((h) => ["hint", h] as const), ...(p.kind === "choice" ? p.options.map((o) => ["option", o] as const) : [])] as [string, string][]) {
      try { renderMd(s); } catch (e) { fail(id, `${p.id} ${k} KaTeX: ${(e as Error).message}`); }
    }
    if (p.hints.length < 1) fail(id, `${p.id} needs a hint`);
    const ok = p.kind === "numeric" ? grade(p, String(p.answer)) : p.kind === "symbolic" ? grade(p, p.answer) : grade(p, p.correct);
    if (ok.status !== "correct") fail(id, `${p.id} does not grade its own reference answer`);
    if (p.kind === "numeric" && !Number.isInteger(p.answer * 100) && !(p.tolerance > 0)) fail(id, `${p.id} non-terminating answer needs tolerance`);
  }
  if (new Set(t.problems.map((p) => p.kind)).size < 2) fail(id, "needs at least two problem kinds");
  for (const f of t.sheet!.formulas) { try { renderMath(f.tex, true); } catch (e) { fail(id, `formula "${f.name}" KaTeX: ${(e as Error).message}`); } }
  for (const g of t.glossary) if (!g.plain) fail(id, `glossary "${g.term}" needs a plain one-line definition`);
  for (const g of t.glossary) {
    const k = slug(g.term);
    const other = batchTerms.get(k) ?? (registeredTerms.get(k) !== id ? registeredTerms.get(k) : undefined);
    if (other) fail(id, `glossary term "${g.term}" already defined in topic ${other}; pick a more specific term or drop it`);
    batchTerms.set(k, id);
  }
  if (t.glossary.length < 3) fail(id, "needs at least 3 glossary terms");
  if (!bad) console.log(`ok ${id}: ${t.problems.length} problems, lesson ${t.lesson!.length} chars`);
}
console.log(bad ? `${bad} problem(s)` : "all ok");
process.exit(bad ? 1 : 0);
