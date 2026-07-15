"use client";

import ArrowForwardRounded from "@mui/icons-material/ArrowForwardRounded";
import AutoStoriesRounded from "@mui/icons-material/AutoStoriesRounded";
import BarChartRounded from "@mui/icons-material/BarChartRounded";
import BoltRounded from "@mui/icons-material/BoltRounded";
import LocalFireDepartmentRounded from "@mui/icons-material/LocalFireDepartmentRounded";
import RecordVoiceOverRounded from "@mui/icons-material/RecordVoiceOverRounded";
import { Box, Button, Card, CardContent, Chip, Grid, Stack, Typography } from "@mui/material";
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
  const practiced = Object.keys(state.reviews).length;
  const mastered = Object.values(state.reviews).filter((review) => review.mastery >= 70).length;

  return <Box sx={{ maxWidth: 1100, mx: "auto", p: { xs: 2, sm: 3, lg: 5 } }}>
    <PageHeader eyebrow="TODAY" title={`${greeting} มาเก็บคำใหม่กัน`} description="ทีละนิด แต่ต่อเนื่อง — เลือกเวลาที่มีแล้วเริ่มได้เลย" action={<Stack direction="row" spacing={1} sx={{ alignItems: "center", flexWrap: "wrap" }}><Chip icon={<LocalFireDepartmentRounded />} label={`${streak} วัน`} color="warning" variant="outlined" /><Button component={Link} href="/progress" variant="outlined" startIcon={<BarChartRounded />}>ดูความก้าวหน้า</Button></Stack>} />
    {hydrated && !state.onboardingComplete ? <Card sx={{ overflow: "hidden", background: "linear-gradient(135deg, rgba(8,127,140,.14), rgba(101,188,232,.08))" }}><CardContent sx={{ p: { xs: 3, sm: 4 } }}><Typography variant="h2">ตั้งเป้าหมายแรกของคุณ</Typography><Typography color="text.secondary" sx={{ mt: 1, mb: 2.5 }}>เลือกจำนวนคำต่อวัน เปลี่ยนได้ทุกเมื่อ และไม่มีบัญชีให้วุ่นวาย</Typography><Stack direction="row" style={{ flexWrap: "wrap" }} spacing={1}>{[5, 10, 15, 20].map((goal) => <Button key={goal} variant={state.dailyGoal === goal ? "contained" : "outlined"} onClick={() => update({ dailyGoal: goal })}>{goal} คำ</Button>)}</Stack><Button sx={{ mt: 3 }} size="large" variant="contained" endIcon={<ArrowForwardRounded />} onClick={() => update({ onboardingComplete: true })}>พร้อมแล้ว เริ่มเรียน</Button></CardContent></Card> : <>
      <Card sx={{ color: "white", background: "linear-gradient(130deg,#087F8C 0%,#1598A3 55%,#65BCE8 130%)", overflow: "hidden", position: "relative" }}><CardContent sx={{ p: { xs: 3, sm: 4 }, position: "relative", zIndex: 1 }}><Typography variant="overline" style={{ fontWeight: 800 }}>เป้าหมายวันนี้</Typography><Typography variant="h2" sx={{ mt: .5 }}>เรียน {state.dailyGoal} คำในประมาณ 10 นาที</Typography><Typography sx={{ opacity: .88, mt: 1 }}>มี {due} คำถึงเวลาทบทวน · ชุดแนะนำ “คำที่ใช้ในที่ทำงาน”</Typography><Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ mt: 3 }}><Button component={Link} href={state.lastRoute || "/learn"} variant="contained" color="inherit" sx={{ color: "primary.dark" }} endIcon={<ArrowForwardRounded />}>เรียนต่อจากเดิม</Button><Button component={Link} href="/review" variant="outlined" sx={{ color: "white", borderColor: "rgba(255,255,255,.7)" }}>ทบทวน {due} คำ</Button></Stack></CardContent><Box sx={{ position: "absolute", width: 250, height: 250, borderRadius: "50%", bgcolor: "rgba(255,255,255,.1)", right: -70, bottom: -130 }} /></Card>
      <Typography variant="h3" sx={{ mt: 4, mb: 2 }}>Quick Start</Typography><Grid container spacing={2}>{[[5, "เก็บคำใหม่", <BoltRounded key="a" />], [10, "ทบทวนให้แม่น", <AutoStoriesRounded key="b" />], [15, "ฝึกครบทุกทักษะ", <RecordVoiceOverRounded key="c" />]].map(([minutes, label, icon]) => <Grid key={String(minutes)} size={{ xs: 12, sm: 4 }}><Card component={Link} href={Number(minutes) === 10 ? "/review" : "/learn"} sx={{ display: "block", height: "100%", transition: "transform .2s", "&:hover": { transform: "translateY(-3px)" } }}><CardContent><Box sx={{ color: "primary.main" }}>{icon}</Box><Typography variant="h3" sx={{ mt: 1 }}>{minutes} นาที</Typography><Typography color="text.secondary">{label}</Typography></CardContent></Card></Grid>)}</Grid>
      <Card component={Link} href="/progress" sx={{ display: "block", mt: 2 }}><CardContent><Stack direction="row" spacing={2} sx={{ alignItems: "center", justifyContent: "space-between" }}><Box><Typography variant="h3">ความก้าวหน้าของคุณ</Typography><Typography color="text.secondary" sx={{ mt: .5 }}>ฝึกแล้ว {practiced} คำ · จำได้ {mastered} คำ · บันทึก {state.savedWords.length} คำ</Typography></Box><ArrowForwardRounded color="primary" /></Stack></CardContent></Card>
    </>}
  </Box>;
}
