import { timelineEvents } from "@/lib/load-content";

export default function SourcesPage() {
  const unique = new Map<string, { title: string; url: string }>();
  for (const event of timelineEvents) {
    for (const source of event.sources) {
      unique.set(source.url, { title: source.title, url: source.url });
    }
  }
  const list = [...unique.values()].sort((a, b) => a.title.localeCompare(b.title));

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 lg:px-8">
      <h1 className="font-serif text-4xl text-[#f3efe8]">Sources</h1>
      <p className="mt-3 text-[#d4cbbd]">
        Every event links at least one source. Phase 2 adds Wikidata CC0 seeds in{" "}
        <code className="text-[#c9b59a]">content/inbox/</code> for curator review before import.
      </p>
      <ul className="mt-8 space-y-3 text-sm">
        {list.map((s) => (
          <li key={s.url}>
            <a
              href={s.url}
              className="text-[#c9b59a] underline-offset-2 hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              {s.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}