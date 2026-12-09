import { describe, expect, it } from "vitest";
import { AVAILABLE } from "@/content";
import { expressionsEquivalent, gradeChoice, gradeNumeric, gradeSymbolic, grade, parseNumeric } from "@/lib/grade";
import { parseExpr, toTex } from "@/lib/expr";
import { renderMath } from "@/lib/md";
import { MIN_EASE, START_EASE, addDays, computeStreak, dayKey, isDue, qualityOf, review, startOfDay } from "@/lib/srs";
import { buildSession, isWeak, masteryOf } from "@/lib/session";

describe("numeric grader", () => {
  it("parses integers, decimals, fractions, mixed numbers, commas, units and unicode minus", () => {
    expect(parseNumeric("12")).toBe(12);
    expect(parseNumeric("  -3.5 ")).toBe(-3.5);
    expect(parseNumeric("−7")).toBe(-7);
    expect(parseNumeric("3/4")).toBe(0.75);
    expect(parseNumeric("-3/4")).toBe(-0.75);
    expect(parseNumeric("1 1/2")).toBe(1.5);
    expect(parseNumeric("1,234")).toBe(1234);
    expect(parseNumeric(".5")).toBe(0.5);
    expect(parseNumeric("65°")).toBe(65);
    expect(parseNumeric("15 ft")).toBe(15);
    expect(parseNumeric("1e3")).toBe(1000);
  });
  it("rejects nonsense and zero denominators", () => {
    for (const bad of ["", "abc", "1/0", "1 2", "--3", "3..4", "pi"]) expect(parseNumeric(bad), bad).toBeNull();
  });
  it("grades exact and toleranced answers", () => {
    expect(gradeNumeric("273", 273).status).toBe("correct");
    expect(gradeNumeric("273.0", 273).status).toBe("correct");
    expect(gradeNumeric("274", 273).status).toBe("wrong");
    expect(gradeNumeric("3/4", 0.75).status).toBe("correct");
    expect(gradeNumeric("1.4142", 1.41421356, 0.0001).status).toBe("correct");
    expect(gradeNumeric("1.42", 1.41421356, 0.0001).status).toBe("wrong");
    expect(gradeNumeric("xyz", 3).status).toBe("invalid");
  });
});

describe("expression parser and symbolic grader", () => {
  it("handles implicit multiplication, precedence and powers", () => {
    expect(expressionsEquivalent("5g+r", "5*g+r", ["g", "r"])).toBe(true);
    expect(expressionsEquivalent("2x^2", "2*(x^2)", ["x"])).toBe(true);
    expect(expressionsEquivalent("-x^2", "0-(x^2)", ["x"])).toBe(true);
    expect(expressionsEquivalent("2^3^2", "2^9")).toBe(true); // right associative
    expect(expressionsEquivalent("a/bc", "a/b*c", ["a", "b", "c"])).toBe(true);
    expect(expressionsEquivalent("(a+b)(a-b)", "a^2-b^2", ["a", "b"])).toBe(true);
  });
  it("accepts algebraically equivalent forms and rejects different functions", () => {
    expect(gradeSymbolic("a^2 + b^2", "a^2+b^2", ["a", "b"]).status).toBe("correct");
    expect(gradeSymbolic("b^2+a^2", "a^2+b^2", ["a", "b"]).status).toBe("correct");
    expect(gradeSymbolic("(a+b)^2", "a^2+b^2", ["a", "b"]).status).toBe("wrong");
    expect(gradeSymbolic("(a+b)^2 - 2ab", "a^2+b^2", ["a", "b"]).status).toBe("correct");
    expect(gradeSymbolic("a+b", "a^2+b^2", ["a", "b"]).status).toBe("wrong");
    expect(gradeSymbolic("6x+24", "6*x+24", ["x"]).status).toBe("correct");
    expect(gradeSymbolic("6(x+4)", "6*x+24", ["x"]).status).toBe("correct");
    expect(gradeSymbolic("6x+23", "6*x+24", ["x"]).status).toBe("wrong");
  });
  it("understands pi, sqrt, unicode and keeps variable e distinct when declared", () => {
    expect(gradeSymbolic("π d²/4", "pi*d^2/4", ["d"]).status).toBe("correct");
    expect(gradeSymbolic("pi*(d/2)^2", "pi*d^2/4", ["d"]).status).toBe("correct");
    expect(gradeSymbolic("sqrt(a^2+b^2)", "(a^2+b^2)^(1/2)", ["a", "b"]).status).toBe("correct");
    expect(gradeSymbolic("2e", "e+e", ["e"]).status).toBe("correct");
    expect(gradeSymbolic("e", "2.718281828459045").status).toBe("correct");
  });
  it("reports unreadable input as invalid, not wrong", () => {
    for (const bad of ["", "5g+", "(a+b", "a $ b", "a**"]) expect(gradeSymbolic(bad, "a+b", ["a", "b"]).status, bad).toBe("invalid");
  });
  it("renders a LaTeX preview that KaTeX accepts", () => {
    for (const src of ["5g+r", "a/b", "(a+b)^2", "pi*d^2/4", "sqrt(2)", "-x^2", "2(x+1)", "a^2+b^2", "3/4*x"]) {
      expect(() => renderMath(toTex(parseExpr(src, ["a", "b", "x", "g", "r", "d"])), false), src).not.toThrow();
    }
    expect(toTex(parseExpr("a/b", ["a", "b"]))).toBe("\\frac{a}{b}");
  });
  it("multiple choice", () => {
    expect(gradeChoice(2, 2).status).toBe("correct");
    expect(gradeChoice(1, 2).status).toBe("wrong");
    expect(gradeChoice(null, 2).status).toBe("invalid");
  });
});

