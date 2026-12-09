"use client";

import { ProblemCard } from "@/components/ProblemCard";
import type { Problem } from "@/lib/schema";
import { useProgress } from "@/lib/store";

export function PracticeSet({ problems }: { problems: Problem[] }) {
  const { attempts, cards } = useProgress();
  const solved = problems.filter((p) => attempts[p.id]?.correct).length;
  const scheduled = problems.filter((p) => cards[p.id]).length;
  return (
    <div>
      <p className="font-mono text-xs text-faint" data-testid="practice-summary">
        Solved {solved} of {problems.length} · {scheduled} in your review schedule
      </p>
      <div className="mt-4 space-y-4" data-testid="problems">
        {problems.map((p, i) => (
          <ProblemCard key={p.id} problem={p} index={i} mode="practice" />
        ))}
      </div>
    </div>
  );
}
