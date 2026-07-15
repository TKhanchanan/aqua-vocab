import { shuffle } from "@/lib/services/text";
import type { VocabularySummary } from "@/lib/types/vocabulary";

export type GameWord = Pick<VocabularySummary, "id" | "word" | "thaiMeanings">;

export function createGameRounds(items: readonly GameWord[], batch = 0, count = 5) {
  const candidates = items.filter((item) => item.word.length <= 24 && item.thaiMeanings[0]?.length <= 80);
  if (candidates.length < 4) return [];
  const start = (batch * count) % candidates.length;
  const targets = Array.from({ length: Math.min(count, candidates.length) }, (_, index) => candidates[(start + index) % candidates.length]);

  return targets.map((target, index) => {
    const answer = target.thaiMeanings[0];
    const options = [answer];
    for (const candidate of shuffle(candidates, batch * count + index + 1)) {
      const meaning = candidate.thaiMeanings[0];
      if (!options.includes(meaning)) options.push(meaning);
      if (options.length === 4) break;
    }
    return { word: target.word, answer, options };
  });
}

export function addGameScore(score: number, points: number, answered: boolean) {
  return answered ? Math.max(0, score) : Math.max(0, score + points);
}

export function progressPercent(current: number, total: number) {
  return total <= 0 ? 0 : Math.max(0, Math.min(100, Math.round((current / total) * 100)));
}

export function cefrProgress(levelWords: readonly string[], mastered: ReadonlySet<string>) {
  return progressPercent(levelWords.filter((id) => mastered.has(id)).length, levelWords.length);
}
