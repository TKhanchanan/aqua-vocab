"use client";
import CheckCircleRounded from "@mui/icons-material/CheckCircleRounded";
import PauseRounded from "@mui/icons-material/PauseRounded";
import PlayArrowRounded from "@mui/icons-material/PlayArrowRounded";
import { Alert, Box, Button, Card, CardContent, FormControlLabel, LinearProgress, Stack, Switch, Typography } from "@mui/material";
import { useMemo, useRef, useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { addGameScore, progressPercent } from "@/lib/services/scoring";
import { shuffle } from "@/lib/services/text";

const rounds = [
  { word: "arrive", answer: "มาถึง", options: ["มาถึง", "ออกเดินทาง", "หลงทาง", "รอคอย"] },
  { word: "quiet", answer: "เงียบ", options: ["รวดเร็ว", "เงียบ", "กว้าง", "อบอุ่น"] },
  { word: "helpful", answer: "เป็นประโยชน์", options: ["เป็นทางการ", "เป็นประโยชน์", "เป็นส่วนตัว", "เป็นไปไม่ได้"] },
  { word: "schedule", answer: "ตารางเวลา", options: ["จุดหมาย", "สัมภาระ", "ตารางเวลา", "ใบเสร็จ"] },
  { word: "confirm", answer: "ยืนยัน", options: ["ยกเลิก", "อธิบาย", "ยืนยัน", "เปรียบเทียบ"] },
];

export function GameBoard({ title }: { title: string }) {
  const [index, setIndex] = useState(0); const [score, setScore] = useState(0); const [answer, setAnswer] = useState<string>(); const [paused, setPaused] = useState(false); const [untimed, setUntimed] = useState(true); const answered = useRef(new Set<number>()); const round = rounds[index] ?? rounds[rounds.length - 1]; const options = useMemo(() => shuffle(round.options, index + 42), [round, index]);
  const choose = (value: string) => { if (answered.current.has(index) || paused) return; answered.current.add(index); setAnswer(value); setScore((current) => addGameScore(current, value === round.answer ? 10 : 0, false)); };
  const next = () => { setAnswer(undefined); setIndex((value) => value + 1); };
  const reset = () => { setIndex(0); setScore(0); setAnswer(undefined); answered.current.clear(); };
  if (index >= rounds.length) return <Box sx={{ maxWidth: 760, mx: "auto", p: 3 }}><Card><CardContent sx={{ p: 5, textAlign: "center" }}><CheckCircleRounded color="success" sx={{ fontSize: 62 }} /><Typography variant="h2">จบเกมแล้ว</Typography><Typography variant="h1" color="primary" sx={{ my: 2 }}>{score} คะแนน</Typography><Typography color="text.secondary">คะแนนไม่ติดลบ และบันทึกคำตอบเพียงครั้งเดียวต่อข้อ</Typography><Button variant="contained" onClick={reset} sx={{ mt: 3 }}>เล่นอีกครั้ง</Button></CardContent></Card></Box>;
  return <Box sx={{ maxWidth: 760, mx: "auto", p: { xs: 2, sm: 3, lg: 5 } }}><PageHeader eyebrow="VOCABULARY GAME" title={title} description="เล่นแบบไม่จับเวลาระหว่างเดินทาง หรือเปิดเวลาเมื่อพร้อม" /><Stack direction="row" style={{ justifyContent: "space-between", alignItems: "center" }} sx={{ mb: 1 }}><Typography style={{ fontWeight: 800 }}>ข้อ {index + 1}/{rounds.length} · {score} คะแนน</Typography><Stack direction="row" style={{ alignItems: "center" }}><FormControlLabel control={<Switch checked={untimed} onChange={(event) => setUntimed(event.target.checked)} />} label="ไม่จับเวลา" /><Button startIcon={paused ? <PlayArrowRounded /> : <PauseRounded />} onClick={() => setPaused((value) => !value)}>{paused ? "เล่นต่อ" : "พัก"}</Button></Stack></Stack><LinearProgress value={progressPercent(index, rounds.length)} variant="determinate" sx={{ height: 8, borderRadius: 5, mb: 2 }} /><Card><CardContent sx={{ p: { xs: 3, sm: 5 } }}>{paused ? <Box sx={{ textAlign: "center", py: 6 }}><PauseRounded sx={{ fontSize: 58 }} /><Typography variant="h2">พักเกมไว้ก่อน</Typography><Typography color="text.secondary">session ยังอยู่จนกว่าจะกลับมาเล่นต่อ</Typography></Box> : <><Typography color="text.secondary">เลือกความหมายที่ตรงกับคำนี้</Typography><Typography variant="h1" lang="en" sx={{ my: 3 }}>{round.word}</Typography><Stack spacing={1.25}>{options.map((option) => <Button key={option} variant={answer === option ? "contained" : "outlined"} color={answer ? option === round.answer ? "success" : answer === option ? "error" : "primary" : "primary"} disabled={Boolean(answer)} onClick={() => choose(option)} sx={{ justifyContent: "flex-start" }}>{option}</Button>)}</Stack>{answer && <><Alert severity={answer === round.answer ? "success" : "error"} sx={{ mt: 2 }}>{answer === round.answer ? "ถูกต้อง เก่งมาก" : `คำตอบคือ “${round.answer}”`}</Alert><Button fullWidth variant="contained" onClick={next} sx={{ mt: 2 }}>{index + 1 === rounds.length ? "ดูคะแนน" : "ข้อต่อไป"}</Button></>}</>}</CardContent></Card></Box>;
}
