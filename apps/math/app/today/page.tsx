import type { Metadata } from "next";
import { AVAILABLE } from "@/content";
import { TodayClient, type BankItem } from "@/components/TodayClient";

export const metadata: Metadata = { title: "Today", description: "Your daily mixed practice set with spaced repetition." };

export default function TodayPage() {
  const bank: BankItem[] = AVAILABLE.flatMap((t) =>
    t.problems.map((problem) => ({ topicId: t.id, topicTitle: t.title, topicYear: t.year, prerequisites: t.prerequisites, problem })),
  );
  return <TodayClient bank={bank} />;
}
