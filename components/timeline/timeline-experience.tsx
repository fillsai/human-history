"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { parseAsInteger, parseAsString, useQueryState } from "nuqs";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { CommandPalette } from "@/components/timeline/command-palette";
import { DetailLane } from "@/components/timeline/detail-lane";
import { DetailPanel } from "@/components/timeline/detail-panel";
import { EraLists } from "@/components/timeline/era-lists";
import { EvolutionChapter } from "@/components/timeline/evolution-chapter";
import { OverviewStrip } from "@/components/timeline/overview-strip";
import { PlayControl } from "@/components/timeline/play-control";
import { contextSlices, timelineEvents } from "@/lib/load-content";
import { useUiStore } from "@/lib/ui-store";
import { REFERENCE_YEAR } from "@/lib/time-scale";
import type { TimelineEvent } from "@/lib/schema";

const DEFAULT_YEAR = 1969;

export function TimelineExperience() {
  const [year, setYear] = useQueryState(
    "y",
    parseAsInteger.withDefault(DEFAULT_YEAR),
  );
  const [eventId, setEventId] = useQueryState("e", parseAsString);
  const [from, setFrom] = useQueryState("from", parseAsInteger);
  const [to, setTo] = useQueryState("to", parseAsInteger);
  const [cat, setCat] = useQueryState("cat", parseAsString);

  const sheetOpen = useUiStore((s) => s.sheetOpen);
  const setSheetOpen = useUiStore((s) => s.setSheetOpen);
  const setCommandOpen = useUiStore((s) => s.setCommandOpen);

  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [isNarrow, setIsNarrow] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect.width ?? 1440;
      setWidth(Math.max(320, Math.round(w)));
    });
    ro.observe(el);
    const mq = window.matchMedia("(max-width: 1024px)");
    const onMq = () => setIsNarrow(mq.matches);
    onMq();
    mq.addEventListener("change", onMq);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", onMq);
    };
  }, []);

  const landmarks = useMemo(
    () =>
      timelineEvents
        .filter((e) => e.importance >= 4)
        .sort((a, b) => a.start - b.start),
    [],
  );

  const onYearChange = useCallback(
    (y: number) => {
      void setYear(y);
    },
    [setYear],
  );

  const onAxisSeek = useCallback(
    (y: number) => {
      void setYear(y);
      void setEventId(null);
    },
    [setEventId, setYear],
  );

  const onSelectEvent = useCallback(
    (id: string) => {
      void setEventId(id);
      if (isNarrow) setSheetOpen(true);
    },
    [isNarrow, setEventId, setSheetOpen],
  );

  const pickEvent = (event: TimelineEvent) => {
    void setYear(event.start);
    void setEventId(event.id);
    if (isNarrow) setSheetOpen(true);
  };

  const panel = (
    <DetailPanel
      year={year}
      events={timelineEvents}
      contexts={contextSlices}
      selectedEventId={eventId}
      onSelectEvent={(id) => void setEventId(id)}
    />
  );

  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 lg:px-8">
      <section className="py-16 lg:py-24" id="hero">
        <p className="text-xs uppercase tracking-[0.25em] text-[#c9b59a]">Museum gallery</p>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-tight text-[#f3efe8] md:text-6xl">
          A Timeline of Humanity
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-[#d4cbbd]">
          Seven million years ago to {REFERENCE_YEAR} — a piecewise scale that keeps deep time
          and the last five centuries readable.
        </p>
        <Button className="mt-6" asChild>
          <a href="#timeline">Enter the timeline</a>
        </Button>
      </section>

      <section className="mb-20">
        <h2 className="mb-6 font-serif text-3xl text-[#f3efe8]">Evolution</h2>
        <EvolutionChapter events={timelineEvents} />
      </section>

      <section id="timeline" className="scroll-mt-8">
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-6">
          <div>
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#8a8278]">
                The timeline
              </p>
              <h2 className="font-serif text-4xl text-[#f3efe8]">
                Seven million years, one axis.
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <PlayControl landmarks={landmarks} year={year} onYear={onYearChange} />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setCommandOpen(true)}
              >
                Search ⌘K
              </Button>
              {cat && (
                <span className="text-xs text-[#c9b59a]">Filter: {cat}</span>
              )}
            </div>
          </div>
          <div
            ref={containerRef}
            className="overflow-x-auto pb-2 lg:overflow-visible"
          >
            {width > 0 && (
              <>
                <OverviewStrip
                  width={width}
                  year={year}
                  events={timelineEvents}
                  categoryFilter={cat}
                  brushFrom={from}
                  brushTo={to}
                  onYearChange={onYearChange}
                  onAxisSeek={onAxisSeek}
                  onSelectEvent={onSelectEvent}
                  onBrushChange={(f, t) => {
                    void setFrom(f);
                    void setTo(t);
                  }}
                />
                <DetailLane
                  width={width}
                  year={year}
                  from={from}
                  to={to}
                  events={timelineEvents}
                  onYearChange={onYearChange}
                />
              </>
            )}
          </div>
          </div>
          {!isNarrow && (
            <div className="hidden h-[min(70vh,720px)] lg:block">{panel}</div>
          )}
        </div>

        {isNarrow && (
          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetContent side="bottom" className="h-[85vh] p-0">
              <div className="h-full p-2">{panel}</div>
            </SheetContent>
          </Sheet>
        )}

        <div className="mt-6 lg:hidden">
          <Button type="button" className="w-full" onClick={() => setSheetOpen(true)}>
            Open detail panel
          </Button>
        </div>
      </section>

      <section className="mt-24">
        <h2 className="mb-8 font-serif text-3xl text-[#f3efe8]">Eras</h2>
        <EraLists events={timelineEvents} onSelect={pickEvent} />
      </section>

      <CommandPalette
        events={timelineEvents}
        onPick={pickEvent}
        onFilterCategory={(c) => void setCat(c)}
      />
    </div>
  );
}