import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl px-5 pt-20">
      <p className="label">404</p>
      <h1 className="mt-3 font-display text-4xl font-bold">This point is not on the map</h1>
      <p className="mt-3 text-dim">The page you asked for does not exist. Return to the chronology and pick a topic.</p>
      <Link href="/" className="btn btn-primary mt-6">
        Back to the map
      </Link>
    </section>
  );
}
