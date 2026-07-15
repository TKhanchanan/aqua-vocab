import { Chip } from "@mui/material";
import type { CEFRLevel } from "@/lib/types/vocabulary";

const colors: Record<CEFRLevel, string> = { A1: "#2E7D5B", A2: "#087F8C", B1: "#2874A6", B2: "#5B5BB2", C1: "#915AA6", C2: "#A35B20" };
export function CEFRChip({ level }: { level: CEFRLevel }) { return <Chip label={level} size="small" sx={{ bgcolor: colors[level], color: "white" }} />; }
