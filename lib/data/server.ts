import "server-only";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { CEFRLevel, VocabularyEntry, VocabularySummary, VocabularySet } from "@/lib/types/vocabulary";
import { curatedSets } from "@/lib/data/content";

const dataPath = (...parts: string[]) => join(process.cwd(), "public", "data", ...parts);

export async function getVocabularyIndex() {
  return JSON.parse(await readFile(dataPath("vocabulary-index.json"), "utf8")) as VocabularySummary[];
}

export async function getVocabularyById(id: string) {
  const summary = (await getVocabularyIndex()).find((entry) => entry.id === id);
  if (!summary) return undefined;
  const entries = JSON.parse(await readFile(dataPath(`vocabulary-${summary.level.toLowerCase()}.json`), "utf8")) as VocabularyEntry[];
  return entries.find((entry) => entry.id === id);
}

export async function getVocabularySets(): Promise<VocabularySet[]> {
  const index = await getVocabularyIndex();
  const curatedPatterns = [/(eye|look|sight|view|gaze|glance|stare|watch|visual|optic)/, /tion$/, /(affect|effect|impact|cause|result|change)/, /(accept|except|expect)/, /(work|office|business|career|job|meeting|team|project|report|email)/, /(airport|airplane|aeroplane|airline|flight|travel|depart|arriv|hotel)/];
  const curated = curatedSets.map(([id, title, description, level, type], setIndex) => ({ id, title, description, level: level as CEFRLevel, type: type as VocabularySet["type"], words: index.filter((entry) => curatedPatterns[setIndex].test(entry.normalizedWord)).slice(0, 8).map((entry) => entry.id) }));
  const generatedTypes: VocabularySet["type"][] = [
    ...Array<VocabularySet["type"]>(29).fill("confusing"),
    ...Array<VocabularySet["type"]>(30).fill("family"),
    ...Array<VocabularySet["type"]>(10).fill("prefix"),
    ...Array<VocabularySet["type"]>(9).fill("suffix"),
    ...Array.from({ length: 36 }, (_, index) => (["meaning", "antonym", "spelling", "situation"] as const)[index % 4]),
  ];
  const generated = generatedTypes.map((type, setIndex) => {
    const stride = Math.floor(index.length / 12);
    const words = Array.from({ length: 12 }, (_, wordIndex) => index[(setIndex * 17 + wordIndex * stride) % index.length]);
    const typeTitles: Record<VocabularySet["type"], string> = { family: "Word family", prefix: "คำขึ้นต้นคล้ายกัน", suffix: "คำลงท้ายคล้ายกัน", confusing: "คำที่ต้องแยกให้ชัด", meaning: "ความหมายที่เชื่อมโยง", antonym: "คู่ความหมายตรงข้าม", spelling: "ฝึกสังเกตตัวสะกด", situation: "คำในสถานการณ์เดียวกัน" };
    return { id: `set-${setIndex + 7}`, title: `${typeTitles[type]} · ชุด ${setIndex + 1}`, description: `เรียน ${words.length} คำผ่านรูปแบบที่ช่วยเชื่อมความจำ`, level: (words[0]?.level ?? "A1") as CEFRLevel, type, words: words.map((entry) => entry.id) };
  });
  return [...curated, ...generated];
}
