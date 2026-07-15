"use client";

import AutoStoriesRounded from "@mui/icons-material/AutoStoriesRounded";
import BookmarkRounded from "@mui/icons-material/BookmarkRounded";
import LocalFireDepartmentRounded from "@mui/icons-material/LocalFireDepartmentRounded";
import { Box, Card, CardActionArea, CardContent, Grid, LinearProgress, Stack, Typography } from "@mui/material";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CEFRChip } from "@/components/CEFRChip";
import { PageHeader } from "@/components/PageHeader";
import { calculateStreak } from "@/lib/services/srs";
import { useAppState } from "@/lib/storage/use-app-state";
import type { CEFRLevel, VocabularySummary } from "@/lib/types/vocabulary";

type ProgressGroup = "practiced" | "mastered" | "saved";

export function ProgressDashboard() {
  const { state } = useAppState();
  const [vocabulary, setVocabulary] = useState<VocabularySummary[]>([]);
  const [selected, setSelected] = useState<ProgressGroup>("practiced");
  useEffect(() => { fetch("/data/vocabulary-index.json").then((response) => response.json() as Promise<VocabularySummary[]>).then(setVocabulary).catch(() => undefined); }, []);

  const masteredIds = new Set(Object.entries(state.reviews).filter(([, review]) => review.mastery >= 70).map(([id]) => id));
  const ids = selected === "saved" ? state.savedWords : selected === "mastered" ? [...masteredIds] : Object.keys(state.reviews).sort((a, b) => (state.reviews[b].lastReviewed ?? "").localeCompare(state.reviews[a].lastReviewed ?? ""));
  const words = ids.map((id) => vocabulary.find((word) => word.id === id)).filter((word) => word !== undefined);
  const stats: Array<{ id: ProgressGroup; label: string; value: number; icon: React.ReactNode }> = [
    { id: "practiced", label: "คำที่เคยฝึก", value: Object.keys(state.reviews).length, icon: <AutoStoriesRounded /> },
    { id: "mastered", label: "คำที่จำได้แล้ว", value: masteredIds.size, icon: <LocalFireDepartmentRounded /> },
    { id: "saved", label: "คำที่บันทึก", value: state.savedWords.length, icon: <BookmarkRounded /> },
  ];

  return <Box sx={{ maxWidth: 960, mx: "auto", p: { xs: 2, sm: 3, lg: 5 } }}><PageHeader eyebrow="PROGRESS" title="ความก้าวหน้าของคุณ" description={`เรียนต่อเนื่อง ${calculateStreak(state.activeDays)} วัน ข้อมูลคำนวณจากเครื่องนี้`} /><Grid container spacing={2}>{stats.map((stat) => <Grid key={stat.id} size={{ xs: 12, sm: 4 }}><Card sx={{ height: "100%", borderColor: selected === stat.id ? "primary.main" : undefined }}><CardActionArea onClick={() => setSelected(stat.id)} aria-pressed={selected === stat.id} sx={{ height: "100%" }}><CardContent><Box color={selected === stat.id ? "primary.main" : "text.primary"}>{stat.icon}</Box><Typography variant="h1" sx={{ mt: 1 }}>{stat.value}</Typography><Typography color="text.secondary">{stat.label}</Typography><Typography variant="caption" color="primary">กดดูรายละเอียด</Typography></CardContent></CardActionArea></Card></Grid>)}</Grid><Card sx={{ mt: 2 }}><CardContent><Typography variant="h3">{stats.find((stat) => stat.id === selected)?.label}</Typography>{words.length ? <Grid container spacing={1} sx={{ mt: 1 }}>{words.map((word) => { const review = state.reviews[word.id]; return <Grid key={word.id} size={{ xs: 12, sm: 6 }}><Card variant="outlined"><CardActionArea component={Link} href={`/vocabulary/words/${word.id}`}><CardContent sx={{ py: 1.5 }}><Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center" }}><Box><Typography variant="h3" lang="en">{word.word}</Typography><Typography color="text.secondary">{word.thaiMeanings[0]}</Typography>{review && <Typography variant="caption">ฝึก {review.seen} ครั้ง · จำได้ {review.mastery}%</Typography>}</Box><CEFRChip level={word.level as CEFRLevel} /></Stack></CardContent></CardActionArea></Card></Grid>; })}</Grid> : <Typography color="text.secondary" sx={{ mt: 1 }}>{ids.length ? "กำลังเปิดรายละเอียดคำศัพท์…" : "ยังไม่มีรายการในหมวดนี้ ลองฝึกหรือบันทึกคำศัพท์ก่อนนะ"}</Typography>}</CardContent></Card><Card sx={{ mt: 2 }}><CardContent><Typography variant="h3">CEFR progress</Typography>{(["A1", "A2", "B1", "B2", "C1", "C2"] as CEFRLevel[]).map((level) => { const levelWords = vocabulary.filter((word) => word.level === level); const mastered = levelWords.filter((word) => masteredIds.has(word.id)).length; const percent = levelWords.length ? Math.round((mastered / levelWords.length) * 100) : 0; return <Box key={level} sx={{ mt: 2 }}><Stack direction="row" style={{ justifyContent: "space-between" }}><Typography style={{ fontWeight: 800 }}>{level}</Typography><Typography>{mastered}/{levelWords.length || "—"} คำ · {percent}%</Typography></Stack><LinearProgress variant="determinate" value={percent} sx={{ height: 8, borderRadius: 5, mt: .75 }} /></Box>; })}</CardContent></Card></Box>;
}
