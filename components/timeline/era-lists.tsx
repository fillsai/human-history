"use client";

import { useVirtualizer } from "@tanstack/react-virtual";
import { useRef } from "react";
import { ERA_LABELS } from "@/lib/categories";
import { formatYearShort } from "@/lib/format-year";
import type { EventEra, TimelineEvent } from "@/lib/schema";

type EraListsProps = {
  events: TimelineEvent[];
  onSelect: (event: TimelineEvent) => void;
};

const ERAS = Object.keys(ERA_LABELS) as EventEra[];

export function EraLists({ events, onSelect }: EraListsProps) {
  return (
    <section className="space-y-10">
      {ERAS.map((era) => {
        const eraEvents = events.filter((e) => e.era === era);
        if (eraEvents.length === 0) return null;
        return (
          <EraVirtualList
            key={era}
            title={ERA_LABELS[era]}
            events={eraEvents}
            onSelect={onSelect}
          />
        );
      })}
    </section>
  );
}

function EraVirtualList({
  title,
  events,
  onSelect,
}: {
  title: string;
  events: TimelineEvent[];
  onSelect: (event: TimelineEvent) => void;
}) {
  const parentRef = useRef<HTMLDivElement>(null);
  const rowVirtualizer = useVirtualizer({
    count: events.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 56,
    overscan: 8,
  });

  return (
    <div>
      <h3 className="mb-3 font-serif text-2xl text-[#f3efe8]">{title}</h3>
      <div ref={parentRef} className="h-64 overflow-auto rounded-lg border border-white/10">
        <div
          style={{ height: rowVirtualizer.getTotalSize(), position: "relative" }}
        >
          {rowVirtualizer.getVirtualItems().map((virtualRow) => {
            const event = events[virtualRow.index];
            return (
              <button
                key={event.id}
                type="button"
                onClick={() => onSelect(event)}
                className="absolute left-0 right-0 flex w-full items-center justify-between border-b border-white/5 px-3 py-3 text-left text-sm hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9b59a]"
                style={{
                  height: virtualRow.size,
                  transform: `translateY(${virtualRow.start}px)`,
                }}
              >
                <span className="text-[#f3efe8]">{event.title}</span>
                <span className="shrink-0 text-xs text-[#8a8278]">
                  {formatYearShort(event.start)}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}