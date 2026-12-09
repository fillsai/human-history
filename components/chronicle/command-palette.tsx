"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Command } from "cmdk";
import { useEffect, useState } from "react";
import { chronological, ERAS, formatEventDate } from "@/lib/chronicle";
import { CATEGORY_LABELS } from "@/lib/categories";
import { useChronicle } from "@/lib/chronicle-store";
import { categorySchema, type EventCategory } from "@/lib/schema";
import { scrollToTop } from "./scroll-engine";

const CATEGORIES = categorySchema.options;

export function CommandPalette() {
  const open = useChronicle((s) => s.commandOpen);
  const setOpen = useChronicle((s) => s.setCommandOpen);
  const [cat, setCat] = useState<EventCategory | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(!useChronicle.getState().commandOpen);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  const jump = (id: string, openIt = false) => {
    const a = useChronicle.getState().anchors.find((x) => x.id === id);
    setOpen(false);
    if (a) window.setTimeout(() => scrollToTop(a.top), 80);
    if (openIt) useChronicle.getState().openDossier(id);
  };

  const jumpEra = (key: string) => {
    const el = document.getElementById(key);
    setOpen(false);
    if (el) window.setTimeout(() => scrollToTop(el.getBoundingClientRect().top + window.scrollY), 80);
  };

  const events = chronological.filter((e) => !cat || e.category === cat);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-md" />
        <Dialog.Content
          aria-label="Search the timeline"
          aria-describedby={undefined}
          className="fixed left-1/2 top-[8svh] z-[60] w-[min(46rem,94vw)] -translate-x-1/2 overflow-hidden rounded-3xl border border-white/10 bg-[#0c0c10] text-white shadow-2xl outline-none"
        >
          <Dialog.Title className="sr-only">Search the timeline</Dialog.Title>
          <Command loop label="Search moments">
            <div className="border-b border-white/10 px-5 py-4">
              <Command.Input
                autoFocus
                placeholder="Search moments, places, eras…"
                className="w-full bg-transparent text-lg outline-none placeholder:text-white/35"
              />
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setCat(null)}
                  aria-pressed={!cat}
                  className={`rounded-full border px-3 py-1 text-xs transition ${!cat ? "border-white bg-white text-black" : "border-white/20 text-white/70 hover:border-white/50"}`}
                >
                  All
                </button>
                {CATEGORIES.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCat(cat === c ? null : c)}
                    aria-pressed={cat === c}
                    className={`rounded-full border px-3 py-1 text-xs transition ${cat === c ? "border-white bg-white text-black" : "border-white/20 text-white/70 hover:border-white/50"}`}
                  >
                    Filter: {CATEGORY_LABELS[c]}
                  </button>
                ))}
              </div>
            </div>
            <Command.List className="max-h-[56svh] overflow-y-auto p-2">
              <Command.Empty className="py-10 text-center text-sm text-white/50">
                Nothing found in this part of history.
              </Command.Empty>
              {!cat && (
                <Command.Group
                  heading="Jump to an era"
                  className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.3em] [&_[cmdk-group-heading]]:text-white/40"
                >
                  {ERAS.map((e) => (
                    <Command.Item
                      key={e.key}
                      value={`era ${e.label} ${e.span}`}
                      onSelect={() => jumpEra(e.key)}
                      className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 data-[selected=true]:bg-white/10"
                    >
                      <span className="h-2.5 w-2.5 rounded-full" style={{ background: e.accent }} />
                      <span className="flex-1">{e.label}</span>
                      <span className="font-mono text-xs text-white/40">{e.span}</span>
                    </Command.Item>
                  ))}
                </Command.Group>
              )}
              <Command.Group
                heading={cat ? `Moments · ${CATEGORY_LABELS[cat]}` : "Moments"}
                className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.3em] [&_[cmdk-group-heading]]:text-white/40"
              >
                {events.map((e) => (
                  <Command.Item
                    key={e.id}
                    value={`${e.title} ${e.summary} ${e.region} ${e.category} ${e.era}`}
                    onSelect={() => jump(e.id)}
                    className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2 data-[selected=true]:bg-white/10"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={e.image.src}
                      alt=""
                      loading="lazy"
                      className="h-12 w-16 shrink-0 rounded-lg object-cover"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate">{e.title}</span>
                      <span className="block font-mono text-[11px] text-white/45">
                        {formatEventDate(e)} · {CATEGORY_LABELS[e.category]}
                      </span>
                    </span>
                    <button
                      type="button"
                      tabIndex={-1}
                      onClick={(ev) => {
                        ev.stopPropagation();
                        jump(e.id, true);
                      }}
                      className="rounded-full border border-white/20 px-2.5 py-1 text-[10px] uppercase tracking-widest text-white/60 hover:bg-white hover:text-black"
                    >
                      Dossier
                    </button>
                  </Command.Item>
                ))}
              </Command.Group>
            </Command.List>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
