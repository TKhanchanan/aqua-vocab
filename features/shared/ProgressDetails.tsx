"use client";

import ArrowBackRounded from "@mui/icons-material/ArrowBackRounded";
import { Alert, Box, Button, Card, CardActionArea, CardContent, CircularProgress, Grid, Pagination, Stack, Typography } from "@mui/material";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CEFRChip } from "@/components/CEFRChip";
import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import { useAppState } from "@/lib/storage/use-app-state";
import type { CEFRLevel, VocabularySummary } from "@/lib/types/vocabulary";

export type ProgressGroup = "practiced" | "mastered" | "saved";
const PAGE_SIZE = 30;
const labels: Record<ProgressGroup, string> = { practiced: "คำที่เคยฝึก", mastered: "คำที่จำได้แล้ว", saved: "คำที่บันทึก" };

export function ProgressDetails({ group }: { group: ProgressGroup }) {
  const { state, hydrated } = useAppState();
  const [vocabulary, setVocabulary] = useState<VocabularySummary[]>([]); const [page, setPage] = useState(1); const [error, setError] = useState(false);
  useEffect(() => { fetch("/data/vocabulary-index.json").then((response) => { if (!response.ok) throw new Error(); return response.json() as Promise<VocabularySummary[]>; }).then(setVocabulary).catch(() => setError(true)); }, []);
  const ids = group === "saved" ? state.savedWords : Object.keys(state.reviews).filter((id) => group === "practiced" || state.reviews[id].mastery >= 70).sort((a, b) => (state.reviews[b].lastReviewed ?? "").localeCompare(state.reviews[a].lastReviewed ?? ""));
  const byId = new Map(vocabulary.map((word) => [word.id, word])); const words = ids.map((id) => byId.get(id)).filter((word) => word !== undefined); const pageCount = Math.ceil(words.length / PAGE_SIZE); const visible = words.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return <Box sx={{ maxWidth: 960, mx: "auto", p: { xs: 2, sm: 3, lg: 5 } }}><Button component={Link} href="/progress" startIcon={<ArrowBackRounded />} sx={{ mb: 2 }}>กลับหน้าความก้าวหน้า</Button><PageHeader eyebrow="PROGRESS DETAILS" title={labels[group]} description={`${ids.length.toLocaleString("th-TH")} คำ · แสดงหน้าละ ${PAGE_SIZE} คำ`} />{error && <Alert severity="error">เปิดข้อมูลคำศัพท์ไม่สำเร็จ กรุณาลองอีกครั้ง</Alert>}{hydrated && ids.length > 0 && !vocabulary.length && !error && <Box sx={{ textAlign: "center", py: 6 }}><CircularProgress /></Box>}{hydrated && !ids.length && <EmptyState title={`ยังไม่มี${labels[group]}`} description="รายการจะปรากฏเมื่อเริ่มฝึกหรือบันทึกคำศัพท์" href="/vocabulary" action="เปิดคลังคำศัพท์" />}<Grid container spacing={1.5}>{visible.map((word) => { const review = state.reviews[word.id]; return <Grid key={word.id} size={{ xs: 12, sm: 6 }}><Card><CardActionArea component={Link} href={`/vocabulary/words/${word.id}`}><CardContent><Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center", gap: 1 }}><Box><Typography variant="h3" lang="en">{word.word}</Typography><Typography color="text.secondary">{word.thaiMeanings[0]}</Typography>{review && <Typography variant="caption">ฝึก {review.seen} ครั้ง · จำได้ {review.mastery}%</Typography>}</Box><CEFRChip level={word.level as CEFRLevel} /></Stack></CardContent></CardActionArea></Card></Grid>; })}</Grid>{pageCount > 1 && <Pagination page={page} count={pageCount} onChange={(_, value) => { setPage(value); window.scrollTo({ top: 0, behavior: "smooth" }); }} siblingCount={0} boundaryCount={1} color="primary" sx={{ mt: 3, display: "flex", justifyContent: "center" }} />}</Box>;
}
