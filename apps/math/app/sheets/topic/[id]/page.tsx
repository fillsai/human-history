import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AVAILABLE, TOPIC_BY_ID } from "@/content";
import { ERA_BY_KEY, STRAND_BY_KEY, formatYear } from "@/content/meta";
import { PrintButton } from "@/components/PrintButton";
import { SheetView } from "@/components/SheetView";

export const dynamicParams = false;
export const generateStaticParams = () => AVAILABLE.map((t) => ({ id: t.id }));

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const t = TOPIC_BY_ID[id];
  return t ? { title: `Cheat sheet: ${t.title}`, description: `Formulas, key ideas and pitfalls for ${t.title}.` } : {};
}

export default async function TopicSheetPage({ params }: Props) {
  const { id } = await params;
  const t = TOPIC_BY_ID[id];
  if (!t || t.status !== "available" || !t.sheet) notFound();
  return (
    <div className="mx-auto max-w-3xl px-5 pt-10 print-sheet" data-testid="print-sheet">
      <nav aria-label="Breadcrumb" className="no-print mb-4 font-mono text-xs text-faint">
        <Link href="/sheets" className="hover:text-chalk">
          Cheat sheets
        </Link>
        <span aria-hidden="true"> / </span>
        <span>{ERA_BY_KEY[t.era].name}</span>
      </nav>
      <header className="mb-5 border-b border-dashed border-line pb-4">
        <p className="label">
          Cheat sheet · {STRAND_BY_KEY[t.strand].name} · {formatYear(t.year)}
        </p>
        <h1 className="mt-1 font-display text-4xl font-bold tracking-tight">{t.title}</h1>
        <p className="mt-2 text-dim">{t.summary}</p>
      </header>
      <div className="card p-5">
        <SheetView sheet={t.sheet} headingLevel={2} />
      </div>
      {t.glossary.length > 0 && (
        <section className="mt-6 print-avoid" aria-labelledby="w-h">
          <h2 id="w-h" className="label mb-2">
            Words
          </h2>
          <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
            {t.glossary.map((g) => (
              <div key={g.term}>
                <dt className="inline font-semibold">{g.term}. </dt>
                <dd className="inline text-dim">{g.definition}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
      <div className="no-print mt-6 flex flex-wrap items-center gap-3">
        <PrintButton />
        <Link href={`/topic/${t.id}`} className="btn">
          Open the lesson
        </Link>
      </div>
      <p className="print-only mt-6 font-mono text-xs">Mathema · human-history-math.vercel.app/topic/{t.id}</p>
    </div>
  );
}
