export function addGameScore(score: number, points: number, answered: boolean) {
  return answered ? Math.max(0, score) : Math.max(0, score + points);
}

export function progressPercent(current: number, total: number) {
  return total <= 0 ? 0 : Math.max(0, Math.min(100, Math.round((current / total) * 100)));
}

export function cefrProgress(levelWords: readonly string[], mastered: ReadonlySet<string>) {
  return progressPercent(levelWords.filter((id) => mastered.has(id)).length, levelWords.length);
}
