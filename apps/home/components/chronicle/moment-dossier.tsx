"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { useEffect, useRef } from "react";
import {
  chronological,
  ERA_BY_KEY,
  eventById,
  formatEventDate,
  REGION_LABEL,
  bundles,
} from "@/lib/chronicle";
import { CATEGORY_LABELS } from "@/lib/categories";
import { useChronicle } from "@/lib/chronicle-store";
import type { ContextSlice, TimelineEvent } from "@/lib/schema";

const REGION_KEY: Record<TimelineEvent["region"], keyof ContextSlice | null> = {
  africa: "africa",
  asia: "asia",
  americas: "americas",
  europe: "europe",
  "middle-east": "middleEast",
  oceania: "oceania",
  global: null,
};

const CERTAINTY = { exact: "Exact date", circa: "Approximate date", range: "Date range" } as const;

export function MomentDossier() {
  const id = useChronicle((s) => s.dossierId);
  const openDossier = useChronicle((s) => s.openDossier);
  const event = eventById(id);

  const hasOpened = useRef(false);
  useEffect(() => {
    // Do not strip a deep-link ?e= before the scroll engine has read it.
    if (!id && !hasOpened.current) return;
    if (id) hasOpened.current = true;
    const url = new URL(window.location.href);
    if (id) url.searchParams.set("e", id);
    else url.searchParams.delete("e");
    window.history.replaceState(null, "", url);
  }, [id]);

  const idx = event ? chronological.findIndex((e) => e.id === event.id) : -1;
  const prev = idx > 0 ? chronological[idx - 1] : undefined;
  const next = idx >= 0 && idx < chronological.length - 1 ? chronological[idx + 1] : undefined;
  const era = event ? ERA_BY_KEY[event.era] : undefined;
  const context = event ? bundles.find((b) => b.era.key === event.era)?.context : undefined;
  const regionKey = event ? REGION_KEY[event.region] : null;

  return (
    <Dialog.Root open={!!event} onOpenChange={(o) => !o && openDossier(null)}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm data-[state=open]:animate-[fadeIn_.3s_ease-out]" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-0 z-50 overflow-y-auto bg-[#07070a] text-white outline-none data-[state=open]:animate-[dossierIn_.55s_cubic-bezier(.2,.8,.2,1)] md:inset-4 md:rounded-[32px] md:border md:border-white/10"
        >
          {event && era && (
            <div className="grid min-h-full lg:grid-cols-[1.05fr_1fr]">
              <div className="relative h-[46svh] lg:sticky lg:top-0 lg:h-svh lg:max-h-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={event.image.src}
                  alt={event.image.alt}
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{ objectPosition: event.image.focalPoint ?? "50% 40%" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07070a] via-transparent to-black/40 lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#07070a]" />
                <p className="absolute bottom-4 left-5 right-5 text-[11px] leading-snug text-white/60">
                  {event.image.sourceUrl ? (
                    <a href={event.image.sourceUrl} target="_blank" rel="noreferrer" className="underline-offset-2 hover:underline">
                      {event.image.credit}
                    </a>
                  ) : (
                    event.image.credit
                  )}
                </p>
              </div>

              <div className="px-6 pb-16 pt-8 md:px-12 lg:pt-16">
                <div className="flex items-start justify-between gap-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.3em]" style={{ color: era.accent }}>
                    {era.label} · {CATEGORY_LABELS[event.category]} · {REGION_LABEL[event.region]}
                  </p>
                  <Dialog.Close
                    aria-label="Close dossier"
                    className="fixed right-5 top-5 z-10 rounded-full border border-white/20 bg-black/60 px-4 py-2 text-sm backdrop-blur-xl transition hover:bg-white hover:text-black md:right-9 md:top-9"
                  >
                    Close ✕
                  </Dialog.Close>
                </div>

                <Dialog.Title className="mt-5 font-serif text-4xl font-light leading-[1.02] tracking-[-0.02em] md:text-6xl">
                  {event.title}
                </Dialog.Title>
                <p className="mt-4 flex flex-wrap items-center gap-3 font-mono text-sm text-white/70">
                  <span>{formatEventDate(event)}</span>
                  <span className="rounded-full border border-white/20 px-2.5 py-0.5 text-[10px] uppercase tracking-widest">
                    {CERTAINTY[event.dateCertainty]}
                  </span>
                  <span className="rounded-full border border-white/20 px-2.5 py-0.5 text-[10px] uppercase tracking-widest">
                    Importance {event.importance}/5
                  </span>
                </p>

                {event.dispute && (
                  <div className="mt-6 rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4 text-sm text-amber-100">
                    <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-amber-300">
                      Scholars disagree
                    </p>
                    <p className="mt-1">{event.dispute}</p>
                  </div>
                )}

                <p className="mt-8 text-xl leading-relaxed text-white/90">{event.summary}</p>
                {event.detail && (
                  <p className="mt-4 text-base leading-relaxed text-white/70">{event.detail}</p>
                )}

                <h2 className="mt-10 font-mono text-[11px] uppercase tracking-[0.3em] text-white/50">
                  Why it matters
                </h2>
                <p className="mt-2 border-l-2 pl-4 font-serif text-2xl leading-snug" style={{ borderColor: era.accent }}>
                  {event.whyItMatters}
                </p>

                {event.metrics && (
                  <dl className="mt-10 grid grid-cols-2 gap-3">
                    {event.metrics.map((m) => (
                      <div key={m.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                        <dt className="text-[10px] uppercase tracking-[0.2em] text-white/50">{m.label}</dt>
                        <dd className="mt-1 font-serif text-xl">{m.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                {event.quote && (
                  <blockquote className="mt-10 font-serif text-2xl italic leading-snug text-white/90">
                    “{event.quote.text}”
                    <footer className="mt-2 font-sans text-sm not-italic text-white/50">
                      — {event.quote.attribution}
                    </footer>
                  </blockquote>
                )}

                {context && (
                  <section className="mt-10 rounded-3xl border border-white/10 bg-white/[0.03] p-5">
                    <h2 className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/50">
                      The world at the time
                    </h2>
                    <p className="mt-3 text-sm text-white/75">
                      <strong className="text-white">Population:</strong> {context.population}
                    </p>
                    <p className="mt-2 text-sm text-white/75">
                      <strong className="text-white">Climate:</strong> {context.climate}
                    </p>
                    {regionKey && (
                      <p className="mt-2 text-sm text-white/75">
                        <strong className="text-white">{REGION_LABEL[event.region]}:</strong>{" "}
                        {context[regionKey] as string}
                      </p>
                    )}
                  </section>
                )}

                <h2 className="mt-10 font-mono text-[11px] uppercase tracking-[0.3em] text-white/50">
                  Sources
                </h2>
                <ul className="mt-3 space-y-2">
                  {event.sources.map((s) => (
                    <li key={s.url}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center justify-between gap-3 rounded-xl border border-white/10 px-4 py-3 text-sm transition hover:border-white/30 hover:bg-white/5"
                      >
                        <span>{s.title}</span>
                        <span className="shrink-0 font-mono text-[10px] uppercase tracking-widest text-white/40 group-hover:text-white">
                          {s.kind} ↗
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>

                <nav aria-label="Neighbouring moments" className="mt-12 grid grid-cols-2 gap-3 border-t border-white/10 pt-6">
                  {prev ? (
                    <button type="button" onClick={() => openDossier(prev.id)} className="rounded-2xl border border-white/10 p-4 text-left transition hover:bg-white/5">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-white/40">← Earlier</span>
                      <span className="mt-1 block font-serif text-lg leading-tight">{prev.title}</span>
                    </button>
                  ) : (
                    <span />
                  )}
                  {next ? (
                    <button type="button" onClick={() => openDossier(next.id)} className="rounded-2xl border border-white/10 p-4 text-right transition hover:bg-white/5">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-white/40">Later →</span>
                      <span className="mt-1 block font-serif text-lg leading-tight">{next.title}</span>
                    </button>
                  ) : (
                    <span />
                  )}
                </nav>
              </div>
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
