/**
 * Spaced repetition: the SM-2 algorithm (Piotr Wozniak, 1987), applied to practice problems.
 * Quality q is 0..5; q >= 3 counts as a successful recall. Intervals are in whole local days.
 */

export interface Card {
  ease: number; // easiness factor, never below 1.3
  interval: number; // days until the next review
  reps: number; // consecutive successful reviews
  lapses: number; // times forgotten
  due: number; // epoch ms (start of the local due day)
  last: number; // epoch ms of last review
}

export const MIN_EASE = 1.3;
export const START_EASE = 2.5;

export interface Outcome {
  /** Resolved correctly (as opposed to giving up and revealing the solution). */
  correct: boolean;
  /** Number of wrong submissions before resolution. */
  wrongTries: number;
  /** Hints revealed. */
  hints: number;
  /** Worked solution was revealed before a correct answer. */
  revealed: boolean;
}

/** Map what happened in a problem to an SM-2 quality 0..5. */
export function qualityOf(o: Outcome): 0 | 1 | 2 | 3 | 4 | 5 {
  if (!o.correct) return o.wrongTries > 0 ? 1 : 0;
  if (o.revealed) return 2;
  if (o.wrongTries === 0 && o.hints === 0) return 5;
  if (o.wrongTries <= 1 && o.hints <= 1) return 4;
  return 3;
}

export function startOfDay(ts: number): number {
  const d = new Date(ts);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

export function addDays(ts: number, days: number): number {
  const d = new Date(ts);
  d.setDate(d.getDate() + days);
  return d.getTime();
}

export function newCard(now: number): Card {
  return { ease: START_EASE, interval: 0, reps: 0, lapses: 0, due: startOfDay(now), last: now };
}

/** Apply one review with quality q (0..5) at time `now`; returns a new card. */
export function review(card: Card | undefined, q: number, now: number): Card {
  if (q < 0 || q > 5) throw new RangeError("quality must be 0..5");
  const c = card ?? newCard(now);
  let { interval, reps, lapses } = c;
  if (q >= 3) {
    interval = reps === 0 ? 1 : reps === 1 ? 6 : Math.round(c.interval * c.ease);
    reps += 1;
  } else {
    reps = 0;
    interval = 1;
    lapses += 1;
  }
  const ease = Math.max(MIN_EASE, c.ease + 0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  return { ease: round2(ease), interval, reps, lapses, last: now, due: addDays(startOfDay(now), interval) };
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

/** A card is due if its due day is today or earlier. */
export function isDue(card: Card, now: number): boolean {
  return card.due < addDays(startOfDay(now), 1);
}

export function dayKey(ts: number): string {
  const d = new Date(ts);
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

export interface DayActivity {
  answered: number;
  correct: number;
}

/** Consecutive days with at least one resolved problem, ending today (or yesterday if today is still empty). */
export function computeStreak(activity: Record<string, DayActivity>, now: number): number {
  let day = startOfDay(now);
  if (!activity[dayKey(day)]?.answered) day = addDays(day, -1);
  let n = 0;
  while (activity[dayKey(day)]?.answered) {
    n++;
    day = addDays(day, -1);
  }
  return n;
}
