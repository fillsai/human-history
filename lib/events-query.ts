import type { TimelineEvent } from "./schema";

export function eventContainsYear(event: TimelineEvent, year: number): boolean {
  const end = event.end ?? event.start;
  return year >= event.start && year <= end;
}

export function eventsAtYear(
  events: TimelineEvent[],
  year: number,
): TimelineEvent[] {
  return events
    .filter((e) => eventContainsYear(e, year))
    .sort((a, b) => b.importance - a.importance || a.title.localeCompare(b.title));
}

export function nearestEvents(
  events: TimelineEvent[],
  year: number,
  limit = 6,
): TimelineEvent[] {
  const dist = (e: TimelineEvent) => {
    const end = e.end ?? e.start;
    if (year < e.start) return e.start - year;
    if (year > end) return year - end;
    return 0;
  };
  return [...events]
    .sort((a, b) => dist(a) - dist(b) || b.importance - a.importance)
    .slice(0, limit);
}

export function findContextForYear<
  T extends { start: number; end: number },
>(slices: T[], year: number): T | undefined {
  return slices.find((s) => year >= s.start && year <= s.end);
}