describe("every authored problem grades its own reference answer", () => {
  const problems = AVAILABLE.flatMap((t) => t.problems.map((p) => ({ t: t.id, p })));
  it("accepts the reference answer and rejects a clearly wrong one", () => {
    expect(problems.length).toBeGreaterThanOrEqual(60);
    for (const { t, p } of problems) {
      if (p.kind === "numeric") {
        expect(grade(p, String(p.answer)).status, `${t}/${p.id} correct`).toBe("correct");
        expect(grade(p, String(p.answer + 12345.5)).status, `${t}/${p.id} wrong`).toBe("wrong");
      } else if (p.kind === "symbolic") {
        expect(grade(p, p.answer).status, `${t}/${p.id} correct`).toBe("correct");
        expect(grade(p, `${p.answer} + 1`).status, `${t}/${p.id} wrong`).toBe("wrong");
      } else {
        expect(grade(p, p.correct).status, `${t}/${p.id} correct`).toBe("correct");
        expect(grade(p, (p.correct + 1) % p.options.length).status, `${t}/${p.id} wrong`).toBe("wrong");
      }
    }
  });
  it("numeric problems with non-terminating decimal answers declare a tolerance", () => {
    for (const { t, p } of problems) {
      if (p.kind === "numeric" && !Number.isInteger(p.answer * 100)) expect(p.tolerance, `${t}/${p.id}`).toBeGreaterThan(0);
    }
  });
  it("hints exist for every non-trivial problem", () => {
    for (const { t, p } of problems) expect(p.hints.length, `${t}/${p.id}`).toBeGreaterThanOrEqual(1);
  });
});

describe("SM-2 scheduler", () => {
  const T0 = new Date(2026, 0, 10, 15, 30).getTime();
  it("maps outcomes to quality", () => {
    expect(qualityOf({ correct: true, wrongTries: 0, hints: 0, revealed: false })).toBe(5);
    expect(qualityOf({ correct: true, wrongTries: 1, hints: 0, revealed: false })).toBe(4);
    expect(qualityOf({ correct: true, wrongTries: 0, hints: 1, revealed: false })).toBe(4);
    expect(qualityOf({ correct: true, wrongTries: 2, hints: 2, revealed: false })).toBe(3);
    expect(qualityOf({ correct: true, wrongTries: 0, hints: 0, revealed: true })).toBe(2);
    expect(qualityOf({ correct: false, wrongTries: 2, hints: 0, revealed: true })).toBe(1);
    expect(qualityOf({ correct: false, wrongTries: 0, hints: 0, revealed: true })).toBe(0);
  });
  it("follows the 1, 6, then interval x ease progression for perfect answers", () => {
    let c = review(undefined, 5, T0);
    expect(c.interval).toBe(1);
    expect(c.reps).toBe(1);
    expect(c.due).toBe(addDays(startOfDay(T0), 1));
    c = review(c, 5, T0);
    expect(c.interval).toBe(6);
    const e2 = c.ease;
    c = review(c, 5, T0);
    expect(c.interval).toBe(Math.round(6 * e2));
    expect(c.ease).toBeGreaterThan(START_EASE);
  });
  it("uses the SM-2 ease formula and never drops below 1.3", () => {
    // q=4 leaves ease unchanged, q=3 lowers by 0.14, q=5 raises by 0.1
    expect(review(undefined, 4, T0).ease).toBe(2.5);
    expect(review(undefined, 3, T0).ease).toBe(2.36);
    expect(review(undefined, 5, T0).ease).toBe(2.6);
    let c = review(undefined, 3, T0);
    for (let i = 0; i < 40; i++) c = review(c, 3, T0);
    expect(c.ease).toBe(MIN_EASE);
  });
  it("resets repetitions and counts a lapse on failure, then recovers", () => {
    let c = review(undefined, 5, T0);
    c = review(c, 5, T0);
    expect(c.interval).toBe(6);
    c = review(c, 1, T0);
    expect(c.reps).toBe(0);
    expect(c.interval).toBe(1);
    expect(c.lapses).toBe(1);
    c = review(c, 4, T0);
    expect(c.interval).toBe(1);
    c = review(c, 4, T0);
    expect(c.interval).toBe(6);
  });
  it("rejects invalid quality", () => {
    expect(() => review(undefined, 6, T0)).toThrow(RangeError);
    expect(() => review(undefined, -1, T0)).toThrow(RangeError);
  });
  it("marks cards due by local day, not by hour", () => {
    const c = review(undefined, 5, T0); // due start of Jan 11
    expect(isDue(c, T0)).toBe(false);
    expect(isDue(c, new Date(2026, 0, 11, 0, 5).getTime())).toBe(true);
    expect(isDue(c, new Date(2026, 0, 12, 9, 0).getTime())).toBe(true);
  });
  it("computes streaks across days and tolerates an empty today", () => {
    const d = (n: number) => dayKey(addDays(T0, n));
    const act = { [d(0)]: { answered: 3, correct: 2 }, [d(-1)]: { answered: 1, correct: 1 }, [d(-2)]: { answered: 2, correct: 2 }, [d(-4)]: { answered: 5, correct: 5 } };
    expect(computeStreak(act, T0)).toBe(3);
    expect(computeStreak(act, addDays(T0, 1))).toBe(3); // today empty, yesterday counts
    expect(computeStreak(act, addDays(T0, 2))).toBe(0);
    expect(computeStreak({}, T0)).toBe(0);
  });
});

