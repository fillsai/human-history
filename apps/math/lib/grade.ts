import type { Problem } from "@/lib/schema";
import { ParseError, evaluate, parseExpr, variablesOf } from "@/lib/expr";

export type GradeResult =
  | { status: "correct" }
  | { status: "wrong"; hint?: string }
  | { status: "invalid"; message: string };

/** Parse "12", "-3.5", "3/4", "1 1/2", "1,234", "45°", "15 ft" into a number; null if unreadable. */
export function parseNumeric(raw: string): number | null {
  let s = raw.trim().replace(/[−–—]/g, "-").replace(/\u00a0/g, " ");
  if (!s) return null;
  if (/^[+-]?\d{1,3}(,\d{3})+(\.\d+)?/.test(s)) s = s.replace(/,/g, "");
  const m = /^([+-]?)\s*(?:(\d+)\s+(\d+)\s*\/\s*(\d+)|(\d+)\s*\/\s*(\d+)|(\d*\.?\d+(?:[eE][+-]?\d+)?|\d+\.))\s*(?:°|%|[a-zA-Z.]{1,6})?$/.exec(s);
  if (!m) return null;
  const sign = m[1] === "-" ? -1 : 1;
  let v: number;
  if (m[2] !== undefined) {
    if (Number(m[4]) === 0) return null;
    v = Number(m[2]) + Number(m[3]) / Number(m[4]);
  } else if (m[5] !== undefined) {
    if (Number(m[6]) === 0) return null;
    v = Number(m[5]) / Number(m[6]);
  } else v = Number(m[7]);
  return Number.isFinite(v) ? sign * v : null;
}

export function gradeNumeric(input: string, answer: number, tolerance = 0): GradeResult {
  const v = parseNumeric(input);
  if (v === null) return { status: "invalid", message: "Enter a number such as 12, 3.5 or 3/4." };
  const tol = Math.max(tolerance, 1e-9 * Math.max(1, Math.abs(answer)));
  return Math.abs(v - answer) <= tol ? { status: "correct" } : { status: "wrong" };
}

/** Deterministic pseudo-random generator so grading is reproducible. */
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Are two expressions equal as functions? Checked at many random points (a standard identity test). */
export function expressionsEquivalent(a: string, b: string, variables: string[] = []): boolean {
  const ta = parseExpr(a, variables);
  const tb = parseExpr(b, variables);
  const names = [...new Set([...variablesOf(ta), ...variablesOf(tb), ...variables])];
  const rnd = mulberry32(0x9e3779b9);
  let valid = 0;
  for (let i = 0; i < 40 && valid < 12; i++) {
    const env: Record<string, number> = {};
    for (const n of names) {
      const mag = 0.5 + rnd() * 3.5; // keep away from 0 and from huge values
      env[n] = (rnd() < 0.5 ? -1 : 1) * (i % 3 === 0 ? Math.round(mag) || 1 : mag);
    }
    const va = evaluate(ta, env);
    const vb = evaluate(tb, env);
    if (!Number.isFinite(va) || !Number.isFinite(vb)) continue; // outside the domain of one side
    if (Math.abs(va - vb) > 1e-7 * Math.max(1, Math.abs(va), Math.abs(vb))) return false;
    valid++;
  }
  return valid >= 3;
}

export function gradeSymbolic(input: string, answer: string, variables: string[] = []): GradeResult {
  try {
    parseExpr(input, variables);
  } catch (e) {
    return { status: "invalid", message: e instanceof ParseError ? `Could not read that expression (${e.message}). Use * / ^ and parentheses.` : "Could not read that expression." };
  }
  try {
    return expressionsEquivalent(input, answer, variables) ? { status: "correct" } : { status: "wrong" };
  } catch {
    return { status: "invalid", message: "Could not read that expression." };
  }
}

export function gradeChoice(selected: number | null, correct: number): GradeResult {
  if (selected === null) return { status: "invalid", message: "Choose an option first." };
  return selected === correct ? { status: "correct" } : { status: "wrong" };
}

/** Grade any problem. `answer` is a string for numeric/symbolic, or the chosen index (as number) for choice. */
export function grade(problem: Problem, answer: string | number | null): GradeResult {
  switch (problem.kind) {
    case "numeric":
      return gradeNumeric(String(answer ?? ""), problem.answer, problem.tolerance);
    case "symbolic":
      return gradeSymbolic(String(answer ?? ""), problem.answer, problem.variables);
    case "choice":
      return gradeChoice(typeof answer === "number" ? answer : null, problem.correct);
  }
}
