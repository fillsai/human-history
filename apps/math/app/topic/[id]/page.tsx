import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { DEPENDENTS, TOPICS, TOPIC_BY_ID } from "@/content";
import { DIFFICULTY_LABEL, ERA_BY_KEY, STRAND_BY_KEY, formatYear } from "@/content/meta";
import { headingsOf, renderInline, renderMd } from "@/lib/md";
import { toMeta } from "@/lib/meta";
import { CompleteButton, PrereqList, VisitTracker } from "@/components/TopicClient";
import { SheetView } from "@/components/SheetView";
import { Explainer } from "@/components/Explainer";
import { LessonView } from "@/components/LessonView";
import { PracticeSet } from "@/components/PracticeSet";
import { AvailabilityBadge } from "@/components/LibraryClient";
import { LEVEL_LABEL } from "@/content/library-map";
import { availability, booksForTopic } from "@/lib/library";

export const dynamicParams = false;

export function generateStaticParams() {
  return TOPICS.map((t) => ({ id: t.id }));
}

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const t = TOPIC_BY_ID[id];
  return t ? { title: t.title, description: t.summary } : {};
}

export default async function TopicPage({ params }: Props) {
  const { id } = await params;
  const topic = TOPIC_BY_ID[id];
  if (!topic) notFound();

  const strand = STRAND_BY_KEY[topic.strand];
  const era = ERA_BY_KEY[topic.era];
  const prereqs = topic.prerequisites.map((p) => toMeta(TOPIC_BY_ID[p]));
  const unlocks = (DEPENDENTS[topic.id] ?? []).map((d) => toMeta(TOPIC_BY_ID[d]));
  const idx = TOPICS.findIndex((t) => t.id === topic.id);
  const prev = TOPICS[idx - 1];
  const next = TOPICS[idx + 1];
  const available = topic.status === "available";
  const books = booksForTopic(topic.id);
  const toc = available ? headingsOf(topic.lesson!) : [];

  return (
    <article className="mx-auto max-w-[1200px] px-5 pt-8">
      <VisitTracker id={topic.id} />
      <nav aria-label="Breadcrumb" className="mb-5 font-mono text-xs text-faint">
        <Link href="/" className="hover:text-chalk">
          Map
        </Link>
        <span aria-hidden="true"> / </span>
        <span>{era.name}</span>
      </nav>

      <header className="mb-8 border-b border-dashed border-line pb-6">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="chip" style={{ borderColor: strand.color, color: strand.color }}>
            {strand.name}
          </span>
          <span className="chip">{formatYear(topic.year)}</span>
          <span className="chip">{era.name}</span>
          <span className="chip">{DIFFICULTY_LABEL[topic.difficulty]}</span>
          {available ? <span className="chip">{topic.minutes ?? 20} min · {topic.problems.length} problems</span> : <span className="chip">planned</span>}
        </div>
        <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl" data-testid="topic-title">
          {topic.title}
        </h1>
        <p className="mt-3 max-w-3xl text-lg text-dim">{topic.summary}</p>
        <p className="mt-2 font-mono text-xs text-faint">
          {topic.origin}
          {topic.yearNote ? ` · ${topic.yearNote}` : ""}
        </p>
      </header>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div className="min-w-0">
          <div className="mb-8">
            <Explainer explain={topic.explain} unlocks={topic.explain.whatItUnlocks.map((u) => ({ id: u, title: TOPIC_BY_ID[u].title }))} />
          </div>
          {available ? (
            <>
              {topic.objectives.length > 0 && (
                <section aria-label="Learning objectives" className="card mb-8 p-5">
                  <h2 className="label mb-2">After this lesson you can</h2>
                  <ul className="list-square space-y-1 pl-5 text-dim marker:text-amber" style={{ listStyle: "square" }}>
                    {topic.objectives.map((o) => (
                      <li key={o} dangerouslySetInnerHTML={{ __html: renderInline(o) }} />
                    ))}
                  </ul>
                </section>
              )}

              <LessonView html={renderMd(topic.lesson!)} />

              <section id="practice" aria-labelledby="practice-h" className="mt-14">
                <h2 id="practice-h" className="font-display text-3xl font-bold">
                  Practice
                </h2>
                <p className="mt-1 text-dim">Type an answer and press Enter. Fractions like 3/4 work; symbolic answers are checked for equivalence, so any correct form is accepted. Every solved problem joins your spaced-repetition schedule.</p>
                <div className="mt-5">
                  <PracticeSet problems={topic.problems} />
                </div>
              </section>

              {topic.sheet && (
                <section id="cheat-sheet" aria-labelledby="sheet-h" className="mt-14">
                  <h2 id="sheet-h" className="font-display text-3xl font-bold">
                    Cheat sheet
                  </h2>
                  <div className="card mt-4 p-5">
                    <SheetView sheet={topic.sheet} />
                  </div>
                  <p className="mt-3 font-mono text-xs">
                    <Link href={`/sheets/topic/${topic.id}`} className="text-cyan underline underline-offset-4">
                      Printable version
                    </Link>
                  </p>
                </section>
              )}

              {topic.glossary.length > 0 && (
                <section id="words" aria-labelledby="words-h" className="mt-14">
                  <h2 id="words-h" className="font-display text-3xl font-bold">
                    Words from this lesson
                  </h2>
                  <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                    {topic.glossary.map((g) => (
                      <div key={g.term} className="card p-4">
                        <dt className="font-display text-lg font-semibold">{g.term}</dt>
                        {g.plain && <dd className="mt-1 text-chalk">{g.plain}</dd>}
                        <dd className={`mt-1 ${g.plain ? "text-sm text-faint" : "text-dim"}`}>{g.definition}</dd>
                        {g.etymology && <dd className="mt-2 font-mono text-[0.72rem] text-faint">Etymology: {g.etymology}</dd>}
                        {g.origin && <dd className="mt-1 font-mono text-[0.72rem] text-faint">Origin: {g.origin}</dd>}
                      </div>
                    ))}
                  </dl>
                </section>
              )}
            </>
          ) : (
            <section className="card-dashed p-6" aria-labelledby="planned-h" data-testid="planned">
              <h2 id="planned-h" className="font-display text-2xl font-semibold">
                The full lesson is not written yet
              </h2>
              <p className="mt-2 max-w-2xl text-dim">
                The plain-words explanation above is ready. {topic.title} sits here, in the {era.name} era ({formatYear(era.start)} to {formatYear(era.end)}), because
                it needs the topics on the right and opens the doors below. The full lesson, practice problems and cheat sheet will arrive in a later release.
              </p>
              <p className="mt-3 max-w-2xl text-dim">{era.blurb}</p>
            </section>
          )}
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start" aria-label="Lesson sidebar">
          {available && (
            <div className="card p-4">
              <CompleteButton id={topic.id} prerequisites={topic.prerequisites} />
            </div>
          )}
          <div className="card p-4">
            <PrereqList heading="Builds on" items={prereqs} empty="A starting point: nothing needed." />
          </div>
          <div className="card p-4">
            <PrereqList heading="Opens the way to" items={unlocks} empty="No later topics are mapped from here yet." />
          </div>
          {toc.length > 0 && (
            <nav aria-label="On this page" className="card p-4">
              <h2 className="label mb-2">On this page</h2>
              <ul className="space-y-1 text-sm">
                {toc.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`} className="text-dim hover:text-chalk">
                      {h.text}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#practice" className="text-amber hover:underline">
                    Practice
                  </a>
                </li>
                <li>
                  <a href="#cheat-sheet" className="text-amber hover:underline">
                    Cheat sheet
                  </a>
                </li>
              </ul>
            </nav>
          )}
        </aside>
      </div>

      {books.length > 0 && (
        <section id="books" aria-labelledby="books-h" className="mt-14" data-testid="topic-books">
          <h2 id="books-h" className="font-display text-3xl font-bold">
            Books for this topic
          </h2>
          <p className="mt-1 max-w-2xl text-dim">Textbooks from the library that cover this topic at a suitable level, hosted copies first.</p>
          <ul className="mt-4 grid gap-3 md:grid-cols-2">
            {books.slice(0, 6).map((b) => (
              <li key={b.id} className="card p-4">
                <Link href={`/library/${b.id}`} className="font-display text-lg font-semibold leading-snug hover:text-amber">
                  {b.title}
                </Link>
                <p className="mt-1 text-sm text-dim">
                  {b.country} · {LEVEL_LABEL[b.level]}
                </p>
                <div className="mt-2">
                  <AvailabilityBadge value={availability(b)} />
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-3 font-mono text-xs">
            <Link href={`/library?topic=${topic.id}`} className="text-cyan underline underline-offset-4">
              {books.length > 6 ? `See all ${books.length} books for this topic` : "Open in the library"}
            </Link>
          </p>
        </section>
      )}

      <nav aria-label="Neighbouring topics in time" className="mt-16 grid gap-3 border-t border-dashed border-line pt-6 sm:grid-cols-2">
        {prev ? (
          <Link href={`/topic/${prev.id}`} className="card p-4 hover:border-cyan">
            <span className="label">← Earlier</span>
            <span className="mt-1 block font-display text-lg font-semibold">{prev.title}</span>
            <span className="font-mono text-xs text-faint">{formatYear(prev.year)}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/topic/${next.id}`} className="card p-4 text-right hover:border-cyan">
            <span className="label">Later →</span>
            <span className="mt-1 block font-display text-lg font-semibold">{next.title}</span>
            <span className="font-mono text-xs text-faint">{formatYear(next.year)}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
