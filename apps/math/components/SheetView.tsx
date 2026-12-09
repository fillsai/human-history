import { renderInline, renderMath } from "@/lib/md";
import type { CheatSheet } from "@/lib/schema";

/** Server-rendered cheat sheet body. Used on lesson pages, sheet pages and the printable era bundles. */
export function SheetView({ sheet, compact = false, headingLevel = 3 }: { sheet: CheatSheet; compact?: boolean; headingLevel?: 2 | 3 }) {
  const H = `h${headingLevel}` as "h2" | "h3";
  const h = compact ? "label mb-1.5 mt-3" : "label mb-2 mt-5";
  return (
    <div className="sheet" data-testid="sheet">
      {sheet.formulas.length > 0 && (
        <>
          <H className={`${h} !mt-0`}>Formulas</H>
          <ul className="space-y-2.5">
            {sheet.formulas.map((f) => (
              <li key={f.name} className="grid gap-1 sm:grid-cols-[200px_1fr] sm:items-center">
                <span className="font-mono text-xs text-dim">{f.name}</span>
                <span className="overflow-x-auto" dangerouslySetInnerHTML={{ __html: renderMath(f.tex, false) }} />
                {f.note && <span className="text-sm text-faint sm:col-start-2" dangerouslySetInnerHTML={{ __html: renderInline(f.note) }} />}
              </li>
            ))}
          </ul>
        </>
      )}
      <H className={h}>Key ideas</H>
      <ul className="space-y-1.5 pl-5 text-dim" style={{ listStyle: "square" }}>
        {sheet.keyIdeas.map((k) => (
          <li key={k} dangerouslySetInnerHTML={{ __html: renderInline(k) }} />
        ))}
      </ul>
      {sheet.pitfalls.length > 0 && (
        <>
          <H className={h}>Common pitfalls</H>
          <ul className="space-y-1.5 pl-5 text-dim" style={{ listStyle: "square" }}>
            {sheet.pitfalls.map((k) => (
              <li key={k} dangerouslySetInnerHTML={{ __html: renderInline(k) }} />
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
