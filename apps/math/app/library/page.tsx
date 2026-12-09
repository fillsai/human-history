import type { Metadata } from "next";
import { Suspense } from "react";
import { TOPICS } from "@/content";
import { AREAS } from "@/content/library-map";
import { BOOKS, COUNTRIES, availability, formatSize, topicsForBook } from "@/lib/library";
import { LibraryClient, type BookRow } from "@/components/LibraryClient";

export const metadata: Metadata = {
  title: "Library",
  description: "Open and government mathematics textbooks from many countries, linked to the topics they teach.",
};

export default function LibraryPage() {
  const rows: BookRow[] = BOOKS.map((b) => ({
    id: b.id,
    title: b.title,
    country: b.country,
    publisher: b.publisher,
    language: b.language,
    level: b.level,
    areas: b.areas,
    keywords: b.keywords,
    availability: availability(b),
    size: formatSize(b.sizeBytes),
    topics: topicsForBook(b),
  }));
  const topicTitles = Object.fromEntries(TOPICS.map((t) => [t.id, t.title]));
  const usedAreas = AREAS.filter((a) => BOOKS.some((b) => b.areas.includes(a)));
  const hosted = rows.filter((r) => r.availability === "hosted").length;
  const linkOnly = rows.filter((r) => r.availability === "link-only").length;

  return (
    <section className="mx-auto max-w-6xl px-5 pt-12">
      <p className="label">Library</p>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">Textbooks from many countries</h1>
      <p className="mt-4 max-w-3xl text-lg text-dim">
        Open and government mathematics textbooks, from primary school to graduate study, each tied to the chronological topics it teaches. Every book names its
        licence and its official source. Hosted PDFs open with the library passcode; the rest point to the official publisher.
      </p>
      <p className="mt-3 font-mono text-xs text-faint" data-testid="library-summary">
        {rows.length} books · {COUNTRIES.length} countries · {hosted} hosted here · {linkOnly} official link only
      </p>
      <Suspense fallback={<p className="mt-8 text-dim">Loading the shelf...</p>}>
        <LibraryClient books={rows} topicTitles={topicTitles} areas={usedAreas} countries={COUNTRIES} />
      </Suspense>
    </section>
  );
}
