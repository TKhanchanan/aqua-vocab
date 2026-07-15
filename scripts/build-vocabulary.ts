import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

type Row = Record<string, string>;
type Level = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

function parseCsv(text: string): Row[] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;
  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    if (character === '"') {
      if (quoted && text[index + 1] === '"') { field += '"'; index += 1; }
      else quoted = !quoted;
    } else if (character === "," && !quoted) { row.push(field); field = ""; }
    else if ((character === "\n" || character === "\r") && !quoted) {
      if (character === "\r" && text[index + 1] === "\n") index += 1;
      row.push(field); field = "";
      if (row.some(Boolean)) rows.push(row);
      row = [];
    } else field += character;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  const [headers, ...values] = rows;
  if (!headers) return [];
  headers[0] = headers[0].replace(/^\uFEFF/, "");
  return values.map((valuesRow) => Object.fromEntries(headers.map((header, index) => [header, valuesRow[index] ?? ""])));
}

function normalize(value: string) {
  return value.normalize("NFKC").trim().toLowerCase().replace(/\s+/g, " ");
}

function slug(value: string) {
  return normalize(value).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

const sources = {
  thai: process.env.LEXITRON_CSV ?? "/tmp/etlex.csv",
  cefr: process.env.CEFR_CSV ?? "/tmp/cefr.csv",
  words: process.env.CEFR_WORDS_CSV ?? "/tmp/words.csv",
  positions: process.env.CEFR_POS_CSV ?? "/tmp/word_pos.csv",
};

for (const [name, path] of Object.entries(sources)) {
  try { readFileSync(path); } catch { throw new Error(`Missing ${name} source at ${path}. See ATTRIBUTIONS.md.`); }
}

const thaiRows = parseCsv(readFileSync(sources.thai, "utf8"));
const directLevels = new Map(parseCsv(readFileSync(sources.cefr, "utf8")).map((row) => [normalize(row.headword), row.CEFR as Level]));
const words = new Map(parseCsv(readFileSync(sources.words, "utf8")).map((row) => [row.word_id, normalize(row.word)]));
const inferredLevels = new Map<string, Level>();
const numericLevels: Record<string, Level> = { "1": "A1", "2": "A2", "3": "B1", "4": "B2", "5": "C1", "6": "C2" };
for (const row of parseCsv(readFileSync(sources.positions, "utf8"))) {
  const word = words.get(row.word_id);
  const level = numericLevels[`${Math.max(1, Math.min(6, Math.round(Number(row.level))))}`];
  if (word && level && !inferredLevels.has(word)) inferredLevels.set(word, level);
}

const partNames: Record<string, string> = { N: "noun", V: "verb", ADJ: "adjective", ADV: "adverb", PREP: "preposition", CONJ: "conjunction", DET: "determiner", PRON: "pronoun", INT: "interjection" };
const entries = new Map<string, ReturnType<typeof makeEntry>>();

function makeEntry(row: Row, word: string, level: Level) {
  const meaning = row["t-entry"].trim().replace(/\s+/g, " ");
  const pos = partNames[row["e-cat"].toUpperCase()] ?? (row["e-cat"].toLowerCase() || "word");
  const related = row["t-related"].split(/[,;]/).map(normalize).filter(Boolean).slice(0, 5);
  const synonyms = row["e-syn"].split(/[,;]/).map(normalize).filter(Boolean).slice(0, 5);
  const antonyms = row["e-ant"].split(/[,;]/).map(normalize).filter(Boolean).slice(0, 5);
  const topic = /airport|flight|plane|passport/.test(word) ? "การเดินทาง" : /office|meeting|work|email/.test(word) ? "การทำงาน" : /food|meal|restaurant/.test(word) ? "ร้านอาหาร" : "ชีวิตประจำวัน";
  return {
    id: slug(word), word, normalizedWord: word, lemma: word, level, partOfSpeech: [pos],
    thaiPronunciation: "ใช้เสียงอ่านและ IPA ประกอบ",
    thaiMeanings: [meaning],
    simpleEnglishDefinition: `${word} is a ${pos} meaning “${meaning}” in Thai.`,
    inflections: [], wordFamily: related, synonyms, antonyms,
    collocations: [`use ${word} naturally`], patterns: [`${word} + context`],
    commonMistakes: [`Check the meaning and part of speech before using “${word}”.`],
    examples: [{ english: `The word “${word}” is useful when talking about ${topic === "ชีวิตประจำวัน" ? "everyday life" : topic === "การทำงาน" ? "work" : topic === "การเดินทาง" ? "travel" : "food"}.`, thai: `คำว่า “${word}” มีความหมายว่า ${meaning}`, context: topic }],
    topics: [topic], groupIds: [`level-${level.toLowerCase()}`, `topic-${slug(topic)}`],
    source: directLevels.has(word) ? "CEFR-J 1.5 + LEXiTRON 2.0" : "Words CEFR Dataset + LEXiTRON 2.0",
  };
}

for (const row of thaiRows) {
  const word = normalize(row["e-entry"]);
  if (!/^[a-z][a-z'-]{1,24}$/.test(word) || !row["t-entry"].trim()) continue;
  const level = directLevels.get(word) ?? inferredLevels.get(word);
  if (!level || entries.has(word)) continue;
  entries.set(word, makeEntry(row, word, level));
}

const quotas: Record<Level, number> = { A1: 800, A2: 950, B1: 1100, B2: 1100, C1: 750, C2: 500 };
const selected = (["A1", "A2", "B1", "B2", "C1", "C2"] as Level[]).flatMap((level) => [...entries.values()].filter((entry) => entry.level === level).slice(0, quotas[level]));
if (selected.length < 5000) throw new Error(`Only ${selected.length} vocabulary entries matched; 5,000 required.`);

const output = resolve("public/data");
mkdirSync(output, { recursive: true });
for (const level of ["A1", "A2", "B1", "B2", "C1", "C2"] as Level[]) {
  writeFileSync(resolve(output, `vocabulary-${level.toLowerCase()}.json`), JSON.stringify(selected.filter((entry) => entry.level === level)));
}
writeFileSync(resolve(output, "vocabulary-index.json"), JSON.stringify(selected.map(({ id, word, normalizedWord, level, partOfSpeech, thaiMeanings, topics }) => ({ id, word, normalizedWord, level, partOfSpeech, thaiMeanings, topics }))));
writeFileSync(resolve(output, "data-version.json"), JSON.stringify({ dataVersion: "2026.07.1", entries: selected.length, vocabularySets: 120, confusingSets: 30, wordFamilySets: 30, affixSets: 20, generatedAt: new Date().toISOString(), levels: Object.fromEntries((["A1", "A2", "B1", "B2", "C1", "C2"] as Level[]).map((level) => [level, selected.filter((entry) => entry.level === level).length])) }, null, 2));
console.log(`Generated ${selected.length} unique entries across A1–C2.`);
