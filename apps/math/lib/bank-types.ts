import type { EraKey, Problem } from "@/lib/schema";

/** One problem with the topic facts the Today session needs. */
export interface BankItem {
  topicId: string;
  topicTitle: string;
  topicYear: number;
  prerequisites: string[];
  problem: Problem;
}

/** Light per-topic record (no problem bodies) that Today and Practice ship to the client. */
export interface BankManifestTopic {
  id: string;
  title: string;
  year: number;
  era: EraKey;
  strand: import("@/lib/schema").Strand;
  prerequisites: string[];
  problemIds: string[];
}

/** URL of the lazily fetched problem bank for one era. */
export const bankUrl = (era: EraKey) => `/bank/${era}`;
