import { ERAS } from "@/content/meta";
import type { Topic } from "@/lib/schema";

type AuditTopic = Pick<Topic, "id" | "title" | "era" | "year" | "yearNote" | "origin" | "prerequisites">;

export interface AuditReport {
  errors: string[];
  warnings: string[];
  density: { era: string; start: number; end: number; topics: number; perCentury: number }[];
}

/** Pull plausible years out of free text: "c. 250 BCE", "1637", "628 CE", "3rd century" is ignored. */
export function yearsMentioned(note: string): number[] {
  const out: number[] = [];
  // "c. 1800-1600 BCE" shares one era suffix across the range.
  const re = /(\d[\d,]*)(?:\s*[-\u2013]\s*(\d[\d,]*))?\s*(BCE|BC|CE|AD)?/g;
  for (const m of note.matchAll(re)) {
    const idx = m.index ?? 0;
    const before = note.slice(Math.max(0, idx - 5), idx);
    if (/[A-Z]{2,}\s$/.test(before)) continue; // catalogue numbers such as "BM 13901", "YBC 7289"
    const after = note.slice(idx + m[0].length, idx + m[0].length + 12);
    if (/^\s*(years|yr)/i.test(after)) continue;
    const sign = m[3] === "BCE" || m[3] === "BC" ? -1 : 1;
    const nums = [m[1], m[2]].filter(Boolean).map((p) => sign * Number(p.replace(/,/g, "")));
    for (const n of nums) if (Number.isFinite(n) && Math.abs(n) >= 40) out.push(n);
    if (nums.length === 2) out.push((nums[0] + nums[1]) / 2); // a range counts as its midpoint too
  }
  return out;
}

/**
 * Structural audit of the curriculum graph. Errors fail CI; warnings are for a human reviewer.
 *  - year inside its era, prerequisite never later than its dependent, no cycles, no missing ids
 *  - a yearNote that cites years must cite one within `tolerance` of the topic's year
 *  - collaborative or approximate origins should carry a yearNote
 */
export function auditTopics(topics: AuditTopic[], tolerance = 60): AuditReport {
  const errors: string[] = [];
  const warnings: string[] = [];
  const byId = new Map(topics.map((t) => [t.id, t]));

  for (const t of topics) {
    const era = ERAS.find((e) => e.key === t.era);
    if (!era) errors.push(`${t.id}: unknown era ${t.era}`);
    else if (t.year < era.start || t.year >= era.end) errors.push(`${t.id}: year ${t.year} outside era ${era.key} [${era.start}, ${era.end})`);
    for (const p of t.prerequisites) {
      const pre = byId.get(p);
      if (!pre) errors.push(`${t.id}: missing prerequisite ${p}`);
      else if (pre.year > t.year) errors.push(`${t.id} (${t.year}) needs ${p} (${pre.year}), which is later in time`);
    }
    if (t.yearNote) {
      const years = yearsMentioned(t.yearNote);
      if (years.length && !years.some((y) => Math.abs(y - t.year) <= tolerance)) {
        warnings.push(`${t.id}: year ${t.year} is not within ${tolerance} years of any year in its yearNote (${years.join(", ")})`);
      }
    } else if (t.origin.includes(",") || /;|\bearlier\b|\bdebated\b|\bdisputed\b/i.test(t.origin)) {
      warnings.push(`${t.id}: several credited sources ("${t.origin}") but no yearNote explaining which date is used`);
    }
  }

  // cycles
  const state = new Map<string, 0 | 1 | 2>();
  const visit = (id: string, path: string[]) => {
    if (state.get(id) === 2) return;
    if (state.get(id) === 1) {
      errors.push(`cycle: ${[...path, id].join(" -> ")}`);
      return;
    }
    state.set(id, 1);
    for (const p of byId.get(id)?.prerequisites ?? []) if (byId.has(p)) visit(p, [...path, id]);
    state.set(id, 2);
  };
  for (const t of topics) visit(t.id, []);

  const density = ERAS.map((e) => {
    const n = topics.filter((t) => t.era === e.key).length;
    return { era: e.key, start: e.start, end: e.end, topics: n, perCentury: +((n / (e.end - e.start)) * 100).toFixed(3) };
  });
  return { errors, warnings, density };
}
