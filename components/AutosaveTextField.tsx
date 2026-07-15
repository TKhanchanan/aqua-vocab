"use client";
import { TextField, type TextFieldProps } from "@mui/material";
import { useEffect, useState } from "react";
import { useAppState } from "@/lib/storage/use-app-state";

export function AutosaveTextField({ draftKey, ...props }: { draftKey: string } & Omit<TextFieldProps, "value" | "onChange">) {
  const { state, update, hydrated } = useAppState(); const [value, setValue] = useState("");
  useEffect(() => { if (hydrated) queueMicrotask(() => setValue(state.drafts[draftKey] ?? "")); }, [hydrated, draftKey]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (!hydrated) return; const timer = window.setTimeout(() => update((current) => ({ ...current, drafts: { ...current.drafts, [draftKey]: value } })), 400); return () => window.clearTimeout(timer); }, [value, hydrated, draftKey, update]);
  return <TextField {...props} value={value} onChange={(event) => setValue(event.target.value)} />;
}
