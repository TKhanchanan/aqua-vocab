import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { listeningExercises, readingLessons, scenarios, sentenceExercises, songDemos, speakingPrompts } from "@/lib/data/content";
import { vocabularyEntrySchema } from "@/lib/types/vocabulary";

describe("seed content integrity", () => {
  it("contains 5,000+ unique schema-valid words across A1-C2", () => { const files = readdirSync(resolve("public/data")).filter((name) => /^vocabulary-[a-c][1-2]\.json$/.test(name)); const entries = files.flatMap((name) => JSON.parse(readFileSync(resolve("public/data", name), "utf8")) as unknown[]).map((entry) => vocabularyEntrySchema.parse(entry)); expect(entries.length).toBeGreaterThanOrEqual(5000); expect(new Set(entries.map((entry) => entry.id)).size).toBe(entries.length); expect(new Set(entries.map((entry) => entry.level)).size).toBe(6); });
  it("ships the required learning content counts", () => { expect(scenarios).toHaveLength(18); expect(readingLessons).toHaveLength(24); expect(sentenceExercises).toHaveLength(150); expect(listeningExercises).toHaveLength(100); expect(speakingPrompts).toHaveLength(60); expect(songDemos).toHaveLength(6); });
});
