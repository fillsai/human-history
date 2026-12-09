/**
 * Resumable, polite downloader for catalog.json.
 *
 *   bun run fetch.ts                      # download everything still pending
 *   bun run fetch.ts --only ncert         # regex on book id
 *   bun run fetch.ts --retry-failed       # retry entries marked failed
 *   bun run fetch.ts --force --only foo   # redo even if downloaded
 *   bun run fetch.ts --delay 2000 --hosts 6
 *
 * Files go to tools/library/cache/ (git-ignored):
 *   cache/parts/<id>/<n>.part   in-flight (resumed with curl -C -)
 *   cache/parts/<id>/<n>.bin    finished raw part
 *   cache/files/<country>/<id>.pdf   final PDF (merged/concatenated when needed)
 * curl is used (system trust store, native resume, retries); Bun's fetch rejects ncert.nic.in's incomplete cert chain.
 */
import { createReadStream, existsSync, readdirSync, renameSync, rmSync, statSync, writeFileSync, mkdirSync, openSync, closeSync, readSync, createWriteStream } from "node:fs";
import { dirname, join } from "node:path";
import { pipeline } from "node:stream/promises";
import { unzipSync } from "fflate";
import { PDFDocument } from "pdf-lib";
import { CACHE_DIR, UA, ensureDir, fmtBytes, loadCatalog, localPathFor, saveCatalog, sleep } from "./common.ts";
import type { Book } from "./schema.ts";

const argv = process.argv.slice(2);
const flag = (n: string) => argv.includes(`--${n}`);
const opt = (n: string, d?: string) => {
  const i = argv.indexOf(`--${n}`);
  return i >= 0 ? argv[i + 1] : d;
};
const only = opt("only") ? new RegExp(opt("only")!, "i") : null;
const delayMs = Number(opt("delay", "1200"));
const hostsParallel = Number(opt("hosts", "8"));
const retryFailed = flag("retry-failed");
const force = flag("force");

const catalog = loadCatalog();
if (!catalog) {
  console.error("No catalog.json: run `bun run discover.ts` first.");
  process.exit(1);
}
const books = catalog.books;

function magic(path: string, n = 5): string {
  const fd = openSync(path, "r");
  const buf = Buffer.alloc(n);
  readSync(fd, buf, 0, n, 0);
  closeSync(fd);
  return buf.toString("latin1");
}

async function sha256File(path: string): Promise<string> {
  const h = new Bun.CryptoHasher("sha256");
  for await (const chunk of createReadStream(path)) h.update(chunk as Buffer);
  return h.digest("hex");
}

type Dl = { ok: true; contentType: string; bytes: number } | { ok: false; error: string };

async function curlDownload(url: string, dest: string): Promise<Dl> {
  ensureDir(dirname(dest));
  const part = dest.replace(/\.bin$/, ".part");
  if (existsSync(dest)) return { ok: true, contentType: "cached", bytes: statSync(dest).size };
  const args = [
    "-sSL", "--fail", "--retry", "4", "--retry-delay", "5", "--retry-all-errors",
    "--connect-timeout", "25", "--max-time", "5400", "-C", "-",
    "-A", UA, "-o", part, "-w", "%{content_type}|%{http_code}|%{size_download}", url,
  ];
  let last = "";
  for (let attempt = 1; attempt <= 3; attempt++) {
    const proc = Bun.spawn(["curl", ...args], { stdout: "pipe", stderr: "pipe" });
    const [out, err, code] = await Promise.all([new Response(proc.stdout).text(), new Response(proc.stderr).text(), proc.exited]);
    last = err.trim();
    if (code === 0) {
      const ct = out.split("|")[0] ?? "";
      renameSync(part, dest);
      return { ok: true, contentType: ct, bytes: statSync(dest).size };
    }
    if (code === 33 || /416/.test(last)) {
      // server cannot resume: start over
      rmSync(part, { force: true });
    }
    if (/404|403|410|401|Could not resolve|SSL|certificate/i.test(last) && attempt >= 2) break;
  }
  return { ok: false, error: last.split("\n").pop() || "download failed" };
}

function chapterKey(name: string): [number, string] {
  const n = name.toLowerCase().split("/").pop()!;
  if (/(cc|cv|cover|ps|pre|toc|fm|front)\.pdf$/.test(n) || /(^|[^a-z])(ps|cc)\d?\.pdf$/.test(n)) return [0, n];
  if (/(an|ans|answers?)\.pdf$/.test(n)) return [3, n];
  if (/\d+[a-z]?\.pdf$/.test(n) && !/a\d\.pdf$/.test(n)) return [1, n];
  return [2, n];
}
const natural = (a: string, b: string) => a.localeCompare(b, undefined, { numeric: true });

async function mergePdfs(buffers: { name: string; data: Uint8Array }[], dest: string): Promise<{ merged: number; skipped: string[] }> {
  const out = await PDFDocument.create();
  let merged = 0;
  const skipped: string[] = [];
  for (const b of buffers) {
    try {
      const src = await PDFDocument.load(b.data, { ignoreEncryption: true, updateMetadata: false });
      const pages = await out.copyPages(src, src.getPageIndices());
      pages.forEach((p) => out.addPage(p));
      merged++;
    } catch (e) {
      skipped.push(`${b.name}: ${(e as Error).message}`);
    }
  }
  if (merged === 0) throw new Error("no mergeable PDFs: " + skipped.join("; "));
  writeFileSync(dest, await out.save({ useObjectStreams: true }));
  return { merged, skipped };
}

