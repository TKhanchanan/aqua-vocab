"use client";

import BookmarkRounded from "@mui/icons-material/BookmarkRounded";
import FilterListRounded from "@mui/icons-material/FilterListRounded";
import SearchRounded from "@mui/icons-material/SearchRounded";
import ShuffleRounded from "@mui/icons-material/ShuffleRounded";
import TuneRounded from "@mui/icons-material/TuneRounded";
import {
  Alert,
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  Chip,
  CircularProgress,
  Collapse,
  FormControl,
  Grid,
  InputAdornment,
  InputLabel,
  MenuItem,
  Pagination,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { CEFRChip } from "@/components/CEFRChip";
import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import { shuffle } from "@/lib/services/text";
import { filterVocabulary } from "@/lib/services/vocabulary";
import { useAppState } from "@/lib/storage/use-app-state";
import type { CEFRLevel, VocabularySummary } from "@/lib/types/vocabulary";

const PAGE_SIZE = 30;
const levels = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;
const partsOfSpeech = ["noun", "verb", "adjective", "adverb", "preposition"];
const topics = ["ชีวิตประจำวัน", "การทำงาน", "การเดินทาง", "ร้านอาหาร"];

export function VocabularyLibrary() {
  const [items, setItems] = useState<VocabularySummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const params = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const level = params.get("level") ?? "all";
  const pos = params.get("pos") ?? "all";
  const topic = params.get("topic") ?? "all";
  const order = params.get("order") === "az" ? "az" : "random";
  const page = Math.max(1, Number(params.get("page") ?? 1));
  const [dailySeed] = useState(() => Math.floor(Date.now() / 86_400_000));
  const shuffleSeed = Number(params.get("shuffle")) || dailySeed;
  const [filtersOpen, setFiltersOpen] = useState(pos !== "all" || topic !== "all");
  const { state } = useAppState();

  useEffect(() => {
    fetch("/data/vocabulary-index.json")
      .then((response) => {
        if (!response.ok) throw new Error();
        return response.json() as Promise<VocabularySummary[]>;
      })
      .then(setItems)
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  const setParam = (name: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value === "all" || !value) next.delete(name);
    else next.set(name, value);
    if (name !== "page") next.delete("page");
    router.replace(`${pathname}?${next.toString()}`, { scroll: false });
  };

  useEffect(() => {
    const timer = window.setTimeout(() => setParam("q", query), 300);
    return () => window.clearTimeout(timer);
    // Query is intentionally the only trigger; URL changes must not restart the debounce.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  const filtered = useMemo(
    () => filterVocabulary(items, { query, level, partOfSpeech: pos, topic }),
    [items, query, level, pos, topic],
  );
  const ordered = useMemo(
    () => order === "random" ? shuffle(filtered, shuffleSeed) : filtered,
    [filtered, order, shuffleSeed],
  );
  const visible = ordered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const extraFilterCount = Number(pos !== "all") + Number(topic !== "all");
  const resetFilters = () => {
    setQuery("");
    setFiltersOpen(false);
    const next = new URLSearchParams(params);
    ["q", "level", "pos", "topic", "page"].forEach((name) => next.delete(name));
    router.replace(`${pathname}?${next.toString()}`, { scroll: false });
  };
  const setOrder = (value: "random" | "az") => {
    const next = new URLSearchParams(params);
    if (value === "random") {
      next.delete("order");
      next.set("shuffle", String(Date.now()));
    } else {
      next.set("order", "az");
      next.delete("shuffle");
    }
    next.delete("page");
    router.replace(`${pathname}?${next.toString()}`, { scroll: false });
  };

  const extraFilters = (
    <Grid container spacing={1.25}>
      <Grid size={{ xs: 12, sm: 6 }}>
        <FormControl fullWidth>
          <InputLabel>ชนิดของคำ</InputLabel>
          <Select label="ชนิดของคำ" value={pos} onChange={(event) => setParam("pos", event.target.value)}>
            <MenuItem value="all">ทุกชนิด</MenuItem>
            {partsOfSpeech.map((value) => <MenuItem value={value} key={value}>{value}</MenuItem>)}
          </Select>
        </FormControl>
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <FormControl fullWidth>
          <InputLabel>สถานการณ์</InputLabel>
          <Select label="สถานการณ์" value={topic} onChange={(event) => setParam("topic", event.target.value)}>
            <MenuItem value="all">ทุกสถานการณ์</MenuItem>
            {topics.map((value) => <MenuItem value={value} key={value}>{value}</MenuItem>)}
          </Select>
        </FormControl>
      </Grid>
    </Grid>
  );

  return (
    <Box sx={{ maxWidth: 1100, mx: "auto", p: { xs: 2.5, sm: 4, lg: 5 } }}>
      <PageHeader
        eyebrow="VOCABULARY"
        title="คลังคำศัพท์"
        description="ค้นหา 5,200 คำ ครบ A1–C2 พร้อมคำแปลไทย"
        action={<Button component={Link} href="/vocabulary/sets/ways-of-seeing" variant="outlined" startIcon={<TuneRounded />} sx={{ width: { xs: "100%", sm: "auto" } }}>ดูชุดคำศัพท์</Button>}
      />

      <Card sx={{ mb: 2 }}>
        <CardContent sx={{ p: { xs: 2, sm: 3 }, "&:last-child": { pb: { xs: 2, sm: 3 } } }}>
          <TextField
            fullWidth
            label="ค้นหาคำศัพท์หรือคำแปลไทย"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            slotProps={{ input: { startAdornment: <InputAdornment position="start"><SearchRounded /></InputAdornment> } }}
          />

          <Box sx={{ display: { xs: "block", sm: "none" }, mt: 2 }}>
            <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 1 }}>ระดับ CEFR</Typography>
            <Stack direction="row" useFlexGap spacing={0.75} sx={{ flexWrap: "wrap" }}>
              <Chip label="ทั้งหมด" size="small" color={level === "all" ? "primary" : "default"} variant={level === "all" ? "filled" : "outlined"} onClick={() => setParam("level", "all")} />
              {levels.map((value) => <Chip key={value} label={value} size="small" color={level === value ? "primary" : "default"} variant={level === value ? "filled" : "outlined"} onClick={() => setParam("level", value)} />)}
            </Stack>
            <Button
              fullWidth
              variant={extraFilterCount ? "contained" : "text"}
              startIcon={<FilterListRounded />}
              onClick={() => setFiltersOpen((open) => !open)}
              aria-expanded={filtersOpen}
              sx={{ mt: 1.5 }}
            >
              ตัวกรองเพิ่มเติม{extraFilterCount ? ` · ${extraFilterCount}` : ""}
            </Button>
            <Collapse in={filtersOpen}>
              <Box sx={{ pt: 1.5 }}>{extraFilters}</Box>
            </Collapse>
          </Box>

          <Grid container spacing={1.5} sx={{ display: { xs: "none", sm: "flex" }, mt: 2 }}>
            <Grid size={4}>
              <FormControl fullWidth>
                <InputLabel>ระดับ CEFR</InputLabel>
                <Select label="ระดับ CEFR" value={level} onChange={(event) => setParam("level", event.target.value)}>
                  <MenuItem value="all">ทุกระดับ</MenuItem>
                  {levels.map((value) => <MenuItem value={value} key={value}>{value}</MenuItem>)}
                </Select>
              </FormControl>
            </Grid>
            <Grid size={8}>{extraFilters}</Grid>
          </Grid>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={1} sx={{ justifyContent: "space-between", alignItems: { xs: "stretch", sm: "center" }, mt: 2 }}>
            <Typography sx={{ fontWeight: 800 }}>{filtered.length.toLocaleString("th-TH")} ผลลัพธ์</Typography>
            <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
              {(query || level !== "all" || extraFilterCount > 0) && <Button size="small" onClick={resetFilters}>ล้างตัวกรอง</Button>}
              {order === "random" && <Button size="small" startIcon={<ShuffleRounded />} onClick={() => setParam("shuffle", String(Date.now()))}>สุ่มใหม่</Button>}
              <FormControl size="small" sx={{ minWidth: 120, ml: "auto" }}>
                <InputLabel>ลำดับคำ</InputLabel>
                <Select label="ลำดับคำ" value={order} onChange={(event) => setOrder(event.target.value as "random" | "az")}>
                  <MenuItem value="random">สุ่มคำ</MenuItem>
                  <MenuItem value="az">A–Z</MenuItem>
                </Select>
              </FormControl>
            </Stack>
          </Stack>
        </CardContent>
      </Card>

      {loading && <Box sx={{ textAlign: "center", py: 8 }}><CircularProgress /><Typography sx={{ mt: 1 }}>กำลังเปิดคลังคำศัพท์…</Typography></Box>}
      {error && <Alert severity="error">เปิดข้อมูลคำศัพท์ไม่สำเร็จ หากออฟไลน์ ให้เปิดหน้านี้อีกครั้งหลังเชื่อมต่ออินเทอร์เน็ต</Alert>}
      {!loading && !error && !visible.length && <EmptyState title="ยังไม่พบคำที่ตรงกัน" description="ลองใช้คำสั้นลง ค้นด้วยภาษาไทย หรือล้างตัวกรองบางรายการ" href="/vocabulary" action="ล้างการค้นหา" />}

      <Grid container spacing={{ xs: 1, sm: 1.5 }}>
        {visible.map((entry) => (
          <Grid key={entry.id} size={{ xs: 12, sm: 6 }}>
            <Card>
              <CardActionArea component={Link} href={`/vocabulary/words/${entry.id}?from=${encodeURIComponent(`${pathname}?${params.toString()}`)}`}>
                <CardContent sx={{ p: { xs: 2, sm: 2.5 }, "&:last-child": { pb: { xs: 2, sm: 2.5 } } }}>
                  <Stack direction="row" sx={{ alignItems: "flex-start", justifyContent: "space-between", gap: 1 }}>
                    <Box sx={{ minWidth: 0 }}>
                      <Stack direction="row" useFlexGap spacing={0.75} sx={{ alignItems: "center", flexWrap: "wrap" }}>
                        <Typography variant="h3" lang="en">{entry.word}</Typography>
                        <CEFRChip level={entry.level as CEFRLevel} />
                        {state.savedWords.includes(entry.id) && <BookmarkRounded color="primary" fontSize="small" />}
                      </Stack>
                      <Typography color="text.secondary" sx={{ mt: 0.5 }}>{entry.thaiMeanings[0]}</Typography>
                      <Stack direction="row" useFlexGap spacing={0.5} sx={{ mt: 1, flexWrap: "wrap" }}>
                        {entry.partOfSpeech.slice(0, 2).map((part) => <Chip key={part} label={part} size="small" variant="outlined" />)}
                      </Stack>
                    </Box>
                  </Stack>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>

      {filtered.length > PAGE_SIZE && (
        <Pagination
          sx={{ mt: 3, display: "flex", justifyContent: "center" }}
          page={Math.min(page, Math.ceil(filtered.length / PAGE_SIZE))}
          count={Math.ceil(filtered.length / PAGE_SIZE)}
          onChange={(_, value) => setParam("page", String(value))}
          siblingCount={0}
          boundaryCount={1}
          size="small"
          color="primary"
        />
      )}
    </Box>
  );
}
