import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Library" };

export default function LibraryPage() {
  return (
    <section className="mx-auto max-w-3xl px-5 pt-14" data-testid="library-placeholder">
      <p className="label">Library</p>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">Textbooks are on the way</h1>
      <p className="mt-4 text-lg text-dim">
        This shelf will hold open and government textbooks from many countries, linked to the topics they teach. It is not open yet; the lessons, practice
        and cheat sheets on the map do not depend on it.
      </p>
      <div className="card-dashed mt-8 p-6 text-dim">
        <p>Planned: browse by country, school level and era; open books beside the lesson that cites them.</p>
      </div>
      <Link href="/" className="btn mt-8">
        ← Back to the map
      </Link>
    </section>
  );
}
