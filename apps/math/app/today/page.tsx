import type { Metadata } from "next";
import { bankManifest } from "@/lib/bank";
import { TodayClient } from "@/components/TodayClient";

export const metadata: Metadata = { title: "Today", description: "Your daily mixed practice set with spaced repetition." };

export default function TodayPage() {
  return <TodayClient manifest={bankManifest()} />;
}
