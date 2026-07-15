"use client";

import AutoStoriesRounded from "@mui/icons-material/AutoStoriesRounded";
import BarChartRounded from "@mui/icons-material/BarChartRounded";
import GamesRounded from "@mui/icons-material/GamesRounded";
import HomeRounded from "@mui/icons-material/HomeRounded";
import LibraryMusicRounded from "@mui/icons-material/LibraryMusicRounded";
import MoreHorizRounded from "@mui/icons-material/MoreHorizRounded";
import RateReviewRounded from "@mui/icons-material/RateReviewRounded";
import SchoolRounded from "@mui/icons-material/SchoolRounded";
import SettingsRounded from "@mui/icons-material/SettingsRounded";
import TranslateRounded from "@mui/icons-material/TranslateRounded";
import WifiOffRounded from "@mui/icons-material/WifiOffRounded";
import { BottomNavigation, BottomNavigationAction, Box, Chip, Drawer, List, ListItemButton, ListItemIcon, ListItemText, Stack, Typography, useMediaQuery, useTheme } from "@mui/material";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Snowfall } from "@/components/Snowfall";

const mainItems = [
  { label: "วันนี้", href: "/", icon: <HomeRounded /> },
  { label: "เรียน", href: "/learn", icon: <SchoolRounded /> },
  { label: "คำศัพท์", href: "/vocabulary", icon: <TranslateRounded /> },
  { label: "เกม", href: "/games", icon: <GamesRounded /> },
];

const moreItems = [
  { label: "ทบทวน", href: "/review", icon: <AutoStoriesRounded /> },
  { label: "สร้างประโยค", href: "/sentence-builder", icon: <RateReviewRounded /> },
  { label: "Song Lab", href: "/songs", icon: <LibraryMusicRounded /> },
  { label: "ความก้าวหน้า", href: "/progress", icon: <BarChartRounded /> },
  { label: "ตั้งค่า", href: "/settings", icon: <SettingsRounded /> },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const theme = useTheme();
  const desktop = useMediaQuery(theme.breakpoints.up("md"));
  const pathname = usePathname();
  const router = useRouter();
  const [online, setOnline] = useState(true);
  const [moreOpen, setMoreOpen] = useState(false);

  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    update(); window.addEventListener("online", update); window.addEventListener("offline", update);
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(() => undefined);
    return () => { window.removeEventListener("online", update); window.removeEventListener("offline", update); };
  }, []);

  useEffect(() => { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); }, [pathname]);

  const navigation = <>
    <Stack direction="row" style={{ alignItems: "center" }} spacing={1.25} sx={{ px: 2.5, py: 3 }}>
      <Box sx={{ width: 42, height: 42, borderRadius: "15px 15px 15px 5px", background: "linear-gradient(135deg,#087F8C,#65BCE8)", display: "grid", placeItems: "center", color: "white", fontWeight: 900, fontSize: 22 }}>A</Box>
      <Box><Typography style={{ fontWeight: 900, fontSize: 20 }}>AquaVocab</Typography><Typography variant="caption" color="text.secondary">ภาษาอังกฤษที่ไปกับคุณ</Typography></Box>
    </Stack>
    <List sx={{ px: 1.5 }}>
      {[...mainItems, ...moreItems].map((item) => <ListItemButton key={item.href} component={Link} href={item.href} selected={pathname === item.href} sx={{ borderRadius: 3, mb: .5, minHeight: 48 }}><ListItemIcon sx={{ minWidth: 42 }}>{item.icon}</ListItemIcon><ListItemText primary={item.label} slotProps={{ primary: { sx: { fontWeight: 700 } } }} /></ListItemButton>)}
    </List>
    <Box sx={{ mt: "auto", p: 2 }}><Chip icon={online ? undefined : <WifiOffRounded />} label={online ? "พร้อมเรียนออฟไลน์" : "กำลังใช้งานออฟไลน์"} color={online ? "success" : "warning"} variant="outlined" sx={{ width: "100%" }} /></Box>
  </>;

  return <Box sx={{ minHeight: "100dvh" }}><Snowfall />
    {desktop && <Drawer variant="permanent" sx={{ width: 250, "& .MuiDrawer-paper": { width: 250, border: 0, backgroundImage: "none" } }}>{navigation}</Drawer>}
    {!online && <Box role="status" sx={{ position: "fixed", top: 0, left: desktop ? 250 : 0, right: 0, zIndex: 1300, bgcolor: "warning.main", color: "white", textAlign: "center", py: .5, fontWeight: 700 }}>ออฟไลน์อยู่ — บทเรียนที่เปิดแล้วและข้อมูลที่บันทึกยังใช้ได้</Box>}
    <Box component="main" sx={{ ml: desktop ? "250px" : 0, pb: desktop ? 4 : "calc(88px + var(--safe-bottom))", minHeight: "100dvh" }}>{children}</Box>
    {!desktop && <>
      <Drawer anchor="bottom" open={moreOpen} onClose={() => setMoreOpen(false)} slotProps={{ paper: { sx: { borderRadius: "12px 12px 0 0", pb: "var(--safe-bottom)" } } }}>
        <Box sx={{ p: 2.5 }}>
          <Typography variant="h3">เมนูเพิ่มเติม</Typography>
          <List sx={{ pt: 1 }}>
            {moreItems.map((item) => <ListItemButton key={item.href} component={Link} href={item.href} selected={pathname === item.href} onClick={() => setMoreOpen(false)} sx={{ borderRadius: 1, minHeight: 52 }}><ListItemIcon sx={{ minWidth: 42 }}>{item.icon}</ListItemIcon><ListItemText primary={item.label} slotProps={{ primary: { sx: { fontWeight: 700 } } }} /></ListItemButton>)}
          </List>
        </Box>
      </Drawer>
      <BottomNavigation showLabels value={mainItems.some((item) => item.href === pathname) ? pathname : "more"} onChange={(_, value: string) => value === "more" ? setMoreOpen(true) : router.push(value)} sx={{ position: "fixed", zIndex: 1200, left: 0, right: 0, bottom: 0, height: "calc(68px + var(--safe-bottom))", pb: "var(--safe-bottom)", borderTop: 1, borderColor: "divider", boxShadow: "0 -8px 24px rgba(17, 83, 104, .08)" }}>
        {mainItems.map((item) => <BottomNavigationAction key={item.href} label={item.label} value={item.href} icon={item.icon} aria-current={pathname === item.href ? "page" : undefined} />)}
        <BottomNavigationAction label="เพิ่มเติม" value="more" icon={<MoreHorizRounded />} aria-current={mainItems.some((item) => item.href === pathname) ? undefined : "page"} aria-haspopup="dialog" aria-expanded={moreOpen} />
      </BottomNavigation>
    </>}
  </Box>;
}
