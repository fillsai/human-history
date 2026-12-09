"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AREA_LABEL, LEVEL_LABEL, LEVELS, type Area, type LibraryLevel } from "@/content/library-map";

export type Availability = "hosted" | "pending" | "link-only";

export interface BookRow {
  id: string;
  title: string;
  country: string;
  publisher: string;
  language: string;
  level: LibraryLevel;
  areas: Area[];
  keywords: string[];
  availability: Availability;
  size: string;
  topics: string[];
}

export const AVAILABILITY_TEXT: Record<Availability, string> = {
  hosted: "Hosted here",
  pending: "Not yet uploaded",
  "link-only": "Official link only",
};

export function AvailabilityBadge({ value }: { value: Availability }) {
  const tone = value === "hosted" ? "border-amber text-amber" : value === "pending" ? "border-cyan text-cyan" : "border-line text-dim";
  const mark = value === "hosted" ? "●" : value === "pending" ? "◐" : "↗";
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[0.68rem] tracking-[0.06em] ${tone}`} data-availability={value}>
      <span aria-hidden="true">{mark}</span>
      {AVAILABILITY_TEXT[value]}
    </span>
  );
}

const field = "w-full rounded border border-line bg-ink px-3 py-2 font-mono text-sm text-chalk placeholder:text-faint focus:border-amber";

export function LibraryClient({ books, topicTitles, areas, countries }: { books: BookRow[]; topicTitles: Record<string, string>; areas: Area[]; countries: string[] }) {
  const [q, setQ] = useState("");
  const [country, setCountry] = useState("");
  const [level, setLevel] = useState("");
  const [area, setArea] = useState("");
  const [state, setState] = useState("");
  const [topic, setTopic] = useState("");

  // Deep links such as /library?area=geometry or /library?topic=euclid-elements.
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const pick = (k: string, ok: (v: string) => boolean) => {
      const v = p.get(k) ?? "";
      return ok(v) ? v : "";
    };
    /* eslint-disable react-hooks/set-state-in-effect -- one-time hydration from the URL */
    setCountry(pick("country", (v) => countries.includes(v)));
    setLevel(pick("level", (v) => (LEVELS as readonly string[]).includes(v)));
    setArea(pick("area", (v) => areas.includes(v as Area)));
    setTopic(pick("topic", (v) => v in topicTitles));
    setQ(p.get("q")?.slice(0, 100) ?? "");
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [areas, countries, topicTitles]);

  const shown = useMemo(() => {
    const terms = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return books.filter((b) => {
      if (country && b.country !== country) return false;
      if (level && b.level !== level) return false;
      if (area && !b.areas.includes(area as Area)) return false;
      if (state && b.availability !== state) return false;
      if (topic && !b.topics.includes(topic)) return false;
      if (terms.length === 0) return true;
      const hay = `${b.title} ${b.publisher} ${b.country} ${b.keywords.join(" ")} ${b.areas.map((a) => AREA_LABEL[a]).join(" ")}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
  }, [books, q, country, level, area, state, topic]);

  const active = Boolean(q || country || level || area || state || topic);
  const reset = () => {
    setQ("");
    setCountry("");
    setLevel("");
    setArea("");
    setState("");
    setTopic("");
  };

  return (
    <div className="mt-8">
      <form role="search" aria-label="Filter books" className="card grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-5" onSubmit={(e) => e.preventDefault()}>
        <div className="sm:col-span-2 lg:col-span-5">
          <label htmlFor="lib-q" className="label mb-1 block">
            Search title, publisher, topic
          </label>
          <input id="lib-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="algebra, calculus, NCERT, geometry ..." className={field} />
        </div>
        <div>
          <label htmlFor="lib-country" className="label mb-1 block">
            Country
          </label>
          <select id="lib-country" value={country} onChange={(e) => setCountry(e.target.value)} className={field}>
            <option value="">All countries</option>
            {countries.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="lib-level" className="label mb-1 block">
            Level
          </label>
          <select id="lib-level" value={level} onChange={(e) => setLevel(e.target.value)} className={field}>
            <option value="">All levels</option>
            {LEVELS.map((l) => (
              <option key={l} value={l}>
                {LEVEL_LABEL[l]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="lib-area" className="label mb-1 block">
            Mathematical area
          </label>
          <select id="lib-area" value={area} onChange={(e) => setArea(e.target.value)} className={field}>
            <option value="">All areas</option>
            {areas.map((a) => (
              <option key={a} value={a}>
                {AREA_LABEL[a]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="lib-state" className="label mb-1 block">
            Availability
          </label>
          <select id="lib-state" value={state} onChange={(e) => setState(e.target.value)} className={field}>
            <option value="">Any</option>
            <option value="hosted">Hosted here</option>
            <option value="pending">Not yet uploaded</option>
            <option value="link-only">Official link only</option>
          </select>
        </div>
        <div className="flex items-end">
          <button type="button" className="btn w-full justify-center" onClick={reset} disabled={!active}>
            Clear filters
          </button>
        </div>
      </form>

      {topic && (
        <p className="mt-4 font-mono text-xs text-dim">
          Books for the topic{" "}
          <Link href={`/topic/${topic}`} className="text-amber underline underline-offset-4">
            {topicTitles[topic]}
          </Link>
          .{" "}
          <button type="button" className="text-cyan underline underline-offset-4" onClick={() => setTopic("")}>
            Show all topics
          </button>
        </p>
      )}

      <p className="mt-4 font-mono text-xs text-faint" role="status" aria-live="polite" data-testid="book-count">
        {shown.length} of {books.length} books
      </p>

      {shown.length === 0 ? (
        <p className="mt-6 text-dim">No book matches these filters.</p>
      ) : (
        <ul className="mt-4 grid gap-3 md:grid-cols-2" aria-label="Books">
          {shown.map((b) => (
            <li key={b.id} className="card flex flex-col p-4" data-book={b.id}>
              <h2 className="font-display text-lg font-semibold leading-snug">
                <Link href={`/library/${b.id}`} className="hover:text-amber">
                  {b.title}
                </Link>
              </h2>
              <p className="mt-1 text-sm text-dim">{b.publisher}</p>
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                <span className="chip" style={{ cursor: "default" }}>
                  {b.country}
                </span>
                <span className="chip" style={{ cursor: "default" }}>
                  {LEVEL_LABEL[b.level]}
                </span>
                {b.areas.slice(0, 3).map((a) => (
                  <span key={a} className="chip" style={{ cursor: "default" }}>
                    {AREA_LABEL[a]}
                  </span>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <AvailabilityBadge value={b.availability} />
                {b.size && <span className="font-mono text-xs text-faint">{b.size}</span>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
