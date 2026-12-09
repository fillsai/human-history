import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AVAILABLE } from "@/content";
import { ERAS, ERA_BY_KEY, STRAND_BY_KEY, formatYear } from "@/content/meta";
import { PrintButton } from "@/components/PrintButton";
import { SheetView } from "@/components/SheetView";
import type { EraKey } from "@/lib/schema";

export const dynamicParams = false;
export const generateStaticParams = () => ERAS.filter((e) => AVAILABLE.some((t) => t.era === e.key)).map((e) => ({ era: e.key }));

type Props = { params: Promise<{ era: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { era } = await params;
  const e = ERA_BY_KEY[era as EraKey];
  return e ? { title: `${e.name} cheat sheets`, description: `All cheat sheets from the ${e.name} era in one printable page.` } : {};
}

export default async function EraSheetPage({ params }: Props) {
  const { era } = await params;
  const e = ERA_BY_KEY[era as EraKey];
  const topics = AVAILABLE.filter((t) => t.era === era);
  if (!e || topics.length === 0) notFound();
  return (
    <div className="mx-auto max-w-4xl px-5 pt-10 print-sheet" data-testid="print-sheet">
      <nav aria-label="Breadcrumb" className="no-print mb-4 font-mono text-xs text-faint">
        <Link href="/sheets" className="hover:text-chalk">
          Cheat sheets
        </Link>
        <span aria-hidden="true"> / </span>
        <span>{e.name}</span>
      </nav>
      <header className="mb-6 border-b border-dashed border-line pb-4">
        <p className="label">
          Era handout · {formatYear(e.start)} to {formatYear(e.end)}
        </p>
        <h1 className="mt-1 font-display text-4xl font-bold tracking-tight">{e.name}</h1>
        <p className="mt-2 text-dim">{e.blurb}</p>
        <div className="mt-4">
          <PrintButton label="Print this handout" />
        </div>
      </header>
      <div className="space-y-6">
        {topics.map((t) => (
          <section key={t.id} className="card print-avoid p-5" aria-labelledby={`h-${t.id}`}>
            <p className="label">
              {STRAND_BY_KEY[t.strand].name} · {formatYear(t.year)}
            </p>
            <h2 id={`h-${t.id}`} className="font-display text-2xl font-semibold">
              <Link href={`/sheets/topic/${t.id}`} className="hover:underline">
                {t.title}
              </Link>
            </h2>
            <div className="mt-3">
              <SheetView sheet={t.sheet!} compact />
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
