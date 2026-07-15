"use client";

import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { CssBaseline, ThemeProvider, useMediaQuery } from "@mui/material";
import { useMemo } from "react";
import { createAppTheme } from "@/app/theme";
import { useAppState } from "@/lib/storage/use-app-state";

export function ThemeRegistry({ children }: { children: React.ReactNode }) {
  const systemDark = useMediaQuery("(prefers-color-scheme: dark)");
  const { state } = useAppState();
  const mode = state.theme === "system" ? (systemDark ? "dark" : "light") : state.theme;
  const theme = useMemo(() => createAppTheme(mode), [mode]);
  return <AppRouterCacheProvider options={{ enableCssLayer: true }}><ThemeProvider theme={theme}><CssBaseline />{children}</ThemeProvider></AppRouterCacheProvider>;
}
