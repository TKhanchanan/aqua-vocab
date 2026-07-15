export function normalizeText(value: string) {
  return value.normalize("NFKC").trim().toLocaleLowerCase("en").replace(/[^a-z0-9'\s]/g, "").replace(/\s+/g, " ");
}

export function answersMatch(expected: string, actual: string) {
  return normalizeText(expected) === normalizeText(actual);
}

export function shuffle<T>(items: readonly T[], seed = Date.now()) {
  const copy = [...items];
  let state = seed >>> 0;
  for (let index = copy.length - 1; index > 0; index -= 1) {
    state = (state * 1664525 + 1013904223) >>> 0;
    const swapIndex = state % (index + 1);
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
}

export function compareTranscript(expected: string, actual: string) {
  const wanted = normalizeText(expected).split(" ").filter(Boolean);
  const heard = normalizeText(actual).split(" ").filter(Boolean);
  const remaining = [...heard];
  const matched: string[] = [];
  const missing: string[] = [];
  wanted.forEach((word) => {
    const index = remaining.indexOf(word);
    if (index >= 0) {
      matched.push(word);
      remaining.splice(index, 1);
    } else missing.push(word);
  });
  return { matched, missing, extra: remaining, score: wanted.length ? Math.round((matched.length / wanted.length) * 100) : 0 };
}
