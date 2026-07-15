"use client";
import BookmarkBorderRounded from "@mui/icons-material/BookmarkBorderRounded";
import BookmarkRounded from "@mui/icons-material/BookmarkRounded";
import CheckCircleOutlineRounded from "@mui/icons-material/CheckCircleOutlineRounded";
import ReplayRounded from "@mui/icons-material/ReplayRounded";
import { Button, Stack } from "@mui/material";
import { createReviewState, localDate, reviewWord } from "@/lib/services/srs";
import { useAppState } from "@/lib/storage/use-app-state";

export function WordActions({ id }: { id: string }) {
  const { state, update } = useAppState(); const saved = state.savedWords.includes(id);
  const confidence = state.reviews[id]?.lastReviewed ? state.reviews[id].interval > 0 ? "known" : "learning" : undefined;
  const setConfidence = (easy: boolean) => update((current) => ({ ...current, reviews: { ...current.reviews, [id]: reviewWord(current.reviews[id] ?? createReviewState(), easy ? "easy" : "again") }, activeDays: current.activeDays.includes(localDate()) ? current.activeDays : [...current.activeDays, localDate()], recentWords: [id, ...current.recentWords.filter((word) => word !== id)].slice(0, 100) }));
  return <Stack direction="row" style={{ flexWrap: "wrap" }} spacing={1}><Button variant={saved ? "contained" : "outlined"} startIcon={saved ? <BookmarkRounded /> : <BookmarkBorderRounded />} onClick={() => update({ savedWords: saved ? state.savedWords.filter((word) => word !== id) : [...state.savedWords, id] })}>{saved ? "บันทึกแล้ว" : "บันทึกคำนี้"}</Button><Button color="success" variant={confidence === "known" ? "contained" : "outlined"} startIcon={<CheckCircleOutlineRounded />} onClick={() => setConfidence(true)}>รู้แล้ว</Button><Button color="warning" variant={confidence === "learning" ? "contained" : "outlined"} startIcon={<ReplayRounded />} onClick={() => setConfidence(false)}>ยังไม่แม่น</Button></Stack>;
}
