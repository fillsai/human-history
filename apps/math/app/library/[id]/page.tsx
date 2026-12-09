import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { TOPIC_BY_ID } from "@/content";
import { AREA_LABEL, LEVEL_LABEL } from "@/content/library-map";
import { ERA_BY_KEY, formatYear } from "@/content/meta";
import { BOOKS, BOOK_BY_ID, availability, formatSize, languageName, pdfHref, topicsForBook } from "@/lib/library";
import { AvailabilityBadge } from "@/components/LibraryClient";
import { PdfViewer } from "@/components/PdfViewer";

export const dynamicParams = false;

export function generateStaticParams() {
  return BOOKS.map((b) => ({ id: b.id }));
}

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const b = BOOK_BY_ID[id];
  return b ? { title: b.title, description: `${b.publisher}, ${b.country}. ${b.licence}.` } : {};
}

export default async function BookPage({ params }: Props) {
  const { id } = await params;
  const book = BOOK_BY_ID[id];
  if (!book) notFound();

  const state = availability(book);
  const href = pdfHref(book);
  const topics = topicsForBook(book).slice(0, 12).map((t) => TOPIC_BY_ID[t]);
  const eras = [...new Set(topics.map((t) => t.era))].map((e) => ERA_BY_KEY[e]);

  return (
    <article className="mx-auto max-w-4xl px-5 pt-8">
      <nav aria-label="Breadcrumb" className="mb-5 font-mono text-xs text-faint">
        <Link href="/library" className="hover:text-chalk">
          Library
        </Link>
        <span aria-hidden="true"> / </span>
        <span>{book.country}</span>
      </nav>

      <header className="mb-6 border-b border-dashed border-line pb-6">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <AvailabilityBadge value={state} />
          <span className="chip" style={{ cursor: "default" }}>
            {LEVEL_LABEL[book.level]}
          </span>
          {book.areas.map((a) => (
            <span key={a} className="chip" style={{ cursor: "default" }}>
              {AREA_LABEL[a]}
            </span>
          ))}
        </div>
        <h1 className="font-display text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl" data-testid="book-title">
          {book.title}
        </h1>
        <p className="mt-2 text-lg text-dim">{book.publisher}</p>
      </header>

      <dl className="card grid gap-x-8 gap-y-3 p-5 sm:grid-cols-2" aria-label="About this book">
        <div>
          <dt className="label">Country</dt>
          <dd className="mt-0.5">{book.country}</dd>
        </div>
        <div>
          <dt className="label">Language</dt>
          <dd className="mt-0.5">{languageName(book.language)}</dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="label">Licence</dt>
          <dd className="mt-0.5" data-testid="licence">
            {book.licence}
          </dd>
        </div>
        {book.sourceNote && (
          <div className="sm:col-span-2">
            <dt className="label">Provenance</dt>
            <dd className="mt-0.5 text-dim">{book.sourceNote}</dd>
          </div>
        )}
        {book.sizeBytes && (
          <div>
            <dt className="label">File size</dt>
            <dd className="mt-0.5">{formatSize(book.sizeBytes)}</dd>
          </div>
        )}
        <div className="sm:col-span-2">
          <dt className="label">Official source</dt>
          <dd className="mt-1">
            <a href={book.officialUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary" data-testid="official-link">
              Open the official source<span className="sr-only"> (new tab)</span> ↗
            </a>
            <span className="mt-2 block break-all font-mono text-xs text-faint">{book.officialUrl}</span>
          </dd>
        </div>
      </dl>

      <section aria-labelledby="read-h" className="mt-8">
        <h2 id="read-h" className="font-display text-2xl font-bold">
          Read
        </h2>
        {state === "hosted" && href && (
          <div className="mt-3">
            <PdfViewer src={href} title={book.title} bookId={book.id} size={formatSize(book.sizeBytes)} />
          </div>
        )}
        {state === "pending" && (
          <p className="card-dashed mt-3 p-5 text-dim" data-testid="not-uploaded">
            This PDF has not been uploaded yet. Use the official source link above to read it now.
          </p>
        )}
        {state === "link-only" && (
          <p className="card-dashed mt-3 p-5 text-dim" data-testid="link-only">
            This book is not hosted here. Read or download it from the official source above.
            {book.note ? ` (${book.note})` : ""}
          </p>
        )}
      </section>

      {topics.length > 0 && (
        <section aria-labelledby="topics-h" className="mt-10">
          <h2 id="topics-h" className="font-display text-2xl font-bold">
            Topics this book supports
          </h2>
          <p className="mt-1 text-dim">
            In the chronology: {eras.map((e) => `${e.name} (${formatYear(e.start)} to ${formatYear(e.end)})`).join(", ")}.
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {topics.map((t) => (
              <li key={t.id}>
                <Link href={`/topic/${t.id}`} className="card block p-3 hover:border-cyan">
                  <span className="font-display text-base font-semibold">{t.title}</span>
                  <span className="block font-mono text-xs text-faint">
                    {formatYear(t.year)} · {ERA_BY_KEY[t.era].name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="mt-10">
        <Link href="/library" className="btn">
          ← Back to the library
        </Link>
      </p>
    </article>
  );
}
