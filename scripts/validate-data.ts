import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { vocabularyEntrySchema } from "../lib/types/vocabulary";

const directory = resolve("public/data");
const files = readdirSync(directory).filter((name) => /^vocabulary-[a-c][1-2]\.json$/.test(name));
const entries: unknown[] = files.flatMap((name) => JSON.parse(readFileSync(resolve(directory, name), "utf8")) as unknown[]);
const parsed = entries.map((entry, index) => {
  const result = vocabularyEntrySchema.safeParse(entry);
  if (!result.success) throw new Error(`Invalid entry ${index}: ${result.error.message}`);
  return result.data;
});
const ids = new Set(parsed.map((entry) => entry.id));
const words = new Set(parsed.map((entry) => entry.normalizedWord));
const levels = new Set(parsed.map((entry) => entry.level));
if (parsed.length < 5000) throw new Error(`Vocabulary count ${parsed.length} is below 5,000.`);
if (ids.size !== parsed.length) throw new Error("Duplicate vocabulary ID found.");
if (words.size !== parsed.length) throw new Error("Duplicate normalized headword found.");
if (levels.size !== 6) throw new Error("Vocabulary must cover A1–C2.");
if (parsed.some((entry) => /^(word|example)-\d+$/.test(entry.word))) throw new Error("Placeholder vocabulary found.");
const metadata = JSON.parse(readFileSync(resolve(directory, "data-version.json"), "utf8")) as { vocabularySets?: number; confusingSets?: number; wordFamilySets?: number; affixSets?: number };
if ((metadata.vocabularySets ?? 0) < 120 || (metadata.confusingSets ?? 0) < 30 || (metadata.wordFamilySets ?? 0) < 30 || (metadata.affixSets ?? 0) < 20) throw new Error("Vocabulary set counts are below requirements.");
console.log(`Validated ${parsed.length} entries and ${metadata.vocabularySets} sets: ${[...levels].sort().join(", ")}; no duplicate IDs/headwords.`);
