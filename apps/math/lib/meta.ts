import type { Topic } from "@/lib/schema";

/** Lightweight topic record safe to ship to the client (no lesson bodies or problems). */
export interface TopicMeta {
  id: string;
  title: string;
  strand: Topic["strand"];
  era: Topic["era"];
  year: number;
  origin: string;
  difficulty: Topic["difficulty"];
  prerequisites: string[];
  summary: string;
  status: Topic["status"];
  problemCount: number;
}

export function toMeta(t: Topic): TopicMeta {
  return {
    id: t.id,
    title: t.title,
    strand: t.strand,
    era: t.era,
    year: t.year,
    origin: t.origin,
    difficulty: t.difficulty,
    prerequisites: t.prerequisites,
    summary: t.summary,
    status: t.status,
    problemCount: t.problems.length,
  };
}
