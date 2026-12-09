import type { Metadata } from "next";
import { AVAILABLE } from "@/content";
import { GlossaryClient, type WordRow } from "@/components/GlossaryClient";
import { slug } from "@/lib/search";

export const metadata: Metadata = { title: "Glossary", description: "Mathematical words with their etymology and historical origin." };

export default function GlossaryPage() {
  const words: WordRow[] = AVAILABLE.flatMap((t) =>
    t.glossary.map((g) => ({ id: slug(g.term), term: g.term, definition: g.definition, plain: g.plain, etymology: g.etymology, origin: g.origin, topicId: t.id, topicTitle: t.title })),
  ).sort((a, b) => a.term.localeCompare(b.term));
  return (
    <div className="mx-auto max-w-5xl px-5 pt-10">
      <p className="label">Reference</p>
      <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">Glossary</h1>
      <p className="mt-3 max-w-2xl text-dim">Where each word came from, and who first used it. Terms appear here as their lessons are written.</p>
      <GlossaryClient words={words} />
    </div>
  );
}
