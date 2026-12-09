/**
 * Generates the slim apps/math/content/library.json from tools/library/catalog.json.
 *
 *   cd apps/math && bun run gen:library
 *
 * Only fields the UI and the PDF route need are kept (no download URLs, hashes or mirror details).
 * A book is `uploaded` when catalog.json records a blob for the sha256 that was downloaded.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

type CatalogBook = {
  id: string;
  title: string;
  country: string;
  publisher: string;
  language: string;
  level: string;
  kind: string;
  topics: string[];
  eraKeys: string[];
  licence: string;
  officialUrl: string;
  priority: number;
  sizeBytes: number | null;
  sha256: string | null;
  blobPath: string;
  status: string;
  statusNote?: string;
  sourceNote?: string;
  blob?: { pathname: string; sha256: string; size: number; uploadedAt: string };
};

const root = join(here, "..", "..", "..");
const catalog = JSON.parse(readFileSync(join(root, "tools/library/catalog.json"), "utf8")) as { generatedAt: string; books: CatalogBook[] };

const books = catalog.books
  .map((b) => {
    const hasPdf = b.status === "downloaded" && !!b.sizeBytes;
    const uploaded = hasPdf && !!b.blob && b.blob.sha256 === b.sha256;
    return {
      id: b.id,
      title: b.title,
      country: b.country,
      publisher: b.publisher,
      language: b.language,
      level: b.level,
      kind: b.kind,
      areas: b.eraKeys,
      keywords: b.topics.slice(0, 12),
      licence: b.licence,
      officialUrl: b.officialUrl,
      priority: b.priority,
      linkOnly: !hasPdf,
      sizeBytes: hasPdf ? b.sizeBytes : null,
      blobPath: hasPdf ? b.blobPath : null,
      uploaded,
      ...(b.sourceNote ? { sourceNote: b.sourceNote } : {}),
      ...(!hasPdf && b.statusNote ? { note: b.statusNote } : {}),
    };
  })
  .sort((a, b) => a.country.localeCompare(b.country) || a.title.localeCompare(b.title));

const out = { generatedAt: catalog.generatedAt, books };
writeFileSync(join(here, "..", "content", "library.json"), JSON.stringify(out, null, 1) + "\n");
const up = books.filter((b) => b.uploaded);
console.log(
  `library.json: ${books.length} books, ${books.filter((b) => !b.linkOnly).length} with a PDF, ${up.length} uploaded (${(up.reduce((s, b) => s + (b.sizeBytes ?? 0), 0) / 1048576).toFixed(1)} MB), ${books.filter((b) => b.linkOnly).length} link-only`,
);
