import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AquaVocab — ภาษาอังกฤษที่ไปกับคุณ",
    short_name: "AquaVocab",
    description: "เรียนภาษาอังกฤษแบบ local-first",
    start_url: "/",
    display: "standalone",
    background_color: "#F3FBFD",
    theme_color: "#087F8C",
    lang: "th",
    icons: [
      { src: "/icons/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
      { src: "/icons/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "maskable" },
    ],
  };
}