describe("session builder", () => {
  const bank = AVAILABLE.flatMap((t) => t.problems.map((p) => ({ id: p.id, topicId: t.id, level: p.level })));
  const topics = AVAILABLE.map((t) => ({ id: t.id, year: t.year, prerequisites: t.prerequisites }));
  const now = new Date(2026, 5, 1, 10).getTime();
  const base = { bank, topics, completed: {}, attempts: {}, cards: {}, now };

  it("starts a new learner with easy problems from the first unlocked topic only", () => {
    const s = buildSession(base);
    expect(s.reviews).toEqual([]);
    expect(s.fresh.length).toBeGreaterThan(0);
    for (const id of s.fresh) expect(bank.find((b) => b.id === id)!.topicId).toBe("tally-counting");
    expect(s.fresh.length).toBeLessThanOrEqual(3);
  });
  it("unlocks more topics as lessons are completed and respects caps", () => {
    const completed = { "tally-counting": 1, "arithmetic-basics": 1, "place-value": 1, "geometry-basics": 1 };
    const s = buildSession({ ...base, completed });
    expect(s.fresh.length).toBeLessThanOrEqual(6);
    const topicsUsed = new Set(s.fresh.map((id) => bank.find((b) => b.id === id)!.topicId));
    expect(topicsUsed.size).toBeGreaterThan(1);
    for (const tpc of topicsUsed) expect(s.fresh.filter((id) => bank.find((b) => b.id === id)!.topicId === tpc).length).toBeLessThanOrEqual(3);
  });
  it("puts due reviews first, oldest first, and does not repeat them as new", () => {
    const ids = bank.slice(0, 4).map((b) => b.id);
    const mk = (daysAgo: number, ease = 2.5) => ({ ease, interval: 1, reps: 1, lapses: 0, last: now, due: startOfDay(addDays(now, -daysAgo)) });
    const cards = { [ids[0]]: mk(1), [ids[1]]: mk(5), [ids[2]]: { ...mk(0), due: addDays(startOfDay(now), 3) } };
    const s = buildSession({ ...base, cards, attempts: { [ids[0]]: { resolved: 1, correct: 1 } } });
    expect(s.reviews).toEqual([ids[1], ids[0]]);
    expect(s.fresh).not.toContain(ids[0]);
    expect(s.fresh).not.toContain(ids[2]);
  });
  it("is deterministic", () => {
    expect(buildSession(base)).toEqual(buildSession(base));
  });
  it("computes mastery and flags weak topics", () => {
    const ids = ["a", "b", "c", "d"];
    const m = masteryOf("t", ids, { a: { resolved: 3, correct: 3, lastCorrect: true }, b: { resolved: 3, correct: 0, lastCorrect: false } });
    expect(m.attempted).toBe(2);
    expect(m.mastered).toBe(1);
    expect(m.accuracy).toBe(0.5);
    expect(isWeak(m)).toBe(true);
    expect(isWeak(masteryOf("t", ids, { a: { resolved: 2, correct: 0, lastCorrect: false } }))).toBe(false);
    expect(masteryOf("t", ids, {}).accuracy).toBeNull();
  });
});
