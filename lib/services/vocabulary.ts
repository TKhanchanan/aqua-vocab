import type { VocabularySummary } from "@/lib/types/vocabulary";

export type VocabularyFilters = { query?: string; level?: string; partOfSpeech?: string; topic?: string };
export function filterVocabulary(items: readonly VocabularySummary[], filters: VocabularyFilters) {
  const query = filters.query?.trim().toLocaleLowerCase() ?? "";
  return items.filter((entry) => (!query || entry.normalizedWord.includes(query) || entry.thaiMeanings.some((meaning) => meaning.includes(query))) && (!filters.level || filters.level === "all" || entry.level === filters.level) && (!filters.partOfSpeech || filters.partOfSpeech === "all" || entry.partOfSpeech.includes(filters.partOfSpeech)) && (!filters.topic || filters.topic === "all" || entry.topics.includes(filters.topic)));
}

export function uniqueOptions(correct: string, distractors: readonly string[], limit = 4) {
  return [correct, ...distractors.filter((value) => value !== correct)].filter((value, index, values) => values.indexOf(value) === index).slice(0, limit);
}
