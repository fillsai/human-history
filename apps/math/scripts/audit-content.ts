/**
 * Content audit for the chronology. Run from apps/math:  bun run audit
 * Exits 1 on structural errors (era bounds, prerequisite later in time, cycles, missing ids).
 * Warnings (yearNote / origin mismatches) are for the human reviewer.
 */
import { TOPICS } from "../content";
import { auditTopics } from "../lib/audit";
import { formatYear } from "../content/meta";

const report = auditTopics(TOPICS);

console.log(`Audited ${TOPICS.length} topics.\n`);
console.log("Density per era (topics per century):");
for (const d of report.density) {
  console.log(`  ${d.era.padEnd(14)} ${formatYear(d.start).padStart(11)} to ${formatYear(d.end).padEnd(11)} ${String(d.topics).padStart(3)} topics  ${d.perCentury.toFixed(2)}/century`);
}
const noted = TOPICS.filter((t) => t.yearNote).length;
console.log(`\nTopics with a yearNote: ${noted}/${TOPICS.length}`);

if (report.warnings.length) {
  console.log(`\nWarnings (${report.warnings.length}):`);
  for (const w of report.warnings) console.log(`  - ${w}`);
}
if (report.errors.length) {
  console.error(`\nErrors (${report.errors.length}):`);
  for (const e of report.errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log("\nAudit passed.");
