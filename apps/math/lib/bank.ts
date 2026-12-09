import { AVAILABLE } from "@/content";
import type { BankItem, BankManifestTopic } from "@/lib/bank-types";
import type { EraKey } from "@/lib/schema";

/** Server-only. Ids and titles of every available topic, without problem bodies. */
export function bankManifest(): BankManifestTopic[] {
  return AVAILABLE.map((t) => ({
    id: t.id,
    title: t.title,
    year: t.year,
    era: t.era,
    strand: t.strand,
    prerequisites: t.prerequisites,
    problemIds: t.problems.map((p) => p.id),
  }));
}

/** Server-only. Full problems for one era; served by /bank/<era> and fetched on demand by Today. */
export function bankForEra(era: EraKey): BankItem[] {
  return AVAILABLE.filter((t) => t.era === era).flatMap((t) =>
    t.problems.map((problem) => ({ topicId: t.id, topicTitle: t.title, topicYear: t.year, prerequisites: t.prerequisites, problem })),
  );
}
