/**
 * Fetches invention / discovery / institution inception candidates from Wikidata (CC0)
 * and writes JSON files under content/inbox/ only — never imported by the app automatically.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENDPOINT = "https://query.wikidata.org/sparql";
const OUT_DIR = join(process.cwd(), "content/inbox");

const SPARQL = `
SELECT ?item ?itemLabel ?inception ?itemDescription WHERE {
  ?item wdt:P31/wdt:P279* wd:Q11019 .
  ?item wdt:P571 ?inception .
  SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
}
LIMIT 200
`;

async function main() {
  mkdirSync(OUT_DIR, { recursive: true });
  const url = `${ENDPOINT}?format=json&query=${encodeURIComponent(SPARQL)}`;
  const res = await fetch(url, {
    headers: { "User-Agent": "human-history-timeline/1.0 (educational; contact: fillsai)" },
  });
  if (!res.ok) {
    throw new Error(`SPARQL failed: ${res.status} ${await res.text()}`);
  }
  const data = await res.json();
  const bindings = data.results?.bindings ?? [];
  const rows = bindings.map((b: Record<string, { value: string }>) => ({
    wikidata: b.item?.value,
    title: b.itemLabel?.value,
    inception: b.inception?.value,
    description: b.itemDescription?.value,
    status: "inbox",
    note: "Add primary or authoritative source before promotion to content/events.json",
  }));
  const outPath = join(OUT_DIR, `wikidata-inventions-${Date.now()}.json`);
  writeFileSync(outPath, JSON.stringify({ fetchedAt: new Date().toISOString(), rows }, null, 2));
  console.log(`Wrote ${rows.length} inbox rows to ${outPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});