import { describe, expect, it } from "vitest";
import { AVAILABLE, DEPENDENTS, TOPICS, TOPIC_BY_ID } from "@/content";
import { ALL_EXPLAIN, EXPLAIN_BY_ERA } from "@/content/explain";
import { ERA_KEYS, explainSchema } from "@/lib/schema";
import { JARGON, MAX_SENTENCE_WORDS, isGlossed, lessonIssues, plainText, readabilityIssues, sentencesOf, simpleLessonText, unglossedJargon, wordCount } from "@/lib/plain";
import { renderMd } from "@/lib/md";
import { buildSearchIndex, searchEntries } from "@/lib/search";

describe("explain block: coverage", () => {
  it("has exactly 185 topics and every one has a non-empty explainer", () => {
    expect(TOPICS.length).toBe(185);
    for (const t of TOPICS) {
      const e = t.explain;
      expect(e, t.id).toBeDefined();
      for (const k of ["inSimpleWords", "analogy", "whyItMattered", "commonConfusion", "tryIt"] as const) {
        expect(e[k].trim().length, `${t.id}.${k}`).toBeGreaterThan(25);
      }
      expect(explainSchema.safeParse(e).success, t.id).toBe(true);
    }
  });

  it("has no orphan or duplicated explainer entries, and each lives in its own era file", () => {
    const ids = new Set(TOPICS.map((t) => t.id));
    for (const id of Object.keys(ALL_EXPLAIN)) expect(ids.has(id), `orphan explainer ${id}`).toBe(true);
    let total = 0;
    for (const era of ERA_KEYS) {
      for (const id of Object.keys(EXPLAIN_BY_ERA[era])) {
        total++;
        expect(TOPIC_BY_ID[id]?.era, `${id} is in the wrong era file (${era})`).toBe(era);
      }
    }
    expect(total).toBe(Object.keys(ALL_EXPLAIN).length);
  });

  it("explainer text is distinct per topic (no copy-paste)", () => {
    const seen = new Map<string, string>();
    for (const t of TOPICS) {
      const key = t.explain.inSimpleWords.trim();
      expect(seen.get(key), `${t.id} duplicates ${seen.get(key)}`).toBeUndefined();
      seen.set(key, t.id);
    }
  });
});

describe("explain block: whatItUnlocks matches the prerequisite graph", () => {
  it("every unlocked id exists, is a direct dependent, and comes later in time", () => {
    for (const t of TOPICS) {
      const direct = new Set(DEPENDENTS[t.id] ?? []);
      expect(new Set(t.explain.whatItUnlocks).size, `${t.id} lists duplicates`).toBe(t.explain.whatItUnlocks.length);
      for (const u of t.explain.whatItUnlocks) {
        expect(TOPIC_BY_ID[u], `${t.id} unlocks missing topic ${u}`).toBeDefined();
        expect(TOPIC_BY_ID[u].prerequisites, `${u} does not list ${t.id} as a prerequisite`).toContain(t.id);
        expect(direct.has(u)).toBe(true);
        expect(TOPIC_BY_ID[u].year, `${u} is earlier than ${t.id}`).toBeGreaterThanOrEqual(t.year);
      }
    }
  });

  it("never leaves a topic that something builds on without any unlock link", () => {
    for (const t of TOPICS) {
      const direct = DEPENDENTS[t.id] ?? [];
      expect(t.explain.whatItUnlocks.length, `${t.id}: ${direct.length} dependents`).toBeGreaterThanOrEqual(Math.min(direct.length, 3));
      if (direct.length <= 3) expect([...t.explain.whatItUnlocks].sort(), t.id).toEqual([...direct].sort());
    }
  });
});

