export type Confidence = "again" | "hard" | "good" | "easy";

export type ReviewState = {
  seen: number;
  correct: number;
  incorrect: number;
  mastery: number;
  easeFactor: number;
  interval: number;
  dueDate: string;
  lastReviewed?: string;
  mistakeTypes: string[];
  lastResponseMs?: number;
};

const quality = { again: 1, hard: 3, good: 4, easy: 5 } satisfies Record<Confidence, number>;

export function localDate(date = new Date()) {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function createReviewState(now = new Date()): ReviewState {
  return { seen: 0, correct: 0, incorrect: 0, mastery: 0, easeFactor: 2.5, interval: 0, dueDate: localDate(now), mistakeTypes: [] };
}

export function reviewWord(
  previous: ReviewState,
  confidence: Confidence,
  now = new Date(),
  responseMs?: number,
  mistakeType?: string,
): ReviewState {
  const q = quality[confidence];
  const correct = q >= 3;
  const easeFactor = Math.max(1.3, previous.easeFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));
  const interval = !correct ? 0 : previous.interval === 0 ? 1 : previous.interval === 1 ? 6 : Math.max(1, Math.round(previous.interval * easeFactor));
  const due = new Date(now.getFullYear(), now.getMonth(), now.getDate() + interval);
  return {
    ...previous,
    seen: previous.seen + 1,
    correct: previous.correct + Number(correct),
    incorrect: previous.incorrect + Number(!correct),
    mastery: Math.max(0, Math.min(100, previous.mastery + (confidence === "again" ? -8 : confidence === "hard" ? 4 : confidence === "good" ? 10 : 15))),
    easeFactor,
    interval,
    dueDate: localDate(due),
    lastReviewed: now.toISOString(),
    lastResponseMs: responseMs,
    mistakeTypes: mistakeType && !previous.mistakeTypes.includes(mistakeType) ? [...previous.mistakeTypes, mistakeType] : previous.mistakeTypes,
  };
}

export function dueCount(reviews: Record<string, ReviewState>, now = new Date()) {
  const today = localDate(now);
  return Object.values(reviews).filter((review) => review.dueDate <= today).length;
}

export function calculateStreak(activeDays: readonly string[], now = new Date()) {
  const unique = new Set(activeDays);
  const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (!unique.has(localDate(cursor))) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (unique.has(localDate(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}
