"use client";

import { createTheme } from "@mui/material/styles";

export function createAppTheme(mode: "light" | "dark") {
  return createTheme({
    cssVariables: true,
    palette: {
      mode,
      primary: { main: mode === "light" ? "#087F8C" : "#5ED6D2", contrastText: mode === "light" ? "#fff" : "#052f33" },
      secondary: { main: "#65BCE8" },
      background: { default: mode === "light" ? "#F3FBFD" : "#071A26", paper: mode === "light" ? "#FFFFFF" : "#102A39" },
      text: { primary: mode === "light" ? "#102A43" : "#E9F8FC", secondary: mode === "light" ? "#526D82" : "#A9C7D4" },
      success: { main: "#2E7D5B" }, warning: { main: "#A56100" }, error: { main: "#C23B45" },
    },
    shape: { borderRadius: 8 },
    typography: {
      fontFamily: "var(--font-noto-thai), system-ui, sans-serif",
      h1: { fontWeight: 800, fontSize: "clamp(2rem, 5vw, 3.25rem)", lineHeight: 1.15 },
      h2: { fontWeight: 800, fontSize: "clamp(1.45rem, 3vw, 2rem)" },
      h3: { fontWeight: 750, fontSize: "1.2rem" },
      button: { textTransform: "none", fontWeight: 700 },
    },
    components: {
      MuiButton: { styleOverrides: { root: { minHeight: 44, borderRadius: 8, boxShadow: "none" } } },
      MuiCard: { styleOverrides: { root: { borderRadius: 12, boxShadow: mode === "light" ? "0 10px 30px rgba(28, 93, 110, .08)" : "0 10px 30px rgba(0,0,0,.18)", border: `1px solid ${mode === "light" ? "#DCEFF3" : "#1C4455"}` } } },
      MuiChip: { styleOverrides: { root: { fontWeight: 700 } } },
      MuiIconButton: { styleOverrides: { root: { minWidth: 44, minHeight: 44 } } },
      MuiOutlinedInput: { styleOverrides: { root: { minHeight: 56 } } },
      MuiStack: { defaultProps: { useFlexGap: true } },
    },
  });
}
