"use client";

import { useId, useMemo, useRef, useState } from "react";
import { Md } from "@/components/Md";
import { parseExpr, toTex } from "@/lib/expr";
import { grade } from "@/lib/grade";
import { renderMath } from "@/lib/md";
import type { Problem } from "@/lib/schema";
import type { Outcome } from "@/lib/srs";
import { progress } from "@/lib/store";

type Phase = "open" | "correct" | "revealed";

export interface ProblemCardProps {
  problem: Problem;
  index?: number;
  mode?: "practice" | "review";
  label?: string;
  /** Called once when the problem is resolved (answered correctly or given up). */
  onResolved?: (outcome: Outcome) => void;
  autoFocus?: boolean;
}

const KIND_LABEL = { numeric: "Numeric", choice: "Multiple choice", symbolic: "Symbolic" } as const;

export function ProblemCard({ problem, index, mode = "practice", label, onResolved, autoFocus }: ProblemCardProps) {
  const uid = useId();
  const [text, setText] = useState("");
  const [choice, setChoice] = useState<number | null>(null);
  const [phase, setPhase] = useState<Phase>("open");
  const [wrong, setWrong] = useState(0);
  const [hints, setHints] = useState(0);
  const [message, setMessage] = useState<{ kind: "invalid" | "wrong" | "correct" | "revealed"; text: string } | null>(null);
  const [showSolution, setShowSolution] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const resolve = (outcome: Outcome) => {
    progress.record(problem.id, outcome, mode);
    onResolved?.(outcome);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phase !== "open") return;
    const result = grade(problem, problem.kind === "choice" ? choice : text);
    if (result.status === "invalid") {
      setMessage({ kind: "invalid", text: result.message });
      return;
    }
    if (result.status === "correct") {
      setPhase("correct");
      setMessage({ kind: "correct", text: wrong === 0 && hints === 0 ? "Correct. Clean solve." : "Correct." });
      resolve({ correct: true, wrongTries: wrong, hints, revealed: false });
    } else {
      const n = wrong + 1;
      setWrong(n);
      setMessage({
        kind: "wrong",
        text: n >= 2 && hints < problem.hints.length ? "Not yet. Try a hint, or look again at the lesson." : "Not yet. Check your work and try again.",
      });
      inputRef.current?.select();
    }
  };

  const reveal = () => {
    if (phase === "open") {
      setPhase("revealed");
      setMessage({ kind: "revealed", text: "Solution revealed. This one will come back for review." });
      resolve({ correct: false, wrongTries: wrong, hints, revealed: true });
    }
    setShowSolution(true);
  };

  const retry = () => {
    setPhase("open");
    setText("");
    setChoice(null);
    setWrong(0);
    setHints(0);
    setMessage(null);
    setShowSolution(false);
  };

  const preview = useMemo(() => {
    if (problem.kind !== "symbolic" || !text.trim()) return null;
    try {
      return renderMath(toTex(parseExpr(text, problem.variables)), false);
    } catch {
      return null;
    }
  }, [problem, text]);

  const done = phase !== "open";
  const feedbackId = `${uid}-fb`;

  return (
    <article id={problem.id} className="card p-5 scroll-mt-24" data-problem={problem.id} data-phase={phase} aria-labelledby={`${uid}-t`}>
      <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1">
        {index !== undefined && <span className="font-mono text-xs text-amber">#{index + 1}</span>}
        <span id={`${uid}-t`} className="label">
          {KIND_LABEL[problem.kind]} · level {problem.level}
          {label ? ` · ${label}` : ""}
        </span>
      </div>
      <Md src={problem.prompt} className="prose-math" />

      <form onSubmit={submit} className="mt-4" aria-describedby={feedbackId} noValidate>
        {problem.kind === "choice" ? (
          <fieldset disabled={done} className="space-y-2 border-0 p-0">
            <legend className="sr-only">Choose one answer</legend>
            {problem.options.map((o, i) => (
              <label
                key={i}
                className={`flex cursor-pointer items-start gap-3 rounded border px-3 py-2 transition-colors ${
                  choice === i ? "border-amber bg-amber/10" : "border-line hover:border-cyan"
                } ${done && i === problem.correct ? "border-emerald-400 bg-emerald-400/10" : ""}`}
              >
                <input
                  type="radio"
                  name={`${uid}-choice`}
                  checked={choice === i}
                  onChange={() => setChoice(i)}
                  className="mt-1.5 accent-[#ffc857]"
                  autoFocus={autoFocus && i === 0}
                />
                <span className="font-mono text-xs leading-7 text-faint">{String.fromCharCode(65 + i)}</span>
                <Md src={o} inline className="text-dim" />
              </label>
            ))}
          </fieldset>
        ) : (
          <div>
            <label htmlFor={`${uid}-in`} className="label mb-1 block">
              {problem.kind === "numeric" ? `Your answer${problem.unit ? ` (${problem.unit})` : ""}` : "Your expression"}
            </label>
            <input
              id={`${uid}-in`}
              ref={inputRef}
              value={text}
              onChange={(e) => setText(e.target.value)}
              disabled={done}
              autoFocus={autoFocus}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              inputMode={problem.kind === "numeric" ? "decimal" : "text"}
              placeholder={problem.kind === "numeric" ? "e.g. 12, 3.5 or 3/4" : "e.g. 2a + b^2"}
              className="w-full max-w-md rounded border border-line bg-ink px-3 py-2 font-mono text-base text-chalk placeholder:text-faint focus:border-amber"
              data-testid="answer-input"
            />
            {problem.kind === "symbolic" && (
              <div className="mt-2 min-h-[2rem] text-dim" aria-label="Preview of your expression" role="img">
                {preview ? <span dangerouslySetInnerHTML={{ __html: preview }} /> : <span className="font-mono text-xs text-faint">Preview appears as you type. Use * / ^ and ( ).</span>}
              </div>
            )}
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {!done && (
            <button type="submit" className="btn btn-primary" data-testid="check-btn">
              Check
            </button>
          )}
          {!done && problem.hints.length > 0 && (
            <button type="button" className="btn" onClick={() => setHints((h) => Math.min(problem.hints.length, h + 1))} disabled={hints >= problem.hints.length} data-testid="hint-btn">
              Hint ({problem.hints.length - hints} left)
            </button>
          )}
          {phase === "open" && (
            <button type="button" className="btn" onClick={reveal} data-testid="reveal-btn">
              Show solution
            </button>
          )}
          {phase === "correct" && (
            <button type="button" className="btn" onClick={() => setShowSolution((s) => !s)} aria-expanded={showSolution}>
              {showSolution ? "Hide" : "Show"} worked solution
            </button>
          )}
          {done && mode === "practice" && (
            <button type="button" className="btn" onClick={retry}>
              Try again
            </button>
          )}
        </div>
      </form>

      <div id={feedbackId} role="status" aria-live="polite" className="mt-3 min-h-[1.5rem]" data-testid="feedback">
        {message && (
          <p
            className={`font-mono text-sm ${
              message.kind === "correct" ? "text-emerald-300" : message.kind === "wrong" ? "text-red-300" : message.kind === "invalid" ? "text-amber" : "text-cyan"
            }`}
          >
            {message.kind === "correct" ? "✓ " : message.kind === "wrong" ? "✗ " : ""}
            {message.text}
          </p>
        )}
      </div>

      {hints > 0 && (
        <ol className="mt-2 list-decimal space-y-1 pl-6 text-dim" aria-label="Hints" data-testid="hints">
          {problem.hints.slice(0, hints).map((h, i) => (
            <li key={i}>
              <Md src={h} inline />
            </li>
          ))}
        </ol>
      )}

      {showSolution && (
        <div className="mt-3 rounded border border-dashed border-line p-4" data-testid="solution">
          <p className="label mb-1">Worked solution</p>
          <Md src={problem.solution} className="prose-math" />
        </div>
      )}
    </article>
  );
}
