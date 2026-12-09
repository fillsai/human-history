"use client";

import { progress, useProgress } from "@/lib/store";

/** Lesson body with a Simple / Detailed toggle. The reader's choice is remembered on this device. */
export function LessonView({ html }: { html: string }) {
  const { prefs } = useProgress();
  const mode = prefs.detail ?? "simple";
  const btn = (m: "simple" | "detailed", label: string) => (
    <button
      type="button"
      className={`btn px-3 py-1 ${mode === m ? "bg-amber/10 font-semibold" : ""}`}
      aria-pressed={mode === m}
      onClick={() => progress.setDetail(m)}
      data-testid={`mode-${m}`}
    >
      {label}
    </button>
  );
  return (
    <div data-mode={mode} data-testid="lesson-view">
      <div className="no-print mb-5 flex flex-wrap items-center gap-2" role="group" aria-label="Lesson detail level">
        <span className="label mr-1">Reading mode</span>
        {btn("simple", "Simple")}
        {btn("detailed", "Detailed")}
        <span className="font-mono text-xs text-faint">{mode === "simple" ? "Plain words only." : "Includes the closer-look sections."}</span>
      </div>
      <div className="prose-math" data-testid="lesson" dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}
