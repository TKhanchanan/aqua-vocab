import type { Metadata, Viewport } from "next";
import { Noto_Sans_Thai } from "next/font/google";
import "./globals.css";
import { AppShell } from "@/components/AppShell";
import { ThemeRegistry } from "@/components/ThemeRegistry";

const font = Noto_Sans_Thai({ subsets: ["thai", "latin"], variable: "--font-noto-thai", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://aquavocab.vercel.app"),
  title: { default: "AquaVocab — ภาษาอังกฤษที่ไปกับคุณ", template: "%s | AquaVocab" },
  description: "เรียนและทบทวนคำศัพท์ภาษาอังกฤษ A1–C2 แบบ local-first พร้อมใช้ระหว่างเดินทาง",
  applicationName: "AquaVocab",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icons/icon.svg", apple: "/icons/icon.svg" },
  appleWebApp: { capable: true, statusBarStyle: "default", title: "AquaVocab" },
  openGraph: { title: "AquaVocab", description: "ภาษาอังกฤษที่ไปกับคุณ", type: "website", locale: "th_TH" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: [{ media: "(prefers-color-scheme: light)", color: "#F3FBFD" }, { media: "(prefers-color-scheme: dark)", color: "#071A26" }] };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="th" data-scroll-behavior="smooth" suppressHydrationWarning><body className={font.variable}><ThemeRegistry><AppShell>{children}</AppShell></ThemeRegistry></body></html>;
}
