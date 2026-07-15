"use client";
import HeadphonesRounded from "@mui/icons-material/HeadphonesRounded";
import ReplayRounded from "@mui/icons-material/ReplayRounded";
import { Alert, Box, Button, Card, CardContent, FormControl, InputLabel, MenuItem, Select, Stack, TextField, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { answersMatch } from "@/lib/services/text";
import { listeningExercises } from "@/lib/data/content";

export function ListeningPractice() {
  const [supported, setSupported] = useState(true); const [rate, setRate] = useState(.9); const [answer, setAnswer] = useState(""); const [checked, setChecked] = useState(false); const exercise = listeningExercises[0];
  useEffect(() => { queueMicrotask(() => setSupported("speechSynthesis" in window)); }, []);
  const play = () => { if (!supported) return; speechSynthesis.cancel(); const utterance = new SpeechSynthesisUtterance(exercise.text); utterance.lang = "en-US"; utterance.rate = rate; speechSynthesis.speak(utterance); };
  return <Box sx={{ maxWidth: 760, mx: "auto", p: { xs: 2, sm: 3, lg: 5 } }}><PageHeader eyebrow="LISTENING" title="ฟังแล้วจับใจความ" description="เสียงสร้างโดยอุปกรณ์ของคุณ ปรับความเร็วและเล่นซ้ำได้" />{!supported && <Alert severity="warning" sx={{ mb: 2 }}>อุปกรณ์นี้ไม่มีระบบอ่านข้อความ คุณยังเปิด transcript และทำแบบฝึกต่อได้</Alert>}<Card><CardContent sx={{ p: { xs: 3, sm: 5 } }}><Box sx={{ textAlign: "center" }}><HeadphonesRounded color="primary" sx={{ fontSize: 72 }} /><Typography variant="h3">ฟังประโยคแล้วพิมพ์สิ่งที่ได้ยิน</Typography><Stack direction="row" style={{ justifyContent: "center" }} spacing={1} sx={{ my: 3 }}><Button variant="contained" startIcon={<HeadphonesRounded />} onClick={play} disabled={!supported}>ฟังเสียง</Button><Button variant="outlined" startIcon={<ReplayRounded />} onClick={play} disabled={!supported}>เล่นซ้ำ</Button><FormControl size="small" sx={{ minWidth: 110 }}><InputLabel>ความเร็ว</InputLabel><Select label="ความเร็ว" value={rate} onChange={(event) => setRate(Number(event.target.value))}><MenuItem value={.7}>ช้า</MenuItem><MenuItem value={.9}>ปกติ</MenuItem><MenuItem value={1.1}>เร็ว</MenuItem></Select></FormControl></Stack></Box><TextField fullWidth label="พิมพ์ประโยคที่ได้ยิน" value={answer} onChange={(event) => { setAnswer(event.target.value); setChecked(false); }} /><Button variant="contained" onClick={() => setChecked(true)} disabled={!answer.trim()} sx={{ mt: 2 }}>ตรวจคำตอบ</Button>{checked && <Alert severity={answersMatch(exercise.text, answer) ? "success" : "info"} sx={{ mt: 2 }}><Typography style={{ fontWeight: 800 }}>{answersMatch(exercise.text, answer) ? "ฟังได้ครบทุกคำ" : "ลองเทียบกับ transcript"}</Typography><Typography lang="en">{exercise.text}</Typography><Typography>{exercise.answer}</Typography></Alert>}</CardContent></Card></Box>;
}
