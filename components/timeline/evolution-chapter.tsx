"use client";

import dynamic from "next/dynamic";
import type { TimelineEvent } from "@/lib/schema";

const EvolutionScroll = dynamic(
  () => import("./evolution-scroll").then((m) => m.EvolutionScroll),
  {
    ssr: false,
    loading: () => <EvolutionStatic events={[]} />,
  },
);

type EvolutionChapterProps = {
  events: TimelineEvent[];
};

export function EvolutionChapter({ events }: EvolutionChapterProps) {
  const evolution = events.filter((e) => e.category === "evolution");
  if (evolution.length === 0) return null;

  return (
    <EvolutionScroll
      events={evolution}
      fallback={<EvolutionStatic events={evolution} />}
    />
  );
}

export function EvolutionStatic({ events }: { events: TimelineEvent[] }) {
  return (
    <section className="grid gap-6 md:grid-cols-2">
      {events.map((event) => (
        <article
          key={event.id}
          className="rounded-xl border border-white/10 bg-[#12100e] p-5"
        >
          <h3 className="font-serif text-xl text-[#f3efe8]">{event.title}</h3>
          <p className="mt-2 text-sm text-[#d4cbbd]">{event.summary}</p>
        </article>
      ))}
    </section>
  );
}