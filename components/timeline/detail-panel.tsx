"use client";

import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { CATEGORY_COLORS, CATEGORY_LABELS, ERA_LABELS } from "@/lib/categories";
import { eventsAtYear, findContextForYear, nearestEvents } from "@/lib/events-query";
import { formatAstronomicalYear } from "@/lib/format-year";
import type { ContextSlice, TimelineEvent } from "@/lib/schema";

type DetailPanelProps = {
  year: number;
  events: TimelineEvent[];
  contexts: ContextSlice[];
  selectedEventId?: string | null;
  onSelectEvent: (id: string) => void;
  nearest?: boolean;
};

export function DetailPanel({
  year,
  events,
  contexts,
  selectedEventId,
  onSelectEvent,
  nearest = false,
}: DetailPanelProps) {
  const containing = eventsAtYear(events, year);
  const list = containing.length > 0 ? containing : nearestEvents(events, year, 4);
  const showNearest = containing.length === 0 || nearest;
  const selected =
    list.find((e) => e.id === selectedEventId) ?? list[0];
  const context = findContextForYear(contexts, year);

  return (
    <aside
      aria-label="Timeline detail"
      className="flex h-full min-h-0 flex-col rounded-xl border border-white/10 bg-[#12100e]/90"
    >
      <div className="border-b border-white/10 px-5 py-5">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#8a8278]">
          This moment
        </p>
        <h2 className="mt-1 font-serif text-3xl leading-tight text-[#f3efe8]">
          {formatAstronomicalYear(year)}
        </h2>
      </div>
      <ScrollArea className="flex-1 p-4">
        {showNearest && containing.length === 0 && (
          <p className="mb-3 text-sm text-[#c9b59a]">No events span this year — showing nearest.</p>
        )}
        <ul className="mb-4 space-y-2">
          {list.map((event) => (
            <li key={event.id}>
              <button
                type="button"
                onClick={() => onSelectEvent(event.id)}
                className={`w-full rounded-lg border px-3 py-2 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9b59a] ${
                  selected?.id === event.id
                    ? "border-[#c9b59a]/50 bg-white/5"
                    : "border-transparent hover:bg-white/5"
                }`}
              >
                <span
                  className="mr-2 inline-block h-2 w-2 rounded-full"
                  style={{ background: CATEGORY_COLORS[event.category] }}
                />
                {event.title}
              </button>
            </li>
          ))}
        </ul>
        {selected && <EventDetail event={selected} />}
        {context && (
          <>
            <Separator className="my-4" />
            <ContextBlock context={context} />
          </>
        )}
      </ScrollArea>
    </aside>
  );
}

function EventDetail({ event }: { event: TimelineEvent }) {
  return (
    <article className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <Badge>{CATEGORY_LABELS[event.category]}</Badge>
        <Badge variant="outline">{ERA_LABELS[event.era]}</Badge>
        <Badge variant="outline">{event.dateCertainty}</Badge>
      </div>
      <h3 className="font-serif text-2xl leading-snug text-[#f3efe8]">{event.title}</h3>
      <p className="text-sm uppercase tracking-[0.14em] text-[#8a8278] capitalize">
        {event.region.replace("-", " ")}
      </p>
      <p className="text-sm leading-relaxed text-[#d4cbbd]">{event.summary}</p>
      <p className="text-sm leading-relaxed text-[#f3efe8]">
        <span className="block text-[11px] uppercase tracking-[0.16em] text-[#c9b59a]">
          Why it matters
        </span>
        {event.whyItMatters}
      </p>
      {event.dispute && (
        <p className="text-sm text-[#c9b59a]">Date note: {event.dispute}</p>
      )}
      <div>
        <p className="mb-2 text-xs uppercase tracking-wide text-[#8a8278]">Sources</p>
        <ul className="space-y-1 text-sm">
          {event.sources.map((s) => (
            <li key={s.url}>
              <a
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="text-[#c9b59a] underline-offset-2 hover:underline"
              >
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function ContextBlock({ context }: { context: ContextSlice }) {
  const rows = [
    ["Population", context.population],
    ["Climate", context.climate],
    ["Africa", context.africa],
    ["Asia", context.asia],
    ["Americas", context.americas],
    ["Europe", context.europe],
    ["Middle East", context.middleEast],
    ["Oceania", context.oceania],
  ] as const;
  return (
    <section>
      <h4 className="mb-3 font-serif text-lg text-[#f3efe8]">World context</h4>
      <dl className="grid gap-3 text-sm text-[#d4cbbd]">
        {rows.map(([k, v]) => (
          <div key={k}>
            <dt className="text-[10px] uppercase tracking-[0.16em] text-[#8a8278]">{k}</dt>
            <dd className="mt-0.5 leading-relaxed">{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}