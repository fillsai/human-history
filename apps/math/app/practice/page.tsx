import type { Metadata } from "next";
import { bankManifest } from "@/lib/bank";
import { PracticeDashboard } from "@/components/PracticeDashboard";

export const metadata: Metadata = { title: "Practice", description: "Mastery by topic across every lesson." };

export default function PracticePage() {
  return <PracticeDashboard topics={bankManifest()} />;
}
