import type { Metadata } from "next";
import { AVAILABLE } from "@/content";
import { STRAND_BY_KEY, STRAND_META, formatYear } from "@/content/meta";
import { FormulaIndex, type FormulaRow } from "@/components/FormulaIndex";
import { plain } from "@/lib/search";
import { renderMath } from "@/lib/md";

export const metadata: Metadata = { title: "Formula index", description: "Every formula from every lesson, searchable and linked to where it comes from." };

export default function FormulasPage() {
  const rows: FormulaRow[] = AVAILABLE.flatMap((t) =>
    (t.sheet?.formulas ?? []).map((f) => ({
      name: f.name,
      html: renderMath(f.tex, false),
      tex: f.tex,
      note: f.note ? plain(f.note) : undefined,
      topicId: t.id,
      topicTitle: t.title,
      year: formatYear(t.year),
      strand: t.strand,
      strandName: STRAND_BY_KEY[t.strand].name,
      color: STRAND_BY_KEY[t.strand].color,
    })),
  );
  const present = new Set(rows.map((r) => r.strand));
  return (
    <div className="mx-auto max-w-5xl px-5 pt-10">
      <p className="label">Reference</p>
      <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">Formula index</h1>
      <p className="mt-3 max-w-2xl text-dim">Every formula on every cheat sheet in one list. Each links back to the lesson that explains where it comes from.</p>
      <FormulaIndex rows={rows} strands={STRAND_META.filter((s) => present.has(s.key)).map((s) => ({ key: s.key, name: s.name }))} />
    </div>
  );
}
