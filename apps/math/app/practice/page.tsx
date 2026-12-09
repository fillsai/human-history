import type { Metadata } from "next";
import { AVAILABLE } from "@/content";
import { PracticeDashboard } from "@/components/PracticeDashboard";

export const metadata: Metadata = { title: "Practice", description: "Mastery by topic across every lesson." };

export default function PracticePage() {
  const topics = AVAILABLE.map((t) => ({
    id: t.id,
    title: t.title,
    year: t.year,
    strand: t.strand,
    problemIds: t.problems.map((p) => p.id),
  }));
  return <PracticeDashboard topics={topics} />;
}
