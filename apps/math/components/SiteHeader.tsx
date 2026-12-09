"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nowMs } from "@/lib/clock";
import { SearchButton } from "@/components/CommandPalette";
import { isDue } from "@/lib/srs";
import { useProgress } from "@/lib/store";

export const NAV = [
  { href: "/", label: "Map" },
  { href: "/today", label: "Today" },
  { href: "/practice", label: "Practice" },
  { href: "/sheets", label: "Sheets" },
  { href: "/formulas", label: "Formulas" },
  { href: "/glossary", label: "Glossary" },
  { href: "/library", label: "Library" },
] as const;

export function Mark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" fill="none">
      <rect x="1.5" y="1.5" width="29" height="29" rx="3" stroke="#243a6b" strokeWidth="1.5" />
      <path d="M5 22h22" stroke="#5ad1ff" strokeWidth="1.5" />
      <path d="M8 22v-3M13 22v-3M18 22v-3M23 22v-3" stroke="#5ad1ff" strokeWidth="1.5" />
      <path d="M8 11h16M12 11v9M20 11v9" stroke="#ffc857" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function SiteHeader({ availableIds, total }: { availableIds: string[]; total: number }) {
  const pathname = usePathname();
  const { completed, cards } = useProgress();
  const due = Object.values(cards).filter((c) => isDue(c, nowMs())).length;
  const done = availableIds.filter((id) => completed[id]).length;
  const pct = Math.round((done / Math.max(1, availableIds.length)) * 100);
  return (
    <header className="no-print sticky top-0 z-40 border-b border-line bg-ink/90 backdrop-blur">
      <div className="mx-auto flex max-w-[1500px] flex-wrap items-center gap-x-6 gap-y-2 px-5 py-3">
        <Link href="/" className="flex items-center gap-3">
          <Mark />
          <span className="font-display text-xl font-semibold tracking-tight">Mathema</span>
          <span className="label hidden sm:inline">chronology of mathematics</span>
        </Link>
        <nav aria-label="Primary" className="flex flex-wrap items-center gap-1">
          {NAV.map((n) => {
            const active = n.href === "/" ? pathname === "/" : pathname.startsWith(n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={active ? "page" : undefined}
                className={`rounded px-3 py-1.5 font-mono text-[0.8rem] uppercase tracking-[0.08em] transition-colors ${
                  active ? "bg-panel2 text-amber" : "text-dim hover:text-chalk"
                }`}
              >
                {n.label}
                {n.href === "/today" && due > 0 && (
                  <span className="ml-1.5 rounded-full bg-amber px-1.5 py-0.5 text-[0.65rem] font-bold text-ink" data-testid="due-badge" aria-label={`${due} due`}>
                    {due}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <SearchButton />
          <div className="hidden text-right sm:block">
            <div className="label">lessons done</div>
            <div className="font-mono text-sm text-chalk" data-testid="progress-count">
              {done} / {availableIds.length}
              <span className="text-faint"> · {total} topics mapped</span>
            </div>
          </div>
          <div
            className="h-2 w-28 overflow-hidden rounded-full border border-line bg-panel"
            role="progressbar"
            aria-label="Lessons completed"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={pct}
          >
            <div className="h-full bg-amber transition-[width] duration-500" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>
    </header>
  );
}
