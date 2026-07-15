import { migrateState } from "@/lib/storage/migrations";
import { appStateSchema, type AppState } from "@/lib/storage/schema";

export function exportProgress(state: AppState) {
  return JSON.stringify({ app: "AquaVocab", exportedAt: new Date().toISOString(), data: state }, null, 2);
}

export function previewImport(value: string) {
  try {
    const input = JSON.parse(value) as unknown;
    if (!input || typeof input !== "object" || (input as { app?: unknown }).app !== "AquaVocab") return { ok: false as const, error: "ไฟล์นี้ไม่ใช่ข้อมูล AquaVocab" };
    const data = migrateState((input as { data?: unknown }).data);
    const parsed = appStateSchema.safeParse(data);
    if (!parsed.success) return { ok: false as const, error: "โครงสร้างข้อมูลไม่ถูกต้อง" };
    return { ok: true as const, data: parsed.data, summary: { savedWords: parsed.data.savedWords.length, reviews: Object.keys(parsed.data.reviews).length, drafts: Object.keys(parsed.data.drafts).length } };
  } catch {
    return { ok: false as const, error: "อ่านไฟล์ JSON ไม่ได้" };
  }
}
