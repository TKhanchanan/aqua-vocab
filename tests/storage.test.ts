import { describe, expect, it } from "vitest";
import { exportProgress, previewImport } from "@/lib/storage/export";
import { getState, STATE_KEY } from "@/lib/storage/get";
import { migrateState } from "@/lib/storage/migrations";
import { defaultAppState } from "@/lib/storage/schema";
import { setState } from "@/lib/storage/set";

describe("local storage", () => {
  it("falls back safely when JSON is corrupt", () => { localStorage.setItem(STATE_KEY, "{bad"); expect(getState()).toEqual(defaultAppState); });
  it("migrates version one without losing progress", () => { const migrated = migrateState({ ...defaultAppState, version: 1, savedWords: ["help"] }); expect(migrated.version).toBe(2); expect(migrated.savedWords).toEqual(["help"]); });
  it("validates before saving", () => { expect(setState(defaultAppState)).toEqual({ ok: true }); expect(getState()).toEqual(defaultAppState); });
  it("exports, previews and rejects the wrong file", () => { const exported = exportProgress({ ...defaultAppState, savedWords: ["help"] }); const preview = previewImport(exported); expect(preview.ok && preview.summary.savedWords).toBe(1); expect(previewImport('{"app":"Other"}')).toEqual({ ok: false, error: "ไฟล์นี้ไม่ใช่ข้อมูล AquaVocab" }); });
});
