"use client";

import CheckRounded from "@mui/icons-material/CheckRounded";
import ReplayRounded from "@mui/icons-material/ReplayRounded";
import { Alert, Box, Button, Card, CardContent, Chip, LinearProgress, Stack, Typography } from "@mui/material";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import { WordAudioButton } from "@/components/WordAudioButton";
import { createReviewState, localDate, reviewWord, type Confidence } from "@/lib/services/srs";
import { shuffle } from "@/lib/services/text";
import { useAppState } from "@/lib/storage/use-app-state";
import type { VocabularySummary } from "@/lib/types/vocabulary";

export function ReviewSession() {
  const [words, setWords] = useState<VocabularySummary[]>([]); const [index, setIndex] = useState(0); const [revealed, setRevealed] = useState(false); const [done, setDone] = useState(false); const [ready, setReady] = useState(false); const [mistakes, setMistakes] = useState<VocabularySummary[]>([]); const answered = useRef(new Set<string>());
  const params = useSearchParams();
  const requestedWords = params.get("words") ?? ""; const mistakesOnly = params.get("mistakes") === "1"; const seed = params.get("shuffle") ?? "";
  const { state, update, hydrated } = useAppState();
  useEffect(() => {
    if (!hydrated) return;
    const requested = new Set(requestedWords.split(",").filter(Boolean));
    fetch("/data/vocabulary-index.json")
      .then((response) => response.json() as Promise<VocabularySummary[]>)
      .then((all) => {
        let candidates = all.filter((word) => (!requested.size || requested.has(word.id)) && (!state.reviews[word.id] || state.reviews[word.id].dueDate <= localDate()));
        if (mistakesOnly) candidates = candidates.filter((word) => (state.reviews[word.id]?.incorrect ?? 0) > 0);
        setWords(shuffle(candidates, Number(seed) || Date.now()).slice(0, 10));
        setIndex(0); setRevealed(false); setDone(false); setReady(true); answered.current.clear();
      })
      .catch(() => setReady(true));
  }, [hydrated, requestedWords, mistakesOnly, seed]); // eslint-disable-line react-hooks/exhaustive-deps
  const word = words[index];
  const answer = (confidence: Confidence) => {
    if (!word || answered.current.has(word.id)) return;
    answered.current.add(word.id);
    if (confidence === "again" || confidence === "hard") setMistakes((current) => current.some((item) => item.id === word.id) ? current : [...current, word]);
    update((current) => ({ ...current, reviews: { ...current.reviews, [word.id]: reviewWord(current.reviews[word.id] ?? createReviewState(), confidence) }, activeDays: current.activeDays.includes(localDate()) ? current.activeDays : [...current.activeDays, localDate()], recentWords: [word.id, ...current.recentWords.filter((id) => id !== word.id)].slice(0, 100) }));
    window.setTimeout(() => { if (index + 1 >= words.length) setDone(true); else { setIndex((value) => value + 1); setRevealed(false); } }, 250);
  };
  const retryMistakes = () => { setWords(shuffle(mistakes)); setMistakes([]); setIndex(0); setDone(false); setRevealed(false); answered.current.clear(); };
  if (ready && !word) return <Box sx={{ maxWidth: 760, mx: "auto", p: 3 }}><EmptyState title={mistakesOnly ? "ชุดนี้ยังไม่มีคำที่ตอบผิด" : "ทบทวนครบแล้ว"} description="เยี่ยมมาก ลองเรียนชุดใหม่หรือกลับมาเมื่อถึงรอบถัดไป" href="/learn" action="เรียนคำใหม่" /></Box>;
  return <Box sx={{ maxWidth: 760, mx: "auto", p: { xs: 2, sm: 3, lg: 5 } }}><PageHeader eyebrow="REVIEW" title="ทบทวนให้จำได้นาน" description="ดูคำก่อน นึกคำตอบ แล้วเลือกระดับความมั่นใจเพื่อนัดรอบถัดไป" />{done ? <Card><CardContent sx={{ textAlign: "center", p: 5 }}><CheckRounded color="success" sx={{ fontSize: 60 }} /><Typography variant="h2">จบรอบแล้ว</Typography><Typography color="text.secondary" sx={{ mt: 1 }}>ทบทวน {words.length} คำ · มี {mistakes.length} คำที่ยังต้องฝึก</Typography>{mistakes.length > 0 && <Button variant="contained" startIcon={<ReplayRounded />} onClick={retryMistakes} sx={{ mt: 3 }}>ทบทวนเฉพาะคำที่ผิด</Button>}</CardContent></Card> : word ? <><Stack direction="row" style={{ justifyContent: "space-between" }} sx={{ mb: 1 }}><Typography style={{ fontWeight: 700 }}>คำที่ {index + 1} จาก {words.length}</Typography><Chip label="SRS · local-first" size="small" /></Stack><LinearProgress value={(index / words.length) * 100} variant="determinate" sx={{ mb: 2, height: 8, borderRadius: 5 }} /><Card><CardContent sx={{ minHeight: 330, p: { xs: 3, sm: 5 }, display: "flex", flexDirection: "column", textAlign: "center", justifyContent: "center" }}><Stack direction="row" style={{ justifyContent: "center", alignItems: "center" }}><Typography variant="h1" lang="en">{word.word}</Typography><WordAudioButton text={word.word} /></Stack>{revealed ? <Box sx={{ mt: 3 }}><Typography variant="h3">{word.thaiMeanings[0]}</Typography><Typography color="text.secondary" sx={{ mt: 1 }}>{word.partOfSpeech.join(", ")} · {word.level}</Typography><Alert severity="info" sx={{ mt: 3, textAlign: "left" }}>เลือกตามที่นึกได้จริง ระบบจะจัดวันทบทวนรอบถัดไปให้</Alert></Box> : <Button size="large" variant="contained" onClick={() => setRevealed(true)} sx={{ mt: 4, alignSelf: "center" }}>ดูคำตอบ</Button>}</CardContent></Card>{revealed && <Stack direction={{ xs: "column", sm: "row" }} spacing={1} sx={{ mt: 2 }}>{(["again", "hard", "good", "easy"] as Confidence[]).map((confidence, confidenceIndex) => <Button fullWidth key={confidence} variant={confidenceIndex === 2 ? "contained" : "outlined"} color={confidence === "again" ? "error" : confidence === "hard" ? "warning" : confidence === "easy" ? "success" : "primary"} onClick={() => answer(confidence)}>{["จำไม่ได้", "ยาก", "พอได้", "ง่าย"][confidenceIndex]}</Button>)}</Stack>}</> : <Card><CardContent><Typography>กำลังเตรียมคำทบทวน…</Typography></CardContent></Card>}</Box>;
}
