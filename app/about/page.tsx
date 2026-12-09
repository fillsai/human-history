import type { Metadata } from "next";
import { PageShell } from "@/components/chronicle/page-shell";

export const metadata: Metadata = { title: "About · A Timeline of Humanity" };

const items = [
  [
    "A scale that stays readable",
    "The timeline uses a piecewise scale. Six spans share the scrubber so that seven million years of deep time and the last five centuries both stay legible. The breaks between spans do not represent time.",
  ],
  [
    "Years",
    "Years use astronomical numbering internally: year 0 is 1 BCE, so the axis has no gap. Display labels use BCE and CE, and “years ago” is counted from 2026.",
  ],
  [
    "Dates and disputes",
    "Dates are marked exact, circa, or range. Where specialists disagree, the moment says so. Evolution dates follow the Smithsonian Human Origins Program and ASU Becoming Human where possible.",
  ],
  [
    "World context",
    "Each chapter pairs the story with a snapshot of population, climate, and six regions. Population figures are rounded estimates drawn from historical demography (HYDE, UN, Our World in Data) and plotted on a logarithmic scale.",
  ],
  [
    "Images",
    "Photographs and scans are openly licensed files from Wikimedia Commons, stored locally with their attribution. Chapter art and moments without a suitable photograph use generated illustrations, labelled as such.",
  ],
  [
    "Using the page",
    "Scroll to travel through time. Press ⌘K or Ctrl+K to search. Drag the scrubber at the bottom, or focus it and use the arrow keys, Home, and End. Every moment opens a dossier with its sources.",
  ],
] as const;

export default function AboutPage() {
  return (
    <PageShell kicker="Method" title="About this timeline">
      <dl className="space-y-10">
        {items.map(([t, d]) => (
          <div key={t} className="grid gap-3 border-t border-white/10 pt-6 md:grid-cols-[220px_1fr]">
            <dt className="font-serif text-2xl">{t}</dt>
            <dd className="text-lg leading-relaxed text-white/70">{d}</dd>
          </div>
        ))}
      </dl>
    </PageShell>
  );
}
