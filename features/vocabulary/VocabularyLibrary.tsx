"use client";

import BookmarkRounded from "@mui/icons-material/BookmarkRounded";
import SearchRounded from "@mui/icons-material/SearchRounded";
import TuneRounded from "@mui/icons-material/TuneRounded";
import { Alert, Box, Button, Card, CardActionArea, CardContent, Chip, CircularProgress, FormControl, Grid, InputAdornment, InputLabel, MenuItem, Pagination, Select, Stack, TextField, Typography } from "@mui/material";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { CEFRChip } from "@/components/CEFRChip";
import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import { useAppState } from "@/lib/storage/use-app-state";
import type { CEFRLevel, VocabularySummary } from "@/lib/types/vocabulary";
import { filterVocabulary } from "@/lib/services/vocabulary";

const PAGE_SIZE = 30;
export function VocabularyLibrary() {
  const [items, setItems] = useState<VocabularySummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const params = useSearchParams(); const pathname = usePathname(); const router = useRouter();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const level = params.get("level") ?? "all";
  const pos = params.get("pos") ?? "all";
  const topic = params.get("topic") ?? "all";
  const page = Math.max(1, Number(params.get("page") ?? 1));
  const { state } = useAppState();

  useEffect(() => { fetch("/data/vocabulary-index.json").then((response) => { if (!response.ok) throw new Error(); return response.json() as Promise<VocabularySummary[]>; }).then(setItems).catch(() => setError(true)).finally(() => setLoading(false)); }, []);
  const setParam = (name: string, value: string) => { const next = new URLSearchParams(params); if (value === "all" || !value) next.delete(name); else next.set(name, value); if (name !== "page") next.delete("page"); router.replace(`${pathname}?${next.toString()}`, { scroll: false }); };
  useEffect(() => { const timer = window.setTimeout(() => setParam("q", query), 300); return () => window.clearTimeout(timer); /* query is intentionally the only trigger */ }, [query]); // eslint-disable-line react-hooks/exhaustive-deps

  const filtered = useMemo(() => filterVocabulary(items, { query, level, partOfSpeech: pos, topic }), [items, query, level, pos, topic]);
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return <Box sx={{ maxWidth: 1100, mx: "auto", p: { xs: 2, sm: 3, lg: 5 } }}><PageHeader eyebrow="VOCABULARY" title="คลังคำศัพท์" description="ค้นหา 5,200 คำจากระดับ A1–C2 พร้อมคำแปลไทย และเก็บตัวกรองไว้ใน URL" action={<Button component={Link} href="/vocabulary/sets/ways-of-seeing" variant="outlined" startIcon={<TuneRounded />}>ดูชุดคำ</Button>} />
    <Card sx={{ mb: 3 }}><CardContent><TextField fullWidth label="ค้นหาคำศัพท์หรือคำแปลไทย" value={query} onChange={(event) => setQuery(event.target.value)} slotProps={{ input: { startAdornment: <InputAdornment position="start"><SearchRounded /></InputAdornment> } }} /><Grid container spacing={1.5} sx={{ mt: .5 }}><Grid size={{ xs: 12, sm: 4 }}><FormControl fullWidth><InputLabel>ระดับ CEFR</InputLabel><Select label="ระดับ CEFR" value={level} onChange={(event) => setParam("level", event.target.value)}><MenuItem value="all">ทุกระดับ</MenuItem>{["A1", "A2", "B1", "B2", "C1", "C2"].map((value) => <MenuItem value={value} key={value}>{value}</MenuItem>)}</Select></FormControl></Grid><Grid size={{ xs: 12, sm: 4 }}><FormControl fullWidth><InputLabel>ชนิดของคำ</InputLabel><Select label="ชนิดของคำ" value={pos} onChange={(event) => setParam("pos", event.target.value)}><MenuItem value="all">ทุกชนิด</MenuItem>{["noun", "verb", "adjective", "adverb", "preposition"].map((value) => <MenuItem value={value} key={value}>{value}</MenuItem>)}</Select></FormControl></Grid><Grid size={{ xs: 12, sm: 4 }}><FormControl fullWidth><InputLabel>สถานการณ์</InputLabel><Select label="สถานการณ์" value={topic} onChange={(event) => setParam("topic", event.target.value)}><MenuItem value="all">ทุกสถานการณ์</MenuItem>{["ชีวิตประจำวัน", "การทำงาน", "การเดินทาง", "ร้านอาหาร"].map((value) => <MenuItem value={value} key={value}>{value}</MenuItem>)}</Select></FormControl></Grid></Grid><Stack direction="row" style={{ justifyContent: "space-between", alignItems: "center" }} sx={{ mt: 2 }}><Typography style={{ fontWeight: 800 }}>{filtered.toLocaleString("th-TH")} ผลลัพธ์</Typography><Button onClick={() => { setQuery(""); router.replace(pathname); }}>ล้างตัวกรอง</Button></Stack></CardContent></Card>
    {loading && <Box sx={{ textAlign: "center", py: 8 }}><CircularProgress /><Typography sx={{ mt: 1 }}>กำลังเปิดคลังคำศัพท์…</Typography></Box>}{error && <Alert severity="error">เปิดข้อมูลคำศัพท์ไม่สำเร็จ หากออฟไลน์ ให้เปิดหน้านี้อีกครั้งหลังเชื่อมต่ออินเทอร์เน็ต</Alert>}{!loading && !error && !visible.length && <EmptyState title="ยังไม่พบคำที่ตรงกัน" description="ลองใช้คำสั้นลง ค้นด้วยภาษาไทย หรือล้างตัวกรองบางรายการ" href="/vocabulary" action="ล้างการค้นหา" />}
    <Grid container spacing={1.5}>{visible.map((entry) => <Grid key={entry.id} size={{ xs: 12, sm: 6 }}><Card><CardActionArea component={Link} href={`/vocabulary/words/${entry.id}?from=${encodeURIComponent(`${pathname}?${params.toString()}`)}`}><CardContent><Stack direction="row" style={{ alignItems: "center", justifyContent: "space-between" }}><Box><Stack direction="row" style={{ alignItems: "center" }} spacing={1}><Typography variant="h3" lang="en">{entry.word}</Typography><CEFRChip level={entry.level as CEFRLevel} />{state.savedWords.includes(entry.id) && <BookmarkRounded color="primary" fontSize="small" />}</Stack><Typography color="text.secondary" sx={{ mt: .5 }}>{entry.thaiMeanings[0]}</Typography><Stack direction="row" spacing={.75} sx={{ mt: 1 }}>{entry.partOfSpeech.slice(0, 2).map((part) => <Chip key={part} label={part} size="small" variant="outlined" />)}</Stack></Box></Stack></CardContent></CardActionArea></Card></Grid>)}</Grid>
    {filtered.length > PAGE_SIZE && <Pagination sx={{ mt: 3, display: "flex", justifyContent: "center" }} page={Math.min(page, Math.ceil(filtered.length / PAGE_SIZE))} count={Math.ceil(filtered.length / PAGE_SIZE)} onChange={(_, value) => setParam("page", String(value))} color="primary" />}
  </Box>;
}
