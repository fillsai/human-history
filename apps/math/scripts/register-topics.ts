/**
 * Usage: bun run scripts/register-topics.ts
 * Registers every content/topics/<id>.ts (except _h.ts) in content/graph.ts and removes the matching planned stub
 * from content/skeleton.ts. Safe to re-run. `tests/baseline-topics.json` proves the metadata did not drift.
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const files = readdirSync(join(root, "content/topics")).filter((f) => f.endsWith(".ts") && !f.startsWith("_")).map((f) => f.slice(0, -3)).sort();
const ident = (id: string) => "t_" + id.replace(/-/g, "_");

const graphPath = join(root, "content/graph.ts");
const g = readFileSync(graphPath, "utf8");
const start = g.indexOf("// BEGIN GENERATED TOPICS");
const head = start >= 0 ? g.slice(0, start) : g.slice(0, g.indexOf('import tally from'));
const tail = g.slice(g.indexOf("/** Raw id / era"));
const body =
  "// BEGIN GENERATED TOPICS (scripts/register-topics.ts)\n" +
  files.map((f) => `import ${ident(f)} from "./topics/${f}";`).join("\n") +
  `\n\nexport const FULL_INPUTS: TopicInput[] = [\n${files.map((f) => `  ${ident(f)},`).join("\n")}\n];\n// END GENERATED TOPICS\n\n`;
writeFileSync(graphPath, head + body + tail);

const skPath = join(root, "content/skeleton.ts");
const lines = readFileSync(skPath, "utf8").split("\n");
const ids = new Set(files);
let removed = 0;
const kept = lines.filter((l) => {
  const m = /^\s*S\("([a-z0-9-]+)"/.exec(l);
  if (m && ids.has(m[1])) {
    removed++;
    return false;
  }
  return true;
});
writeFileSync(skPath, kept.join("\n"));
console.log(`registered ${files.length} topics, removed ${removed} stubs`);
