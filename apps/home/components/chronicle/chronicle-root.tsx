"use client";

import Link from "next/link";
import { Fragment } from "react";
import { bundles, sequenceFor } from "@/lib/chronicle";
import { ArtifactRail } from "./artifact-rail";
import { ChronicleHud } from "./chronicle-hud";
import { CommandPalette } from "./command-palette";
import { EraChapter } from "./era-chapter";
import { HeroPortal } from "./hero-portal";
import { MomentDossier } from "./moment-dossier";
import { ScrollEngine } from "./scroll-engine";
import { StickyStoryStage } from "./sticky-story-stage";
import { TimeScrubber } from "./time-scrubber";
import { WorldTelemetry } from "./world-telemetry";

function Outro() {
  return (
    <section
      data-anchor="outro"
      data-year={2026}
      data-era="contemporary"
      className="relative flex min-h-svh flex-col items-center justify-center bg-[#03060f] px-6 pb-40 pt-32 text-center text-white"
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-[#4fd8ff]">2026 CE</p>
      <h2 className="mt-6 max-w-4xl font-serif text-[clamp(2.8rem,8vw,7rem)] font-light leading-[0.98] tracking-[-0.03em]">
        The story is still <span className="italic text-[#f4d9a8]">being written.</span>
      </h2>
      <p className="mt-8 max-w-xl text-lg text-white/65">
        Every moment here links to the sources behind it. Dates marked circa or debated are shown
        that way on purpose.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-[#f4d9a8]"
        >
          Back to the beginning
        </button>
        <Link
          href="/sources"
          className="rounded-full border border-white/25 px-6 py-3 text-sm transition hover:bg-white/10"
        >
          Browse sources
        </Link>
        <Link
          href="/about"
          className="rounded-full border border-white/25 px-6 py-3 text-sm transition hover:bg-white/10"
        >
          About the method
        </Link>
      </div>
    </section>
  );
}

export function ChronicleRoot() {
  return (
    <div className="relative bg-black">
      <ScrollEngine />
      <ChronicleHud />
      <HeroPortal />
      {bundles.map((b) => (
        <Fragment key={b.era.key}>
          <EraChapter
            era={b.era}
            count={b.all.length}
            firstYear={b.all[0]?.start ?? b.era.start}
          />
          <WorldTelemetry era={b.era} context={b.context} />
          {sequenceFor(b).map((item) =>
            item.type === "stage" ? (
              <StickyStoryStage
                key={item.event.id}
                event={item.event}
                era={b.era}
                index={item.index}
              />
            ) : (
              <ArtifactRail
                key={item.key}
                era={b.era}
                events={item.events}
                title={item.events.length > 1 ? "More from this era" : "Also in this era"}
              />
            ),
          )}
        </Fragment>
      ))}
      <Outro />
      <TimeScrubber />
      <CommandPalette />
      <MomentDossier />
    </div>
  );
}
