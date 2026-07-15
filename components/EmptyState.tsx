"use client";

import WaterDropOutlined from "@mui/icons-material/WaterDropOutlined";
import { Box, Button, Typography } from "@mui/material";

export function EmptyState({ title, description, href = "/learn", action = "เริ่มเรียน" }: { title: string; description: string; href?: string; action?: string }) {
  return <Box sx={{ textAlign: "center", py: 6, px: 2 }}><WaterDropOutlined color="primary" sx={{ fontSize: 54 }} /><Typography variant="h3" sx={{ mt: 1 }}>{title}</Typography><Typography color="text.secondary" sx={{ my: 1.5 }}>{description}</Typography><Button href={href} variant="contained">{action}</Button></Box>;
}
