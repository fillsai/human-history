import { isDue, type Card } from "@/lib/srs";

export interface BankProblem {
  id: string;
  topicId: string;
  level: 1 | 2 | 3;
}

export interface BankTopic {
  id: string;
  year: number;
  prerequisites: string[];
}

export interface SessionInput {
  bank: BankProblem[];
  topics: BankTopic[];
  completed: Record<string, number>;
  attempts: Record<string, { resolved: number; correct: number }>;
  cards: Record<string, Card>;
  now: number;
  maxReviews?: number;
  maxNew?: number;
  maxNewPerTopic?: number;
}

export interface Session {
  reviews: string[];
  fresh: string[];
}

/**
 * Today's mixed set: first every card that is due (most overdue first, then hardest), then a few new
 * problems from topics you have completed or unlocked, easiest level first, spread across topics in
 * chronological order.
 */
export function buildSession(i: SessionInput): Session {
  const maxReviews = i.maxReviews ?? 12;
  const maxNew = i.maxNew ?? 6;
  const perTopic = i.maxNewPerTopic ?? 3;

  const known = new Set(i.bank.map((p) => p.id));
  const reviews = Object.entries(i.cards)
    .filter(([id, c]) => known.has(id) && isDue(c, i.now))
    .sort((a, b) => a[1].due - b[1].due || a[1].ease - b[1].ease || a[0].localeCompare(b[0]))
    .slice(0, maxReviews)
    .map(([id]) => id);
  const taken = new Set(reviews);

  const fresh: string[] = [];
  const topics = [...i.topics].sort((a, b) => a.year - b.year || a.id.localeCompare(b.id));
  for (const t of topics) {
    if (fresh.length >= maxNew) break;
    const eligible = !!i.completed[t.id] || t.prerequisites.every((p) => i.completed[p]);
    if (!eligible) continue;
    const candidates = i.bank
      .filter((p) => p.topicId === t.id && !i.attempts[p.id] && !i.cards[p.id] && !taken.has(p.id))
      .sort((a, b) => a.level - b.level || a.id.localeCompare(b.id))
      .slice(0, perTopic);
    for (const p of candidates) {
      if (fresh.length >= maxNew) break;
      fresh.push(p.id);
    }
  }
  return { reviews, fresh };
}

export interface TopicMastery {
  topicId: string;
  total: number;
  attempted: number;
  mastered: number; // answered correctly on the most recent attempt
  accuracy: number | null; // lifetime correct / resolved
  resolved: number;
}

export function masteryOf(
  topicId: string,
  problemIds: string[],
  attempts: Record<string, { resolved: number; correct: number; lastCorrect?: boolean }>,
): TopicMastery {
  let attempted = 0;
  let mastered = 0;
  let resolved = 0;
  let correct = 0;
  for (const id of problemIds) {
    const a = attempts[id];
    if (!a) continue;
    attempted++;
    resolved += a.resolved;
    correct += a.correct;
    if (a.correct > 0 && a.lastCorrect !== false) mastered++;
  }
  return { topicId, total: problemIds.length, attempted, mastered, resolved, accuracy: resolved ? correct / resolved : null };
}

/** A topic is weak when at least 3 resolutions exist and accuracy is under 60%. */
export function isWeak(m: TopicMastery): boolean {
  return m.resolved >= 3 && m.accuracy !== null && m.accuracy < 0.6;
}
