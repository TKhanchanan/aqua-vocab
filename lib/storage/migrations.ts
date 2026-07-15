import { appStateSchema, defaultAppState, STORAGE_VERSION, type AppState } from "@/lib/storage/schema";

export function migrateState(input: unknown): AppState {
  if (!input || typeof input !== "object") return defaultAppState;
  const data = input as Record<string, unknown>;
  if (data.version === 1) {
    return appStateSchema.parse({ ...defaultAppState, ...data, version: STORAGE_VERSION, muted: false });
  }
  const parsed = appStateSchema.safeParse(data);
  return parsed.success ? parsed.data : defaultAppState;
}