describe("readability checker", () => {
  it("counts sentences and words", () => {
    expect(sentencesOf("One two. Three four five! Six?")).toHaveLength(3);
    expect(wordCount("a b  c")).toBe(3);
    expect(plainText("Use $x^2$ and **bold**")).toBe("Use X and bold");
  });

  it("flags unglossed jargon and accepts glossed jargon", () => {
    expect(unglossedJargon("A theorem is useful.")).toEqual([]); // "theorem is" glosses itself
    expect(unglossedJargon("We use the polynomial here.")).toContain("polynomial");
    expect(unglossedJargon("A polynomial (a sum of powers of x) is easy.")).toEqual([]);
    expect(unglossedJargon("Mathematicians called it an axiom.")).toEqual([]);
    expect(unglossedJargon("The hypotenuse, which is the longest side, matters.")).toEqual([]);
    expect(isGlossed("matrix", "A matrix: a grid of numbers.")).toBe(true);
    expect(JARGON.length).toBeGreaterThan(40);
  });

  it("flags a sentence over the word cap", () => {
    const long = Array.from({ length: MAX_SENTENCE_WORDS + 3 }, () => "word").join(" ") + ".";
    const base = { inSimpleWords: "One short one. Two short ones here. Three short ones in a row now.", analogy: "Like a short thing here, ok.", whyItMattered: "People needed a short thing here.", whatItUnlocks: [], commonConfusion: "A short confusion goes here, ok.", tryIt: "Try a short thing right here now." };
    expect(readabilityIssues(base)).toEqual([]);
    expect(readabilityIssues({ ...base, analogy: long }).some((i) => i.problem.includes("words"))).toBe(true);
  });

  it("all 185 explainers pass: short sentences, no unglossed jargon", () => {
    const bad: string[] = [];
    for (const t of TOPICS) for (const i of readabilityIssues(t.explain)) bad.push(`${t.id} [${i.where}] ${i.problem}`);
    expect(bad).toEqual([]);
  });

  it("explainers render through the inline math renderer without error", () => {
    for (const t of TOPICS) expect(() => renderMd(`${t.explain.inSimpleWords}\n\n${t.explain.analogy}\n\n${t.explain.tryIt}`), t.id).not.toThrow();
  });
});

describe("every full lesson: plain-language format", () => {
  it("has a boxed 'In simple words' summary, a Quick check with answers, short sentences and glossed jargon", () => {
    expect(AVAILABLE.length).toBeGreaterThanOrEqual(12);
    const bad: string[] = [];
    for (const t of AVAILABLE) for (const i of lessonIssues(t.lesson!)) bad.push(`${t.id}: ${i.problem}`);
    expect(bad).toEqual([]);
  });

  it("keeps depth in detailed blocks and renders every block type", () => {
    for (const t of AVAILABLE) {
      const html = renderMd(t.lesson!);
      expect(html, t.id).toContain('data-simple-box="true"');
      expect(html, t.id).toContain("check-answer");
      expect(html, t.id).toContain('data-detailed="true"');
      expect(simpleLessonText(t.lesson!).length, t.id).toBeGreaterThan(900);
    }
  });

  it("every glossary term has a one-line plain definition", () => {
    for (const t of AVAILABLE) for (const g of t.glossary) {
      expect(g.plain, `${t.id}: ${g.term}`).toBeDefined();
      expect(sentencesOf(g.plain!).length, `${t.id}: ${g.term}`).toBe(1);
      expect(wordCount(g.plain!), `${t.id}: ${g.term}`).toBeLessThanOrEqual(30);
    }
  });
});

describe("markdown extensions", () => {
  it("renders detailed blocks, the summary box and quick-check answers", () => {
    const html = renderMd("> **In simple words.** Short.\n\nBody.\n\n:::detailed\n### Deep\nMore.\n:::\n\n## Quick check\n\n1. Two plus two? ||| Four.");
    expect(html).toContain('class="simple-box"');
    expect(html).toContain('class="detailed-only"');
    expect(html).toContain("<details");
    expect(html).toContain("Four.");
    expect(simpleLessonText(":::detailed\nHidden.\n:::\nShown.")).not.toContain("Hidden");
  });
});

describe("search finds explainer text", () => {
  const index = buildSearchIndex();
  it("indexes explainer words on topic entries", () => {
    for (const t of TOPICS.slice(0, 40)) {
      const probe = plainText(t.explain.analogy).split(/\s+/).find((w) => /^[a-z]{8,}$/i.test(w));
      if (!probe) continue;
      const hits = searchEntries(index, probe, 200).filter((e) => e.k === "topic");
      expect(hits.some((h) => h.href === `/topic/${t.id}`), `${t.id} via "${probe}"`).toBe(true);
    }
  });
  it("indexes the plain glossary definition", () => {
    const words = index.filter((e) => e.k === "word");
    expect(words.length).toBeGreaterThan(0);
    for (const t of AVAILABLE) for (const g of t.glossary) expect(words.find((w) => w.t === g.term)?.s, g.term).toContain(g.plain!.slice(0, 30));
  });
});
