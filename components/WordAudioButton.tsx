"use client";

import VolumeUpRounded from "@mui/icons-material/VolumeUpRounded";
import { IconButton, Tooltip } from "@mui/material";
import { useState } from "react";

export function WordAudioButton({ text, rate = 0.9 }: { text: string; rate?: number }) {
  const [speaking, setSpeaking] = useState(false);
  const play = () => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US"; utterance.rate = rate;
    utterance.onend = () => setSpeaking(false); utterance.onerror = () => setSpeaking(false);
    setSpeaking(true); window.speechSynthesis.speak(utterance);
  };
  return <Tooltip title={speaking ? "กำลังอ่าน" : "ฟังเสียง"}><span><IconButton aria-label={`ฟังเสียง ${text}`} color="primary" onClick={play} disabled={speaking}><VolumeUpRounded /></IconButton></span></Tooltip>;
}
