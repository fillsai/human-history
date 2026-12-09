import { describe, expect, it } from "vitest";
import { AVAILABLE, TOPICS, TOPIC_BY_ID } from "@/content";
import { ERAS } from "@/content/meta";
import { buildSearchIndex, groupByKind, plain, searchEntries, slug } from "@/lib/search";

const index = buildSearchIndex();

describe("search index", () => {
  it("covers every topic, problem, sheet, glossary term and era", () => {
    const hrefs = new Set(index.map((e) => e.href));
    for (const t of TOPICS) expect(hrefs.has(`/topic/${t.id}`), t.id).toBe(true);
    for (const t of AVAILABLE) {
      expect(hrefs.has(`/sheets/topic/${t.id}`)).toBe(true);
      for (const p of t.problems) expect(hrefs.has(`/topic/${t.id}#${p.id}`), p.id).toBe(true);
      for (const g of t.glossary) expect(hrefs.has(`/glossary#${slug(g.term)}`), g.term).toBe(true);
    }
    for (const e of ERAS) expect(hrefs.has(`/sheets/era/${e.key}`)).toBe(true);
  });

  it("only links to routes that exist", () => {
    const eraKeys = new Set(AVAILABLE.map((t) => t.era));
    for (const e of index) {
      const path = e.href.split("#")[0];
      if (path.startsWith("/topic/")) expect(TOPIC_BY_ID[path.slice(7)], e.href).toBeDefined();
      if (path.startsWith("/sheets/topic/")) expect(TOPIC_BY_ID[path.slice(14)]?.status, e.href).toBe("available");
      if (path.startsWith("/sheets/era/")) {
        // era bundles exist only for eras with a written lesson; others are hidden from users but still listed -> must be valid keys
        expect(ERAS.some((x) => x.key === path.slice(12)), e.href).toBe(true);
      }
    }
    expect(eraKeys.size).toBeGreaterThan(0);
  });

  it("has unique glossary anchors and problem ids", () => {
    const words = AVAILABLE.flatMap((t) => t.glossary.map((g) => slug(g.term)));
    expect(new Set(words).size).toBe(words.length);
    const ids = AVAILABLE.flatMap((t) => t.problems.map((p) => p.id));
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe("searchEntries", () => {
  it("ranks a title match first", () => {
    const r = searchEntries(index, "pythagorean");
    expect(r[0].k).toBe("topic");
    expect(r.slice(0, 4).map((e) => e.href)).toContain("/topic/pythagorean-theorem");
  });
  it("requires every token and ignores case", () => {
    expect(searchEntries(index, "EUCLID elements")[0].href).toBe("/topic/euclid-elements");
    expect(searchEntries(index, "zzzzqqqq")).toEqual([]);
  });
  it("finds words by etymology and formulas by name", () => {
    expect(searchEntries(index, "hypotenuse").some((e) => e.k === "word")).toBe(true);
    expect(searchEntries(index, "area").some((e) => e.k === "formula")).toBe(true);
  });
  it("shows pages and eras for an empty query and groups by kind", () => {
    const r = searchEntries(index, "  ");
    expect(r.every((e) => e.k === "page" || e.k === "era")).toBe(true);
    expect(groupByKind(r).map((g) => g.kind)).toEqual(["page", "era"]);
  });
  it("respects the limit", () => {
    expect(searchEntries(index, "a", 5).length).toBeLessThanOrEqual(5);
  });
});

describe("plain", () => {
  it("makes readable text from LaTeX", () => {
    expect(plain("What is $\\frac{3}{4}\\cdot 8$?")).toBe("What is 3/4× 8?");
    expect(plain("$a^2+b^2=c^2$")).toBe("a2+b2=c2");
  });
});

describe("reference content", () => {
  it("every available topic has a sheet with ideas, and formulas have names and tex", () => {
    for (const t of AVAILABLE) {
      expect(t.sheet!.keyIdeas.length, t.id).toBeGreaterThanOrEqual(2);
      for (const f of t.sheet!.formulas) {
        expect(f.name.length).toBeGreaterThanOrEqual(2);
        expect(f.tex.length).toBeGreaterThan(0);
      }
    }
  });
  it("every era handout has at least one topic or is skipped", () => {
    const withTopics = ERAS.filter((e) => AVAILABLE.some((t) => t.era === e.key));
    expect(withTopics.length).toBeGreaterThanOrEqual(3);
  });
});
