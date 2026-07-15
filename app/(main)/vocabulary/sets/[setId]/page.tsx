import { randomInt } from "node:crypto";
import ArrowBackRounded from "@mui/icons-material/ArrowBackRounded";
import ShuffleRounded from "@mui/icons-material/ShuffleRounded";
import { Box, Button, Card, CardActionArea, CardContent, Chip, Grid, LinearProgress, Stack, Typography } from "@mui/material";
import { notFound } from "next/navigation";
import { CEFRChip } from "@/components/CEFRChip";
import { getVocabularyIndex, getVocabularySets } from "@/lib/data/server";
import { shuffle } from "@/lib/services/text";

export default async function VocabularySetPage({ params }: { params: Promise<{ setId: string }> }) {
  const { setId } = await params; const sets = await getVocabularySets(); const set = sets.find((item) => item.id === setId); if (!set) notFound();
  const index = await getVocabularyIndex(); const words = set.words.map((id) => index.find((entry) => entry.id === id)).filter((entry) => entry !== undefined);
  const seed = randomInt(0x1_0000_0000); const orderedWords = shuffle(words, seed); const wordIds = words.map((word) => word.id).join(",");
  const review = `/review?${new URLSearchParams({ set: set.id, words: wordIds })}`;
  return <Box sx={{ maxWidth: 980, mx: "auto", p: { xs: 2, sm: 3, lg: 5 } }}><Button href="/vocabulary" startIcon={<ArrowBackRounded />} sx={{ mb: 2 }}>กลับคลังคำศัพท์</Button><Card sx={{ background: "linear-gradient(135deg, rgba(8,127,140,.14), rgba(101,188,232,.04))" }}><CardContent sx={{ p: { xs: 3, sm: 4 } }}><Stack direction="row" spacing={1} style={{ alignItems: "center" }}><CEFRChip level={set.level} /><Chip label={set.type} variant="outlined" /></Stack><Typography variant="h1" sx={{ mt: 2 }}>{set.title}</Typography><Typography color="text.secondary" sx={{ mt: 1 }}>{set.description}</Typography><Typography sx={{ mt: 2 }}>{words.length} คำ · ประมาณ {Math.max(5, Math.ceil(words.length * .7))} นาที</Typography><LinearProgress value={0} variant="determinate" sx={{ height: 8, borderRadius: 5, my: 2 }} /><Stack direction="row" style={{ flexWrap: "wrap" }} spacing={1}><Button href={`${review}&shuffle=${seed}`} variant="contained">เริ่มเรียน</Button><Button href={`${review}&mistakes=1&shuffle=${seed}`} variant="outlined">ทบทวนเฉพาะคำที่ผิด</Button><Button href={`${review}&shuffle=${randomInt(0x1_0000_0000)}`} variant="outlined" startIcon={<ShuffleRounded />}>สุ่มคำ</Button></Stack></CardContent></Card><Typography variant="h3" sx={{ mt: 4, mb: 2 }}>คำในชุดนี้ · สุ่มลำดับแล้ว</Typography><Grid container spacing={1.5}>{orderedWords.map((entry) => <Grid key={entry.id} size={{ xs: 12, sm: 6 }}><Card><CardActionArea href={`/vocabulary/words/${entry.id}`}><CardContent><Stack direction="row" style={{ justifyContent: "space-between" }}><Box><Typography variant="h3" lang="en">{entry.word}</Typography><Typography color="text.secondary">{entry.thaiMeanings[0]}</Typography></Box><CEFRChip level={entry.level} /></Stack></CardContent></CardActionArea></Card></Grid>)}</Grid></Box>;
}
