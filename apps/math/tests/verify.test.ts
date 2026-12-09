import { describe, expect, it } from "vitest";
import { AVAILABLE } from "@/content";
import { evaluate, parseExpr } from "@/lib/expr";
import { LEGACY_TOPICS, VERIFY } from "./verify";

const problems = AVAILABLE.filter((t) => !LEGACY_TOPICS.has(t.id)).flatMap((t) => t.problems.map((p) => ({ t, p })));

/** Deterministic sample points (a small LCG) so failures are reproducible. */
function samples(vars: string[], n: number, [lo, hi]: [number, number]): Record<string, number>[] {
  let s = 12345;
  const rnd = () => ((s = (s * 1103515245 + 12345) % 2147483648) / 2147483648);
  return Array.from({ length: n }, () => Object.fromEntries(vars.map((v) => [v, +(lo + (hi - lo) * rnd()).toFixed(3)])));
}

describe("independent verification of every authored problem", () => {
  it("every problem of every new topic has an independent verifier, and no verifier is orphaned", () => {
    const missing = problems.filter(({ p }) => !VERIFY[p.id]).map(({ p }) => p.id);
    expect(missing).toEqual([]);
    const ids = new Set(AVAILABLE.flatMap((t) => t.problems.map((p) => p.id)));
    expect(Object.keys(VERIFY).filter((id) => !ids.has(id))).toEqual([]);
  });

  it("numeric answers match their independent recomputation", () => {
    const bad: string[] = [];
    for (const { p } of problems) {
      const v = VERIFY[p.id];
      if (p.kind !== "numeric") continue;
      if (v?.kind !== "numeric") { bad.push(`${p.id}: wrong verifier kind`); continue; }
      const got = v.value();
      const tol = p.tolerance + 1e-9 * Math.max(1, Math.abs(p.answer));
      if (!Number.isFinite(got) || Math.abs(got - p.answer) > tol) bad.push(`${p.id}: authored ${p.answer}, recomputed ${got}`);
    }
    expect(bad).toEqual([]);
  });

  it("symbolic answers agree with their independent function at many points", () => {
    const bad: string[] = [];
    for (const { p } of problems) {
      if (p.kind !== "symbolic") continue;
      const v = VERIFY[p.id];
      if (v?.kind !== "symbolic") { bad.push(`${p.id}: wrong verifier kind`); continue; }
      const node = parseExpr(p.answer, p.variables);
      for (const pt of samples(p.variables, 12, v.domain ?? [1.1, 3.7])) {
        const a = evaluate(node, pt);
        const b = v.f(pt);
        if (!Number.isFinite(a) || !Number.isFinite(b) || Math.abs(a - b) > 1e-8 * Math.max(1, Math.abs(b))) {
          bad.push(`${p.id}: at ${JSON.stringify(pt)} authored ${a}, recomputed ${b}`);
          break;
        }
      }
    }
    expect(bad).toEqual([]);
  });

  it("choice answers match the verifier's own judgement, options are distinct and the key is not always first", () => {
    const bad: string[] = [];
    for (const { t, p } of problems) {
      if (p.kind !== "choice") continue;
      const v = VERIFY[p.id];
      if (v?.kind !== "choice") { bad.push(`${p.id}: wrong verifier kind`); continue; }
      if (v.correct !== p.correct) bad.push(`${p.id}: authored option ${p.correct}, verifier option ${v.correct}`);
      const norm = p.options.map((o) => o.trim().toLowerCase());
      if (new Set(norm).size !== norm.length) bad.push(`${p.id}: duplicate options`);
      void t;
    }
    expect(bad).toEqual([]);
    const flat: string[] = [];
    for (const t of AVAILABLE.filter((x) => !LEGACY_TOPICS.has(x.id))) {
      const keys = t.problems.filter((p) => p.kind === "choice").map((p) => (p.kind === "choice" ? p.correct : -1));
      if (keys.length >= 3 && new Set(keys).size < 2) flat.push(`${t.id}: correct option index is the same in every choice problem`);
    }
    expect(flat).toEqual([]);
  });

  it("each new topic mixes problem kinds and includes a hint on every problem", () => {
    for (const t of AVAILABLE.filter((x) => !LEGACY_TOPICS.has(x.id))) {
      expect(t.problems.length, t.id).toBeGreaterThanOrEqual(4);
      expect(new Set(t.problems.map((p) => p.kind)).size, `${t.id} kinds`).toBeGreaterThanOrEqual(2);
      for (const p of t.problems) expect(p.hints.length, `${p.id} hints`).toBeGreaterThanOrEqual(1);
    }
  });
});
