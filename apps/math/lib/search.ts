import { AVAILABLE, TOPICS } from "@/content";
import { ERAS, ERA_BY_KEY, formatYear } from "@/content/meta";
import type { Topic } from "@/lib/schema";

export type SearchKind = "page" | "topic" | "problem" | "sheet" | "formula" | "word" | "era";

export interface SearchEntry {
  k: SearchKind;
  /** Visible title. */
  t: string;
  /** Secondary line. */
  s?: string;
  href: string;
  /** Extra searchable text. */
  q?: string;
}

/** Readable plain text from authored markdown/LaTeX (for search and snippets). */
export function plain(src: string): string {
  return src
    .replace(/\$\$?/g, "")
    .replace(/\\(?:text|mathrm|mathbf|operatorname)\{([^}]*)\}/g, "$1")
    .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, "$1/$2")
    .replace(/\\sqrt\{([^}]*)\}/g, "sqrt($1)")
    .replace(/\\(?:cdot|times)/g, "×")
    .replace(/\\pi/g, "π")
    .replace(/\\[a-zA-Z]+/g, " ")
    .replace(/[{}_^*`]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Everything a learner might type that appears in the plain-language explainer. */
export function explainSearchText(e: Topic["explain"]): string {
  return plain([e.inSimpleWords, e.analogy, e.whyItMattered, e.commonConfusion, e.tryIt].join(" "));
}

export const PAGES: SearchEntry[] = [
  { k: "page", t: "Map: the chronology of mathematics", href: "/", q: "home number line dependency map" },
  { k: "page", t: "Today: your daily practice", href: "/today", q: "review spaced repetition streak" },
  { k: "page", t: "Practice: mastery by topic", href: "/practice", q: "mastery progress" },
  { k: "page", t: "Cheat sheets", href: "/sheets", q: "printable summary" },
  { k: "page", t: "Formula index", href: "/formulas", q: "equations reference" },
  { k: "page", t: "Glossary", href: "/glossary", q: "words etymology origin terms" },
  { k: "page", t: "Library", href: "/library", q: "textbooks books" },
];

/** Everything the command palette can jump to. Built at build time, shipped as /search-index.json. */
export function buildSearchIndex(): SearchEntry[] {
  const out: SearchEntry[] = [...PAGES];
  for (const e of ERAS) {
    out.push({ k: "era", t: `${e.name} era`, s: `${formatYear(e.start)} to ${formatYear(e.end)}`, href: `/sheets/era/${e.key}`, q: `${e.blurb} cheat sheets` });
  }
  for (const t of TOPICS) {
    out.push({
      k: "topic",
      t: t.title,
      s: `${formatYear(t.year)} · ${ERA_BY_KEY[t.era].name}${t.status === "planned" ? " · planned" : ""}`,
      href: `/topic/${t.id}`,
      q: `${t.summary} ${t.origin} ${explainSearchText(t.explain)}`,
    });
  }
  for (const t of AVAILABLE) {
    for (const p of t.problems) {
      out.push({ k: "problem", t: plain(p.prompt).slice(0, 110), s: `${t.title} · ${p.kind} · level ${p.level}`, href: `/topic/${t.id}#${p.id}`, q: t.title });
    }
    if (t.sheet) {
      out.push({
        k: "sheet",
        t: `Cheat sheet: ${t.title}`,
        s: `${t.sheet.formulas.length} formulas · ${t.sheet.keyIdeas.length} key ideas`,
        href: `/sheets/topic/${t.id}`,
        q: [...t.sheet.formulas.map((f) => f.name), ...t.sheet.keyIdeas.map(plain)].join(" "),
      });
      for (const f of t.sheet.formulas) {
        out.push({ k: "formula", t: f.name, s: `${plain(f.tex).slice(0, 80)} · ${t.title}`, href: `/topic/${t.id}#cheat-sheet`, q: `${f.tex} ${f.note ?? ""}` });
      }
    }
    for (const g of t.glossary) {
      out.push({ k: "word", t: g.term, s: (g.plain ?? g.definition).slice(0, 100), href: `/glossary#${slug(g.term)}`, q: `${g.definition} ${g.etymology ?? ""} ${g.origin ?? ""}` });
    }
  }
  return out;
}

export function slug(term: string): string {
  return term
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const KIND_ORDER: SearchKind[] = ["page", "topic", "era", "sheet", "formula", "word", "problem"];
export const KIND_LABEL: Record<SearchKind, string> = {
  page: "Pages",
  topic: "Topics",
  era: "Era handouts",
  sheet: "Cheat sheets",
  formula: "Formulas",
  word: "Glossary",
  problem: "Practice problems",
};

/** Token search: every token must match somewhere; title matches rank above secondary text. */
export function searchEntries(index: SearchEntry[], query: string, limit = 40): SearchEntry[] {
  const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return index.filter((e) => e.k === "page" || e.k === "era");
  const scored: { e: SearchEntry; score: number }[] = [];
  for (const e of index) {
    const title = e.t.toLowerCase();
    const sub = (e.s ?? "").toLowerCase();
    const extra = (e.q ?? "").toLowerCase();
    let score = 0;
    let ok = true;
    for (const tok of tokens) {
      if (title.startsWith(tok)) score += 6;
      else if (title.includes(` ${tok}`)) score += 5;
      else if (title.includes(tok)) score += 4;
      else if (sub.includes(tok)) score += 2;
      else if (extra.includes(tok)) score += 1;
      else {
        ok = false;
        break;
      }
    }
    if (ok) scored.push({ e, score: score + (e.k === "topic" ? 3 : 0) });
  }
  scored.sort((a, b) => b.score - a.score || KIND_ORDER.indexOf(a.e.k) - KIND_ORDER.indexOf(b.e.k) || a.e.t.localeCompare(b.e.t));
  return scored.slice(0, limit).map((x) => x.e);
}

export function groupByKind(entries: SearchEntry[]): { kind: SearchKind; items: SearchEntry[] }[] {
  return KIND_ORDER.map((kind) => ({ kind, items: entries.filter((e) => e.k === kind) })).filter((g) => g.items.length > 0);
}
