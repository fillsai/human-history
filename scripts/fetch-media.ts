/**
 * Downloads one openly licensed image per event from Wikimedia Commons into
 * public/images/events and records attribution in content/media.json.
 * Events with no suitable result fall back to generated era art (handled by the generator).
 *
 * Usage: bun scripts/fetch-media.ts [--force] [id ...]
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { enrich } from "./event-extras";

const OUT_DIR = new URL("../public/images/events/", import.meta.url);
const MEDIA_FILE = new URL("../content/media.json", import.meta.url);
const UA = "HumanHistoryTimeline/1.0 (educational project; contact: repo owner)";
const OK_LICENSE = /public domain|pd|cc0|cc[- ]by|cc[- ]by-sa|gfdl|no restrictions|attribution/i;

type Media = {
  src: string;
  alt: string;
  credit: string;
  sourceUrl: string;
};

const args = process.argv.slice(2);
const force = args.includes("--force");
const only = args.filter((a) => !a.startsWith("--"));

mkdirSync(OUT_DIR, { recursive: true });
const media: Record<string, Media> = existsSync(MEDIA_FILE)
  ? JSON.parse(readFileSync(MEDIA_FILE, "utf8"))
  : {};

const strip = (html: string) => html.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function api(params: Record<string, string>) {
  const url = new URL("https://commons.wikimedia.org/w/api.php");
  for (const [k, v] of Object.entries({ format: "json", origin: "*", ...params })) {
    url.searchParams.set(k, v);
  }
  for (let attempt = 0; attempt < 6; attempt++) {
    const res = await fetch(url, { headers: { "user-agent": UA } });
    if (res.status === 429) {
      await sleep(5000 * (attempt + 1));
      continue;
    }
    if (!res.ok) throw new Error(`${res.status} ${url}`);
    return res.json();
  }
  throw new Error("rate limited");
}

async function findImage(q: string) {
  const data = await api({
    action: "query",
    generator: "search",
    gsrsearch: `${q} filetype:bitmap`,
    gsrnamespace: "6",
    gsrlimit: "12",
    prop: "imageinfo",
    iiprop: "url|size|mime|extmetadata",
    iiurlwidth: "1800",
  });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const pages = Object.values(data?.query?.pages ?? {}) as any[];
  pages.sort((a, b) => a.index - b.index);
  for (const p of pages) {
    const ii = p.imageinfo?.[0];
    if (!ii || !ii.thumburl) continue;
    if (!/jpe?g|png/.test(ii.mime)) continue;
    if (ii.width < 1200 || ii.height < 700) continue;
    if (/\.(svg|tif)/i.test(p.title)) continue;
    const meta = ii.extmetadata ?? {};
    const license = meta.LicenseShortName?.value ?? "";
    if (!OK_LICENSE.test(license)) continue;
    const artist = strip(meta.Artist?.value ?? "Unknown author").slice(0, 80);
    return {
      thumb: ii.thumburl as string,
      title: p.title as string,
      credit: `${artist} — ${license}, via Wikimedia Commons`,
      sourceUrl: ii.descriptionurl as string,
    };
  }
  return null;
}

let ok = 0;
const missing: string[] = [];
for (const [id, e] of Object.entries(enrich)) {
  if (only.length && !only.includes(id)) continue;
  if (!force && media[id] && existsSync(new URL(`${id}.jpg`, OUT_DIR))) {
    ok++;
    continue;
  }
  try {
    let hit = await findImage(e.q);
    if (!hit) {
      const short = e.q.split(" ").slice(0, 2).join(" ");
      await sleep(1500);
      hit = await findImage(short);
    }
    if (!hit) {
      missing.push(id);
      console.log(`MISS  ${id}  (${e.q})`);
      continue;
    }
    let res = await fetch(hit.thumb, { headers: { "user-agent": UA } });
    for (let i = 1; res.status === 429 && i <= 5; i++) {
      await sleep(4000 * i);
      res = await fetch(hit.thumb, { headers: { "user-agent": UA } });
    }
    if (!res.ok) throw new Error(`download ${res.status}`);
    writeFileSync(new URL(`${id}.jpg`, OUT_DIR), Buffer.from(await res.arrayBuffer()));
    media[id] = {
      src: `/images/events/${id}.jpg`,
      alt: e.alt ?? hit.title.replace(/^File:/, "").replace(/\.[a-z]+$/i, "").replace(/_/g, " "),
      credit: hit.credit,
      sourceUrl: hit.sourceUrl,
    };
    ok++;
    console.log(`OK    ${id}  <- ${hit.title}`);
  } catch (err) {
    missing.push(id);
    console.log(`ERR   ${id}  ${(err as Error).message}`);
  }
  writeFileSync(MEDIA_FILE, JSON.stringify(media, null, 2));
  await sleep(2500);
}
writeFileSync(MEDIA_FILE, JSON.stringify(media, null, 2));
console.log(`\n${ok} images, ${missing.length} missing: ${missing.join(", ")}`);
