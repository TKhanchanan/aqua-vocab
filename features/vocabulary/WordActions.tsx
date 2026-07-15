"use client";
import BookmarkBorderRounded from "@mui/icons-material/BookmarkBorderRounded";
import BookmarkRounded from "@mui/icons-material/BookmarkRounded";
import CheckCircleOutlineRounded from "@mui/icons-material/CheckCircleOutlineRounded";
import ReplayRounded from "@mui/icons-material/ReplayRounded";
import { Button, Stack } from "@mui/material";
import { createReviewState, reviewWord } from "@/lib/services/srs";
import { useAppState } from "@/lib/storage/use-app-state";

export function WordActions({ id }: { id: string }) {
  const { state, update } = useAppState(); const saved = state.savedWords.includes(id);
  const setConfidence = (easy: boolean) => update((current) => ({ ...current, reviews: { ...current.reviews, [id]: reviewWord(current.reviews[id] ?? createReviewState(), easy ? "easy" : "again") } }));
  return <Stack direction="row" style={{ flexWrap: "wrap" }} spacing={1}><Button variant={saved ? "contained" : "outlined"} startIcon={saved ? <BookmarkRounded /> : <BookmarkBorderRounded />} onClick={() => update({ savedWords: saved ? state.savedWords.filter((word) => word !== id) : [...state.savedWords, id] })}>{saved ? "บันทึกแล้ว" : "บันทึกคำนี้"}</Button><Button color="success" variant="outlined" startIcon={<CheckCircleOutlineRounded />} onClick={() => setConfidence(true)}>รู้แล้ว</Button><Button color="warning" variant="outlined" startIcon={<ReplayRounded />} onClick={() => setConfidence(false)}>ยังไม่แม่น</Button></Stack>;
}
