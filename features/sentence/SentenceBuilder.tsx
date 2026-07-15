"use client";
import CheckCircleRounded from "@mui/icons-material/CheckCircleRounded";
import TipsAndUpdatesRounded from "@mui/icons-material/TipsAndUpdatesRounded";
import WarningAmberRounded from "@mui/icons-material/WarningAmberRounded";
import { Alert, Box, Button, Card, CardContent, Chip, Divider, Stack, Tab, Tabs, TextField, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { checkSentence, type SentenceFeedback } from "@/lib/services/sentence-feedback";
import { sentenceExercises } from "@/lib/data/content";
import { useAppState } from "@/lib/storage/use-app-state";

const modes = ["เรียงคำ", "เติมคำ", "แปลเป็นอังกฤษ", "แต่งประโยค", "แก้ประโยค", "ปรับตามบริบท", "ตอบแชต", "อีเมลสั้น"];
export function SentenceBuilder() {
  const [mode, setMode] = useState(3); const [value, setValue] = useState(""); const [feedback, setFeedback] = useState<SentenceFeedback>(); const [checking, setChecking] = useState(false); const { state, update, hydrated } = useAppState();
  const exercise = sentenceExercises[mode * 7]; const key = `sentence:${exercise.id}`;
  useEffect(() => { if (hydrated) queueMicrotask(() => setValue(state.drafts[key] ?? "")); }, [hydrated, key]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (!hydrated) return; const timer = window.setTimeout(() => update((current) => ({ ...current, drafts: { ...current.drafts, [key]: value } })), 400); return () => window.clearTimeout(timer); }, [value, key, hydrated, update]);
  const check = () => { if (checking || !value.trim()) return; setChecking(true); setFeedback(checkSentence(value, exercise.target)); window.setTimeout(() => setChecking(false), 200); };
  const clear = () => { if (window.confirm("ล้างข้อความของข้อนี้ใช่ไหม?")) { setValue(""); setFeedback(undefined); update((current) => ({ ...current, drafts: Object.fromEntries(Object.entries(current.drafts).filter(([draftKey]) => draftKey !== key)) })); } };
  return <Box sx={{ maxWidth: 900, mx: "auto", p: { xs: 2, sm: 3, lg: 5 } }}><PageHeader eyebrow="SENTENCE BUILDER" title="สร้างประโยคของคุณ" description="ระบบตรวจด้วยกฎพื้นฐานในเครื่อง ข้อความไม่ถูกส่งออกไปภายนอกและจะบันทึกเป็น draft อัตโนมัติ" /><Card><Tabs value={mode} onChange={(_, value: number) => { setMode(value); setFeedback(undefined); }} variant="scrollable" scrollButtons="auto" aria-label="รูปแบบฝึกประโยค">{modes.map((label) => <Tab key={label} label={label} />)}</Tabs><Divider /><CardContent sx={{ p: { xs: 2.5, sm: 4 } }}><Stack direction="row" spacing={1} sx={{ mb: 2 }}><Chip label={`โหมด: ${modes[mode]}`} color="primary" /><Chip label={`คำเป้าหมาย: ${exercise.target}`} variant="outlined" /></Stack><Typography variant="h3">{exercise.prompt}</Typography><TextField fullWidth multiline minRows={5} label="พิมพ์คำตอบภาษาอังกฤษ" value={value} onChange={(event) => setValue(event.target.value)} helperText="บันทึกในเครื่องอัตโนมัติ · กดตรวจแล้วข้อความจะไม่หาย" sx={{ mt: 2 }} /><Stack direction="row" spacing={1} sx={{ mt: 2 }}><Button variant="contained" disabled={!value.trim() || checking} onClick={check}>ตรวจคำตอบ</Button><Button onClick={clear}>ล้างข้อความ</Button></Stack>{feedback && <Stack spacing={1.5} sx={{ mt: 3 }}><Alert severity="success" icon={<CheckCircleRounded />}><Typography style={{ fontWeight: 800 }}>สิ่งที่ทำได้ดี</Typography>{feedback.good.join(" · ")}</Alert>{feedback.improve.length > 0 && <Alert severity="warning" icon={<WarningAmberRounded />}><Typography style={{ fontWeight: 800 }}>จุดที่ควรแก้</Typography>{feedback.improve.join(" · ")}</Alert>}<Alert severity="info" icon={<TipsAndUpdatesRounded />}><Typography style={{ fontWeight: 800 }}>ประโยคแนะนำ</Typography><span lang="en">{feedback.suggestion}</span><Typography sx={{ mt: .5 }}>{feedback.explanation}</Typography></Alert></Stack>}</CardContent></Card></Box>;
}
