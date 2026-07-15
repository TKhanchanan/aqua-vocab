import { z } from "zod";

export const cefrLevels = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;
export type CEFRLevel = (typeof cefrLevels)[number];

export const vocabularyEntrySchema = z.object({
  id: z.string().min(1),
  word: z.string().min(1),
  normalizedWord: z.string().min(1),
  lemma: z.string().min(1),
  level: z.enum(cefrLevels),
  partOfSpeech: z.array(z.string()).min(1),
  ipaUK: z.string().optional(),
  ipaUS: z.string().optional(),
  thaiPronunciation: z.string().min(1),
  thaiMeanings: z.array(z.string().min(1)).min(1),
  simpleEnglishDefinition: z.string().min(1),
  inflections: z.array(z.string()),
  wordFamily: z.array(z.string()),
  synonyms: z.array(z.string()),
  antonyms: z.array(z.string()),
  collocations: z.array(z.string()),
  patterns: z.array(z.string()),
  commonMistakes: z.array(z.string()),
  examples: z.array(z.object({ english: z.string().min(1), thai: z.string().min(1), context: z.string().min(1) })).min(1),
  topics: z.array(z.string()),
  groupIds: z.array(z.string()),
  source: z.string().min(1),
});

export type VocabularyEntry = z.infer<typeof vocabularyEntrySchema>;

export type VocabularySummary = Pick<
  VocabularyEntry,
  "id" | "word" | "normalizedWord" | "level" | "partOfSpeech" | "thaiMeanings" | "topics"
>;

export type VocabularySet = {
  id: string;
  title: string;
  description: string;
  level: CEFRLevel;
  type: "meaning" | "antonym" | "family" | "prefix" | "suffix" | "confusing" | "spelling" | "situation";
  words: string[];
};
