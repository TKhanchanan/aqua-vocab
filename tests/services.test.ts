import { describe, expect, it } from "vitest";
import { addGameScore, cefrProgress, createGameRounds, progressPercent } from "@/lib/services/scoring";
import { calculateStreak, createReviewState, dueCount, localDate, reviewWord } from "@/lib/services/srs";
import { answersMatch, compareTranscript, normalizeText, shuffle } from "@/lib/services/text";
import { filterVocabulary, uniqueOptions } from "@/lib/services/vocabulary";
import type { VocabularySummary } from "@/lib/types/vocabulary";

describe("learning services", () => {
  it("normalizes answers without punctuation or case", () => { expect(normalizeText("  Hello, WORLD! ")).toBe("hello world"); expect(answersMatch("I'm ready.", "I'M READY")).toBe(true); });
  it("shuffles without mutating its source", () => { const source = [1, 2, 3, 4]; const result = shuffle(source, 42); expect(source).toEqual([1, 2, 3, 4]); expect(result).toHaveLength(4); expect(new Set(result)).toEqual(new Set(source)); });
  it("compares speech transcript by matched, missing and extra words", () => { expect(compareTranscript("Please open the door.", "please open a door")).toEqual({ matched: ["please", "open", "door"], missing: ["the"], extra: ["a"], score: 75 }); });
  it("prevents duplicate quiz options", () => { expect(uniqueOptions("yes", ["no", "yes", "maybe", "no"])).toEqual(["yes", "no", "maybe"]); });
  it("guards scores and progress ranges", () => { expect(addGameScore(0, -10, false)).toBe(0); expect(addGameScore(10, 10, true)).toBe(10); expect(progressPercent(12, 10)).toBe(100); expect(cefrProgress(["a", "b"], new Set(["a"]))).toBe(50); });
  it("creates a fresh batch of game words with unique options", () => { const items = Array.from({ length: 12 }, (_, index) => ({ id: `word-${index}`, word: `word-${index}`, thaiMeanings: [`คำแปล ${index}`] })); const first = createGameRounds(items, 0); const second = createGameRounds(items, 1); expect(first).toHaveLength(5); expect(first.every((round) => new Set(round.options).size === 4)).toBe(true); expect(first.map((round) => round.word)).not.toEqual(second.map((round) => round.word)); });
});

describe("SRS and streak", () => {
  const now = new Date(2026, 6, 15, 12);
  it("calculates SM-2-style intervals and due counts", () => { const first = reviewWord(createReviewState(now), "good", now); expect(first.interval).toBe(1); expect(first.dueDate).toBe("2026-07-16"); expect(dueCount({ first }, now)).toBe(0); const failed = reviewWord(first, "again", now); expect(failed.interval).toBe(0); expect(failed.incorrect).toBe(1); expect(dueCount({ failed }, now)).toBe(1); });
  it("uses local calendar dates", () => expect(localDate(now)).toBe("2026-07-15"));
  it("keeps a streak through today or yesterday", () => { expect(calculateStreak(["2026-07-13", "2026-07-14", "2026-07-15"], now)).toBe(3); expect(calculateStreak(["2026-07-13", "2026-07-14"], now)).toBe(2); });
});

describe("vocabulary filtering", () => {
  const items: VocabularySummary[] = [{ id: "help", word: "help", normalizedWord: "help", level: "A1", partOfSpeech: ["verb"], thaiMeanings: ["ช่วยเหลือ"], topics: ["ชีวิตประจำวัน"] }, { id: "meeting", word: "meeting", normalizedWord: "meeting", level: "A2", partOfSpeech: ["noun"], thaiMeanings: ["การประชุม"], topics: ["การทำงาน"] }];
  it("filters English, Thai, level, POS and topic", () => { expect(filterVocabulary(items, { query: "ประชุม" }).map((item) => item.id)).toEqual(["meeting"]); expect(filterVocabulary(items, { level: "A1", partOfSpeech: "verb" })).toHaveLength(1); expect(filterVocabulary(items, { topic: "การทำงาน" })[0].id).toBe("meeting"); });
});
