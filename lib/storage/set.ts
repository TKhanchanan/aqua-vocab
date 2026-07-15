import { STATE_KEY } from "@/lib/storage/get";
import { appStateSchema, type AppState } from "@/lib/storage/schema";

export type SaveResult = { ok: true } | { ok: false; reason: "unavailable" | "quota" | "invalid" };

export function setState(state: AppState, storage?: Pick<Storage, "setItem">): SaveResult {
  const parsed = appStateSchema.safeParse(state);
  if (!parsed.success) return { ok: false, reason: "invalid" };
  const target = storage ?? (typeof window !== "undefined" ? window.localStorage : undefined);
  if (!target) return { ok: false, reason: "unavailable" };
  try {
    target.setItem(STATE_KEY, JSON.stringify(parsed.data));
    return { ok: true };
  } catch {
    return { ok: false, reason: "quota" };
  }
}
