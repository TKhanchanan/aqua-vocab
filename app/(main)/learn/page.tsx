import HeadphonesRounded from "@mui/icons-material/HeadphonesRounded";
import MenuBookRounded from "@mui/icons-material/MenuBookRounded";
import MicRounded from "@mui/icons-material/MicRounded";
import RateReviewRounded from "@mui/icons-material/RateReviewRounded";
import TextFieldsRounded from "@mui/icons-material/TextFieldsRounded";
import { Box, Card, CardActionArea, CardContent, Grid, Typography } from "@mui/material";
import { PageHeader } from "@/components/PageHeader";

const paths = [
  ["คำศัพท์", "เรียนเป็นชุดและจำผ่านความเชื่อมโยง", "/vocabulary", <TextFieldsRounded key="v" />],
  ["Listening", "ฟังคำและประโยคด้วยเสียงจากอุปกรณ์", "/practice/listening", <HeadphonesRounded key="l" />],
  ["Speaking", "พูดตามและเทียบข้อความที่ระบบได้ยิน", "/practice/speaking", <MicRounded key="s" />],
  ["Reading", "อ่านบทสั้นหลายระดับพร้อมคำถาม", "/practice/reading", <MenuBookRounded key="r" />],
  ["Writing", "เขียนประโยค แชต และอีเมลสั้น", "/practice/writing", <RateReviewRounded key="w" />],
  ["สถานการณ์จริง", "ใช้ภาษาอังกฤษในงานและการเดินทาง", "/scenarios", <MenuBookRounded key="c" />],
];
export default function LearnPage() { return <Box sx={{ maxWidth: 1050, mx: "auto", p: { xs: 2, sm: 3, lg: 5 } }}><PageHeader eyebrow="LEARN" title="วันนี้อยากฝึกอะไร" description="เลือกทักษะเดียวหรือสลับหลายแบบ ระบบจะเก็บความก้าวหน้าไว้ในเครื่องนี้" /><Grid container spacing={2}>{paths.map(([title, description, href, icon]) => <Grid key={String(title)} size={{ xs: 12, sm: 6 }}><Card sx={{ height: "100%" }}><CardActionArea href={String(href)} sx={{ height: "100%", p: 1 }}><CardContent><Box sx={{ width: 50, height: 50, borderRadius: 3, bgcolor: "primary.main", color: "primary.contrastText", display: "grid", placeItems: "center", mb: 2 }}>{icon}</Box><Typography variant="h3">{title}</Typography><Typography color="text.secondary" sx={{ mt: .75 }}>{description}</Typography></CardContent></CardActionArea></Card></Grid>)}</Grid></Box>; }
