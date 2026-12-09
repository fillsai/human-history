import raw from "@/content/library.json";
import { TOPICS } from "@/content";
import { AREAS, AREA_TOPICS, LEVELS, LEVEL_DIFFICULTY, type Area, type LibraryLevel } from "@/content/library-map";

export type Availability = "hosted" | "pending" | "link-only";

export interface Book {
  id: string;
  title: string;
  country: string;
  publisher: string;
  language: string;
  level: LibraryLevel;
  kind: string;
  areas: Area[];
  keywords: string[];
  licence: string;
  officialUrl: string;
  priority: number;
  linkOnly: boolean;
  sizeBytes: number | null;
  blobPath: string | null;
  uploaded: boolean;
  sourceNote?: string;
  note?: string;
}

export const BOOKS: Book[] = (raw.books as unknown as Book[]).filter((b) => (LEVELS as readonly string[]).includes(b.level));
export const BOOK_BY_ID: Record<string, Book> = Object.fromEntries(BOOKS.map((b) => [b.id, b]));

export function availability(b: Book): Availability {
  if (b.linkOnly || !b.blobPath) return "link-only";
  return b.uploaded ? "hosted" : "pending";
}

export const AVAILABILITY_LABEL: Record<Availability, string> = {
  hosted: "Hosted here",
  pending: "Not yet uploaded",
  "link-only": "Official link only",
};

/** Route path that streams the PDF (cookie protected). */
export function pdfHref(b: Book): string | null {
  return b.blobPath ? `/api/library/${b.blobPath}` : null;
}

export function formatSize(bytes: number | null): string {
  if (!bytes) return "";
  const mb = bytes / 1048576;
  return mb >= 1 ? `${mb.toFixed(mb >= 100 ? 0 : 1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

const LANG_NAMES: Record<string, string> = { en: "English", zh: "Chinese", ru: "Russian", es: "Spanish", fi: "Finnish", fr: "French", pt: "Portuguese", ja: "Japanese", hi: "Hindi", de: "German", ko: "Korean" };
export function languageName(code: string): string {
  return LANG_NAMES[code] ?? code;
}

/** Allowlist of blob pathnames the PDF route may serve: every catalog book that has a downloaded PDF. */
export const PDF_ALLOWLIST: ReadonlySet<string> = new Set(BOOKS.filter((b) => b.blobPath).map((b) => b.blobPath as string));

const rank = (b: Book) => (availability(b) === "hosted" ? 0 : availability(b) === "pending" ? 1 : 2) * 10 + b.priority;

/** Topics a book relates to, chronological. Falls back to ignoring the level filter when that leaves nothing. */
export function topicsForBook(b: Book): string[] {
  const [lo, hi] = LEVEL_DIFFICULTY[b.level];
  const byId = new Map(TOPICS.map((t) => [t.id, t]));
  const ids = new Set<string>();
  const strict = new Set<string>();
  for (const a of b.areas) {
    for (const id of AREA_TOPICS[a] ?? []) {
      const t = byId.get(id);
      if (!t) continue;
      ids.add(id);
      if (t.difficulty >= lo && t.difficulty <= hi) strict.add(id);
    }
  }
  const pick = strict.size > 0 ? strict : ids;
  return TOPICS.filter((t) => pick.has(t.id)).map((t) => t.id);
}

const TOPIC_BOOKS: Record<string, Book[]> = (() => {
  const m: Record<string, Book[]> = {};
  for (const b of BOOKS) for (const id of topicsForBook(b)) (m[id] ??= []).push(b);
  for (const id of Object.keys(m)) m[id].sort((a, b) => rank(a) - rank(b) || a.title.localeCompare(b.title));
  return m;
})();

export function booksForTopic(topicId: string): Book[] {
  return TOPIC_BOOKS[topicId] ?? [];
}

export function uniq<T>(xs: T[]): T[] {
  return [...new Set(xs)];
}

export const COUNTRIES = uniq(BOOKS.map((b) => b.country)).sort();
export { AREAS };
