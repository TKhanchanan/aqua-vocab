"use client";

import AutoStoriesRounded from "@mui/icons-material/AutoStoriesRounded";
import BookmarkRounded from "@mui/icons-material/BookmarkRounded";
import LocalFireDepartmentRounded from "@mui/icons-material/LocalFireDepartmentRounded";
import { Box, Card, CardActionArea, CardContent, Grid, LinearProgress, Stack, Typography } from "@mui/material";
import Link from "next/link";
import { useEffect, useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { calculateStreak } from "@/lib/services/srs";
import { useAppState } from "@/lib/storage/use-app-state";
import type { CEFRLevel, VocabularySummary } from "@/lib/types/vocabulary";

export function ProgressDashboard() {
  const { state } = useAppState();
  const [vocabulary, setVocabulary] = useState<VocabularySummary[]>([]);
  useEffect(() => { fetch("/data/vocabulary-index.json").then((response) => response.json() as Promise<VocabularySummary[]>).then(setVocabulary).catch(() => undefined); }, []);
  const masteredIds = new Set(Object.entries(state.reviews).filter(([, review]) => review.mastery >= 70).map(([id]) => id));
  const stats = [
    { id: "practiced", label: "คำที่เคยฝึก", value: Object.keys(state.reviews).length, icon: <AutoStoriesRounded /> },
    { id: "mastered", label: "คำที่จำได้แล้ว", value: masteredIds.size, icon: <LocalFireDepartmentRounded /> },
    { id: "saved", label: "คำที่บันทึก", value: state.savedWords.length, icon: <BookmarkRounded /> },
  ];

  return <Box sx={{ maxWidth: 960, mx: "auto", p: { xs: 2, sm: 3, lg: 5 } }}><PageHeader eyebrow="PROGRESS" title="ความก้าวหน้าของคุณ" description={`เรียนต่อเนื่อง ${calculateStreak(state.activeDays)} วัน ข้อมูลคำนวณจากเครื่องนี้`} /><Grid container spacing={2}>{stats.map((stat) => <Grid key={stat.id} size={{ xs: 12, sm: 4 }}><Card sx={{ height: "100%" }}><CardActionArea component={Link} href={`/progress/${stat.id}`} sx={{ height: "100%" }}><CardContent><Box color="primary.main">{stat.icon}</Box><Typography variant="h1" sx={{ mt: 1 }}>{stat.value}</Typography><Typography color="text.secondary">{stat.label}</Typography><Typography variant="caption" color="primary">เปิดหน้ารายละเอียด</Typography></CardContent></CardActionArea></Card></Grid>)}</Grid><Card sx={{ mt: 2 }}><CardContent><Typography variant="h3">CEFR progress</Typography>{(["A1", "A2", "B1", "B2", "C1", "C2"] as CEFRLevel[]).map((level) => { const levelWords = vocabulary.filter((word) => word.level === level); const mastered = levelWords.filter((word) => masteredIds.has(word.id)).length; const percent = levelWords.length ? Math.round((mastered / levelWords.length) * 100) : 0; return <Box key={level} sx={{ mt: 2 }}><Stack direction="row" style={{ justifyContent: "space-between" }}><Typography style={{ fontWeight: 800 }}>{level}</Typography><Typography>{mastered}/{levelWords.length || "—"} คำ · {percent}%</Typography></Stack><LinearProgress variant="determinate" value={percent} sx={{ height: 8, borderRadius: 5, mt: .75 }} /></Box>; })}</CardContent></Card></Box>;
}
