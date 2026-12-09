/**
 * Uploads cached PDFs to the PRIVATE Vercel Blob store (human-history, IAD1).
 *
 *   bun run upload.ts --dry-run          # plan + size budget, nothing uploaded (writes budget.md)
 *   bun run upload.ts                    # upload within the free-tier budget (default 950 MB), priority first
 *   bun run upload.ts --all              # ignore the budget (will exceed the 1 GB free tier!)
 *   bun run upload.ts --only ncert --budget-mb 500
 *
 * Token: BLOB_READ_WRITE_TOKEN from the environment. Bun auto-loads tools/library/.env.local when run from
 * this directory. Create it with:
 *   cd apps/<project connected to the Blob store> && vercel env pull ../../tools/library/.env.local --environment=production
 * Already-uploaded blobs are skipped by comparing the sha256 recorded in catalog.json.
 */
import { createReadStream, existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { Readable } from "node:stream";
import { list, put } from "@vercel/blob";
import { ROOT, fmtBytes, loadCatalog, localPathFor, saveCatalog, sleep } from "./common.ts";
import type { Book } from "./schema.ts";

const argv = process.argv.slice(2);
const flag = (n: string) => argv.includes(`--${n}`);
const opt = (n: string, d?: string) => {
  const i = argv.indexOf(`--${n}`);
  return i >= 0 ? argv[i + 1] : d;
};
const dryRun = flag("dry-run");
const all = flag("all");
const only = opt("only") ? new RegExp(opt("only")!, "i") : null;
const budgetBytes = Number(opt("budget-mb", "950")) * 1024 * 1024;
const FREE_TIER = 1024 ** 3;

const catalog = loadCatalog();
if (!catalog) {
  console.error("No catalog.json: run discover.ts and fetch.ts first.");
  process.exit(1);
}
const books = catalog.books;
const token = process.env.BLOB_READ_WRITE_TOKEN;

const downloaded = books.filter((b) => b.status === "downloaded" && b.sizeBytes && existsSync(localPathFor(b)));
const totalLocal = downloaded.reduce((s, b) => s + b.sizeBytes!, 0);
console.log(`${downloaded.length} downloaded books, ${fmtBytes(totalLocal)} total (free tier: ${fmtBytes(FREE_TIER)})`);
if (totalLocal > FREE_TIER) {
  console.warn(`WARNING: library is ${fmtBytes(totalLocal)}, ${(totalLocal / FREE_TIER).toFixed(2)}x the 1 GB Blob free-tier storage. Upload is limited to the budget unless --all is passed.`);
}

// Existing storage in the store (read-only) so the budget accounts for other blobs.
let existingBytes = 0;
let existingOther = 0;
if (token) {
  try {
    let cursor: string | undefined;
    do {
      const page = await list({ token, cursor, limit: 1000 });
      for (const b of page.blobs) {
        existingBytes += b.size;
        if (!b.pathname.startsWith("library/")) existingOther += b.size;
      }
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);
    console.log(`Store currently holds ${fmtBytes(existingBytes)} (${fmtBytes(existingOther)} outside library/)`);
  } catch (e) {
    console.warn("Could not list the store:", (e as Error).message);
  }
}

// Plan: priority asc, then smaller first, until the budget is full.
const candidates = downloaded.filter((b) => !only || only.test(b.id));
const alreadyUp = (b: Book) => b.blob?.sha256 === b.sha256;
const sorted = [...candidates].sort((a, b) => a.priority - b.priority || a.sizeBytes! - b.sizeBytes!);
let used = existingOther;
for (const b of candidates.filter(alreadyUp)) used += b.sizeBytes!;
const toUpload: Book[] = [];
const deferred: Book[] = [];
for (const b of sorted) {
  if (alreadyUp(b)) continue;
  if (all || used + b.sizeBytes! <= budgetBytes) {
    toUpload.push(b);
    used += b.sizeBytes!;
  } else deferred.push(b);
}
const skipped = candidates.filter(alreadyUp);
console.log(`Plan: upload ${toUpload.length} (${fmtBytes(toUpload.reduce((s, b) => s + b.sizeBytes!, 0))}), already uploaded ${skipped.length}, deferred over budget ${deferred.length} (${fmtBytes(deferred.reduce((s, b) => s + b.sizeBytes!, 0))})`);
console.log(`Projected store size after upload: ${fmtBytes(used)} of ${fmtBytes(FREE_TIER)}`);

// budget.md: every book by size with cumulative total and the decision.
function writeBudget() {
  const rows = [...candidates].sort((a, b) => b.sizeBytes! - a.sizeBytes!);
  const decision = (b: Book) => (alreadyUp(b) ? "uploaded" : toUpload.includes(b) ? "upload" : "defer");
  const lines = [
    "# Library size budget",
    "",
    `Generated ${new Date().toISOString()}. Free tier: 1 GB storage / 10 GB transfer (Vercel Blob).`,
    "",
    `- Local library: **${fmtBytes(totalLocal)}** across ${downloaded.length} books`,
    `- Upload budget used by this plan: **${fmtBytes(budgetBytes)}** (\`--budget-mb\`)`,
    `- Planned upload: ${toUpload.length} books; deferred: ${deferred.length} books (${fmtBytes(deferred.reduce((s, b) => s + b.sizeBytes!, 0))})`,
    "",
    "Options if you want everything: upgrade the Blob plan, or move the largest low-priority files (see the table) to Cloudflare R2.",
    "",
    "| Size | Priority | Decision | Book | Country | Level |",
    "|---:|:-:|:-:|---|---|---|",
    ...rows.map((b) => `| ${fmtBytes(b.sizeBytes!)} | ${b.priority} | ${decision(b)} | ${b.title.replace(/\|/g, "/")} (\`${b.id}\`) | ${b.country} | ${b.level} |`),
    "",
  ];
  writeFileSync(join(ROOT, "budget.md"), lines.join("\n"));
  console.log("Wrote budget.md");
}
writeBudget();

if (dryRun || !token) {
  if (!token && !dryRun) {
    console.log("\nNo BLOB_READ_WRITE_TOKEN in the environment: nothing uploaded (treated as --dry-run).");
    console.log("Fix: cd apps/<project connected to the human-history store> && vercel env pull ../../tools/library/.env.local --environment=production");
  }
  console.log("\nDry run: would upload (largest first):");
  for (const b of [...toUpload].sort((a, b) => b.sizeBytes! - a.sizeBytes!).slice(0, 40)) console.log(`  ${fmtBytes(b.sizeBytes!).padStart(9)}  ${b.blobPath}`);
  if (toUpload.length > 40) console.log(`  ... and ${toUpload.length - 40} more`);
  process.exit(0);
}

let n = 0;
for (const b of toUpload) {
  const file = localPathFor(b);
  let ok = false;
  for (let attempt = 1; attempt <= 3 && !ok; attempt++) {
    try {
      const body = Readable.toWeb(createReadStream(file)) as unknown as ReadableStream;
      const res = await put(b.blobPath, body, {
        access: "private",
        addRandomSuffix: false,
        allowOverwrite: true,
        contentType: "application/pdf",
        multipart: true,
        token,
      });
      b.blob = { pathname: res.pathname, sha256: b.sha256!, size: b.sizeBytes!, uploadedAt: new Date().toISOString() };
      ok = true;
      console.log(`[${++n}/${toUpload.length}] uploaded ${b.blobPath} (${fmtBytes(b.sizeBytes!)})`);
    } catch (e) {
      console.warn(`attempt ${attempt} failed for ${b.blobPath}: ${(e as Error).message}`);
      await sleep(3000 * attempt);
    }
  }
  if (!ok) console.error(`GAVE UP on ${b.blobPath}`);
  saveCatalog(books);
}
console.log(`\nDone. Uploaded ${n}/${toUpload.length}. Deferred (over budget): ${deferred.length}.`);
