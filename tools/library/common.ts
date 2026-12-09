import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { Catalog, type Book } from "./schema.ts";

export const ROOT = import.meta.dir;
export const CATALOG_PATH = join(ROOT, "catalog.json");
export const CACHE_DIR = join(ROOT, "cache");
export const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36 human-history-library/1.0 (personal study archive)";

export const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function countrySlug(country: string): string {
  return country
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function blobPathFor(country: string, id: string): string {
  return `library/${countrySlug(country)}/${id}.pdf`;
}

export function localPathFor(book: Pick<Book, "blobPath">): string {
  return join(CACHE_DIR, "files", book.blobPath.replace(/^library\//, ""));
}

export function ensureDir(p: string) {
  mkdirSync(p, { recursive: true });
}

export function loadCatalog(): Catalog | null {
  if (!existsSync(CATALOG_PATH)) return null;
  return Catalog.parse(JSON.parse(readFileSync(CATALOG_PATH, "utf8")));
}

export function summarise(books: Book[]) {
  const counts: Record<string, number> = {};
  let totalBytes = 0;
  for (const b of books) {
    counts[b.status] = (counts[b.status] ?? 0) + 1;
    if (b.status === "downloaded") totalBytes += b.sizeBytes ?? 0;
  }
  return { counts, totalBytes };
}

/** Atomic write so an interrupted run never leaves a half-written catalog. */
export function saveCatalog(books: Book[]) {
  const sorted = [...books].sort((a, b) => a.country.localeCompare(b.country) || a.id.localeCompare(b.id));
  const { counts, totalBytes } = summarise(sorted);
  const catalog: Catalog = {
    schemaVersion: 1,
    generatedAt: new Date().toISOString(),
    totalBytes,
    counts,
    books: sorted,
  };
  Catalog.parse(catalog);
  const tmp = `${CATALOG_PATH}.tmp`;
  ensureDir(dirname(CATALOG_PATH));
  writeFileSync(tmp, JSON.stringify(catalog, null, 2) + "\n");
  renameSync(tmp, CATALOG_PATH);
}

export function fmtBytes(n: number): string {
  if (n >= 1024 ** 3) return `${(n / 1024 ** 3).toFixed(2)} GB`;
  if (n >= 1024 ** 2) return `${(n / 1024 ** 2).toFixed(1)} MB`;
  if (n >= 1024) return `${(n / 1024).toFixed(0)} KB`;
  return `${n} B`;
}
