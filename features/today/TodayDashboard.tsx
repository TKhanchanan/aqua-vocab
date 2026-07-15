"use client";

import ArrowForwardRounded from "@mui/icons-material/ArrowForwardRounded";
import AutoStoriesRounded from "@mui/icons-material/AutoStoriesRounded";
import BoltRounded from "@mui/icons-material/BoltRounded";
import LocalFireDepartmentRounded from "@mui/icons-material/LocalFireDepartmentRounded";
import RecordVoiceOverRounded from "@mui/icons-material/RecordVoiceOverRounded";
import { Box, Button, Card, CardContent, Chip, Grid, LinearProgress, Stack, Typography } from "@mui/material";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { calculateStreak, dueCount } from "@/lib/services/srs";
import { useAppState } from "@/lib/storage/use-app-state";

export function TodayDashboard() {
  const { state, update, hydrated } = useAppState();
  const hour = new Date().getHours();
  const greeting = hour < 11 ? "อรุณสวัสดิ์" : hour < 16 ? "สวัสดีตอนบ่าย" : "สวัสดีตอนเย็น";
  const due = dueCount(state.reviews);
  const streak = calculateStreak(state.activeDays);

  return <Box sx={{ maxWidth: 1100, mx: "auto", p: { xs: 2, sm: 3, lg: 5 } }}>
    <PageHeader eyebrow="TODAY" title={`${greeting} มาเก็บคำใหม่กัน`} description="ทีละนิด แต่ต่อเนื่อง — เลือกเวลาที่มีแล้วเริ่มได้เลย" action={<Chip icon={<LocalFireDepartmentRounded />} label={`${streak} วัน`} color="warning" variant="outlined" />} />
    {hydrated && !state.onboardingComplete ? <Card sx={{ overflow: "hidden", background: "linear-gradient(135deg, rgba(8,127,140,.14), rgba(101,188,232,.08))" }}><CardContent sx={{ p: { xs: 3, sm: 4 } }}><Typography variant="h2">ตั้งเป้าหมายแรกของคุณ</Typography><Typography color="text.secondary" sx={{ mt: 1, mb: 2.5 }}>เลือกจำนวนคำต่อวัน เปลี่ยนได้ทุกเมื่อ และไม่มีบัญชีให้วุ่นวาย</Typography><Stack direction="row" style={{ flexWrap: "wrap" }} spacing={1}>{[5, 10, 15, 20].map((goal) => <Button key={goal} variant={state.dailyGoal === goal ? "contained" : "outlined"} onClick={() => update({ dailyGoal: goal })}>{goal} คำ</Button>)}</Stack><Button sx={{ mt: 3 }} size="large" variant="contained" endIcon={<ArrowForwardRounded />} onClick={() => update({ onboardingComplete: true })}>พร้อมแล้ว เริ่มเรียน</Button></CardContent></Card> : <>
      <Card sx={{ color: "white", background: "linear-gradient(130deg,#087F8C 0%,#1598A3 55%,#65BCE8 130%)", overflow: "hidden", position: "relative" }}><CardContent sx={{ p: { xs: 3, sm: 4 }, position: "relative", zIndex: 1 }}><Typography variant="overline" style={{ fontWeight: 800 }}>เป้าหมายวันนี้</Typography><Typography variant="h2" sx={{ mt: .5 }}>เรียน {state.dailyGoal} คำในประมาณ 10 นาที</Typography><Typography sx={{ opacity: .88, mt: 1 }}>มี {due} คำถึงเวลาทบทวน · ชุดแนะนำ “คำที่ใช้ในที่ทำงาน”</Typography><Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ mt: 3 }}><Button component={Link} href={state.lastRoute || "/learn"} variant="contained" color="inherit" sx={{ color: "primary.dark" }} endIcon={<ArrowForwardRounded />}>เรียนต่อจากเดิม</Button><Button component={Link} href="/review" variant="outlined" sx={{ color: "white", borderColor: "rgba(255,255,255,.7)" }}>ทบทวน {due} คำ</Button></Stack></CardContent><Box sx={{ position: "absolute", width: 250, height: 250, borderRadius: "50%", bgcolor: "rgba(255,255,255,.1)", right: -70, bottom: -130 }} /></Card>
      <Typography variant="h3" sx={{ mt: 4, mb: 2 }}>Quick Start</Typography><Grid container spacing={2}>{[[5, "เก็บคำใหม่", <BoltRounded key="a" />], [10, "ทบทวนให้แม่น", <AutoStoriesRounded key="b" />], [15, "ฝึกครบทุกทักษะ", <RecordVoiceOverRounded key="c" />]].map(([minutes, label, icon]) => <Grid key={String(minutes)} size={{ xs: 12, sm: 4 }}><Card component={Link} href={Number(minutes) === 10 ? "/review" : "/learn"} sx={{ display: "block", height: "100%", transition: "transform .2s", "&:hover": { transform: "translateY(-3px)" } }}><CardContent><Box sx={{ color: "primary.main" }}>{icon}</Box><Typography variant="h3" sx={{ mt: 1 }}>{minutes} นาที</Typography><Typography color="text.secondary">{label}</Typography></CardContent></Card></Grid>)}</Grid>
      <Grid container spacing={2} sx={{ mt: 2 }}><Grid size={{ xs: 12, md: 7 }}><Card><CardContent><Stack direction="row" style={{ justifyContent: "space-between" }}><Box><Typography variant="h3">ความก้าวหน้า CEFR</Typography><Typography color="text.secondary">เริ่มจาก A1 แล้วค่อย ๆ เปิดระดับถัดไป</Typography></Box><Chip label="A1 · 12%" color="primary" /></Stack>{["A1", "A2", "B1"].map((level, index) => <Box key={level} sx={{ mt: 2 }}><Stack direction="row" style={{ justifyContent: "space-between" }}><Typography style={{ fontWeight: 700 }}>{level}</Typography><Typography variant="body2">{12 - index * 4}%</Typography></Stack><LinearProgress variant="determinate" value={12 - index * 4} sx={{ height: 8, borderRadius: 9, mt: .75 }} /></Box>)}</CardContent></Card></Grid><Grid size={{ xs: 12, md: 5 }}><Card><CardContent><Typography variant="h3">4 ทักษะสัปดาห์นี้</Typography><Grid container spacing={1.5} sx={{ mt: .5 }}>{["Listening", "Speaking", "Reading", "Writing"].map((skill, index) => <Grid key={skill} size={6}><Box sx={{ bgcolor: "action.hover", borderRadius: 3, p: 1.5 }}><Typography variant="caption" color="text.secondary">{skill}</Typography><Typography style={{ fontWeight: 800 }}>{[24, 18, 31, 16][index]} นาที</Typography></Box></Grid>)}</Grid></CardContent></Card></Grid></Grid>
    </>}
  </Box>;
}
