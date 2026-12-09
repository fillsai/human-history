import { z } from "zod";

export const Level = z.enum([
  "primary",
  "lower-secondary",
  "upper-secondary",
  "undergrad",
  "grad",
  "olympiad-jee",
]);
export type Level = z.infer<typeof Level>;

/** Keys used later to link books to chronological topics in apps/math. */
export const EraKey = z.enum([
  "arithmetic",
  "geometry",
  "algebra",
  "trigonometry",
  "calculus",
  "linear-algebra",
  "number-theory",
  "analysis",
  "abstract-algebra",
  "probability",
  "statistics",
  "topology",
  "logic",
  "discrete",
  "differential-equations",
  "complex-analysis",
  "category-theory",
  "algebraic-geometry",
]);
export type EraKey = z.infer<typeof EraKey>;

export const Kind = z.enum(["textbook", "workbook", "exemplar", "notes", "problems", "syllabus"]);

export const Status = z.enum(["pending", "downloaded", "link-only", "failed"]);
export type Status = z.infer<typeof Status>;

/**
 * How the final PDF is produced from remote bytes.
 * - single:    one URL that is the PDF
 * - zip-merge: one URL that is a ZIP of chapter PDFs, merged (prelims, chapters, answers)
 * - chapters:  several PDFs merged in the listed order
 * - concat:    split byte parts (foo.pdf.1, foo.pdf.2 ...) joined back together
 */
export const Assembly = z.object({
  type: z.enum(["single", "zip-merge", "chapters", "concat"]),
  parts: z.array(z.string().url()).min(1),
});

export const BlobState = z.object({
  pathname: z.string(),
  sha256: z.string(),
  size: z.number(),
  uploadedAt: z.string(),
});

export const Book = z.object({
  id: z.string().regex(/^[a-z0-9][a-z0-9-]*$/),
  title: z.string(),
  country: z.string(),
  publisher: z.string(),
  language: z.string(),
  level: Level,
  kind: Kind.default("textbook"),
  topics: z.array(z.string()),
  eraKeys: z.array(EraKey),
  licence: z.string(),
  /** Official / canonical landing page for the book or its publisher programme. */
  officialUrl: z.string().url(),
  /** First direct URL actually used (null for link-only entries). */
  pdfUrl: z.string().url().nullable(),
  assembly: Assembly.nullable(),
  /** 1 = upload first when the Blob budget is tight, 3 = last. */
  priority: z.number().int().min(1).max(3).default(2),
  sizeBytes: z.number().int().nullable(),
  sha256: z.string().nullable(),
  blobPath: z.string(),
  status: Status,
  statusNote: z.string().optional(),
  contentType: z.string().optional(),
  fetchedAt: z.string().optional(),
  /** Notes about provenance when the direct URL is a mirror of the official source. */
  sourceNote: z.string().optional(),
  blob: BlobState.optional(),
});
export type Book = z.infer<typeof Book>;

export const Catalog = z.object({
  schemaVersion: z.literal(1),
  generatedAt: z.string(),
  totalBytes: z.number(),
  counts: z.record(z.string(), z.number()),
  books: z.array(Book),
});
export type Catalog = z.infer<typeof Catalog>;