async function processBook(b: Book): Promise<void> {
  const a = b.assembly!;
  const dir = join(CACHE_DIR, "parts", b.id);
  const final = localPathFor(b);
  ensureDir(dirname(final));
  const raws: string[] = [];
  let contentType = "";
  for (let i = 0; i < a.parts.length; i++) {
    const dest = join(dir, `${i}.bin`);
    const r = await curlDownload(a.parts[i]!, dest);
    if (!r.ok) throw new Error(`part ${i + 1}/${a.parts.length} ${a.parts[i]}: ${r.error}`);
    if (i === 0) contentType = r.contentType;
    raws.push(dest);
    if (i < a.parts.length - 1) await sleep(Math.min(delayMs, 600));
  }
  let note: string | undefined;
  if (a.type === "single") {
    if (magic(raws[0]!, 4) !== "%PDF") {
      rmSync(raws[0]!, { force: true });
      throw new Error(`not a PDF (content-type ${contentType}, starts with ${JSON.stringify(magic(raws[0]!, 12))})`);
    }
    renameSync(raws[0]!, final);
  } else if (a.type === "concat") {
    const ws = createWriteStream(final);
    for (const p of raws) await pipeline(createReadStream(p), ws, { end: false });
    await new Promise<void>((res) => ws.end(res));
    if (magic(final, 4) !== "%PDF") throw new Error("concatenated parts are not a PDF");
  } else if (a.type === "zip-merge") {
    if (magic(raws[0]!, 2) !== "PK") throw new Error(`expected ZIP, got content-type ${contentType}`);
    const zip = unzipSync(new Uint8Array(await Bun.file(raws[0]!).arrayBuffer()), { filter: (f) => /\.pdf$/i.test(f.name) });
    const names = Object.keys(zip).sort((x, y) => {
      const kx = chapterKey(x), ky = chapterKey(y);
      return kx[0] - ky[0] || natural(kx[1], ky[1]);
    });
    if (names.length === 0) throw new Error("ZIP has no PDFs");
    const r = await mergePdfs(names.map((n) => ({ name: n, data: zip[n]! })), final);
    note = `merged ${r.merged}/${names.length} chapter PDFs from ZIP` + (r.skipped.length ? `; skipped: ${r.skipped.join("; ")}` : "");
  } else {
    const bufs: { name: string; data: Uint8Array }[] = [];
    for (let i = 0; i < raws.length; i++) {
      if (magic(raws[i]!, 4) !== "%PDF") throw new Error(`chapter ${a.parts[i]} is not a PDF`);
      bufs.push({ name: a.parts[i]!, data: new Uint8Array(await Bun.file(raws[i]!).arrayBuffer()) });
    }
    const r = await mergePdfs(bufs, final);
    note = `merged ${r.merged}/${bufs.length} PDFs` + (r.skipped.length ? `; skipped: ${r.skipped.join("; ")}` : "");
  }
  const size = statSync(final).size;
  b.sizeBytes = size;
  b.sha256 = await sha256File(final);
  b.status = "downloaded";
  b.statusNote = note;
  b.contentType = "application/pdf";
  b.fetchedAt = new Date().toISOString();
  // raw parts are no longer needed once the final file exists
  rmSync(dir, { recursive: true, force: true });
}

function wanted(b: Book): boolean {
  if (b.status === "link-only" || !b.assembly) return false;
  if (only && !only.test(b.id)) return false;
  if (force) return true;
  if (b.status === "failed") return retryFailed;
  if (b.status === "downloaded") return !existsSync(localPathFor(b));
  return true;
}

const queue = books.filter(wanted);
const byHost = new Map<string, Book[]>();
for (const b of queue) {
  const host = new URL(b.assembly!.parts[0]!).host;
  if (!byHost.has(host)) byHost.set(host, []);
  byHost.get(host)!.push(b);
}
console.log(`${queue.length} books to fetch across ${byHost.size} hosts`);

let done = 0;
const total = queue.length;
async function hostWorker(host: string, list: Book[]) {
  for (const b of list) {
    const t0 = Date.now();
    try {
      await processBook(b);
      console.log(`[${++done}/${total}] OK   ${b.id} ${fmtBytes(b.sizeBytes!)} (${((Date.now() - t0) / 1000).toFixed(0)}s)`);
    } catch (e) {
      b.status = "failed";
      b.statusNote = (e as Error).message.slice(0, 400);
      console.log(`[${++done}/${total}] FAIL ${b.id}: ${b.statusNote}`);
    }
    saveCatalog(books);
    await sleep(delayMs);
  }
}

const hosts = [...byHost.entries()].sort((a, b) => b[1].length - a[1].length);
let hi = 0;
await Promise.all(
  Array.from({ length: Math.min(hostsParallel, hosts.length) }, async () => {
    while (hi < hosts.length) {
      const [host, list] = hosts[hi++]!;
      const filtered = list.filter((b) => true);
      await hostWorker(host, filtered);
    }
  }),
);
saveCatalog(books);
const dl = books.filter((b) => b.status === "downloaded");
console.log(`\nDownloaded ${dl.length}, failed ${books.filter((b) => b.status === "failed").length}, link-only ${books.filter((b) => b.status === "link-only").length}`);
console.log(`Total size: ${fmtBytes(dl.reduce((s, b) => s + (b.sizeBytes ?? 0), 0))}`);
