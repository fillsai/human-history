import Link from "next/link";
import type { Metadata } from "next";
import { AVAILABLE, TOPICS } from "@/content";
import { ERAS, formatYear } from "@/content/meta";

export const metadata: Metadata = { title: "Cheat sheets", description: "One-page summaries for every lesson and every era, ready to print." };

export default function SheetsPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 pt-10">
      <p className="label">Reference</p>
      <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">Cheat sheets</h1>
      <p className="mt-3 max-w-2xl text-dim">
        Formulas, key ideas and common pitfalls on a page. Each lesson has its own sheet, and each era bundles its sheets into one printable handout. See also the{" "}
        <Link href="/formulas" className="text-cyan underline underline-offset-4">
          formula index
        </Link>{" "}
        and the{" "}
        <Link href="/glossary" className="text-cyan underline underline-offset-4">
          glossary
        </Link>
        .
      </p>
      <div className="mt-8 space-y-8">
        {ERAS.map((e) => {
          const here = AVAILABLE.filter((t) => t.era === e.key);
          const planned = TOPICS.filter((t) => t.era === e.key).length - here.length;
          return (
            <section key={e.key} aria-labelledby={`era-${e.key}`} data-era={e.key}>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-dashed border-line pb-2">
                <h2 id={`era-${e.key}`} className="font-display text-2xl font-semibold">
                  {e.name}
                </h2>
                <span className="font-mono text-xs text-faint">
                  {formatYear(e.start)} to {formatYear(e.end)}
                </span>
                {here.length > 0 && (
                  <Link href={`/sheets/era/${e.key}`} className="ml-auto font-mono text-xs uppercase tracking-wider text-amber hover:underline">
                    Print the {e.name} bundle →
                  </Link>
                )}
              </div>
              {here.length === 0 ? (
                <p className="mt-3 text-sm text-faint">
                  No sheets yet. {planned} planned {planned === 1 ? "lesson" : "lessons"} in this era.
                </p>
              ) : (
                <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                  {here.map((t) => (
                    <li key={t.id}>
                      <Link href={`/sheets/topic/${t.id}`} className="card block p-4 transition-colors hover:border-cyan">
                        <span className="font-display text-lg font-semibold">{t.title}</span>
                        <span className="mt-1 block font-mono text-xs text-faint">
                          {t.sheet!.formulas.length} formulas · {t.sheet!.keyIdeas.length} key ideas · {t.sheet!.pitfalls.length} pitfalls
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
