"use client";

import { useCallback, useEffect, useState } from "react";
import { getState, STATE_KEY } from "@/lib/storage/get";
import { setState } from "@/lib/storage/set";
import { defaultAppState, type AppState } from "@/lib/storage/schema";

export function useAppState() {
  const [state, setLocalState] = useState<AppState>(defaultAppState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = getState();
    queueMicrotask(() => { setLocalState(stored); setHydrated(true); });
    const sync = (event: StorageEvent) => {
      if (event.key === STATE_KEY) setLocalState(getState());
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  const update = useCallback((change: Partial<AppState> | ((current: AppState) => AppState)) => {
    setLocalState((current) => {
      const next = typeof change === "function" ? change(current) : { ...current, ...change };
      setState(next);
      return next;
    });
  }, []);

  return { state, update, hydrated };
}
