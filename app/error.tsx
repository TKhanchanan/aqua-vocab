"use client";
import ErrorOutlineRounded from "@mui/icons-material/ErrorOutlineRounded";
import { Box, Button, Typography } from "@mui/material";
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) { return <Box role="alert" sx={{ p: 4, textAlign: "center" }}><ErrorOutlineRounded color="error" sx={{ fontSize: 52 }} /><Typography variant="h2">สะดุดนิดหน่อย</Typography><Typography color="text.secondary" sx={{ my: 2 }}>ข้อมูลในเครื่องยังปลอดภัย ลองเปิดส่วนนี้อีกครั้ง</Typography><Button variant="contained" onClick={reset}>ลองอีกครั้ง</Button></Box>; }
