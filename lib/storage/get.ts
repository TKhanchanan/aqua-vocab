import { migrateState } from "@/lib/storage/migrations";
import { APP_PREFIX, defaultAppState, type AppState } from "@/lib/storage/schema";

export const STATE_KEY = `${APP_PREFIX}state`;

export function getState(storage?: Pick<Storage, "getItem">): AppState {
  const target = storage ?? (typeof window !== "undefined" ? window.localStorage : undefined);
  if (!target) return defaultAppState;
  try {
    const raw = target.getItem(STATE_KEY);
    return raw ? migrateState(JSON.parse(raw) as unknown) : defaultAppState;
  } catch {
    return defaultAppState;
  }
}
