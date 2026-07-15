import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { GameBoard } from "@/features/games/GameBoard";
import { Snowfall } from "@/components/Snowfall";
import { SentenceBuilder } from "@/features/sentence/SentenceBuilder";
import { ProgressDetails } from "@/features/shared/ProgressDetails";
import { SpeechPractice } from "@/features/speech/SpeechPractice";
import { WordActions } from "@/features/vocabulary/WordActions";
import { createReviewState } from "@/lib/services/srs";
import { STATE_KEY } from "@/lib/storage/get";
import { defaultAppState } from "@/lib/storage/schema";

const gameVocabulary = [
  { id: "arrive", word: "arrive", thaiMeanings: ["มาถึง"] },
  { id: "leave", word: "leave", thaiMeanings: ["ออกเดินทาง"] },
  { id: "lost", word: "lost", thaiMeanings: ["หลงทาง"] },
  { id: "wait", word: "wait", thaiMeanings: ["รอคอย"] },
  { id: "quiet", word: "quiet", thaiMeanings: ["เงียบ"] },
  { id: "wide", word: "wide", thaiMeanings: ["กว้าง"] },
];

describe("critical components", () => {
  it("keeps writing input after checking and restores its draft", async () => { localStorage.setItem(STATE_KEY, JSON.stringify({ ...defaultAppState, drafts: { "sentence:sentence-22": "I can help my team." } })); render(<SentenceBuilder />); const input = await screen.findByLabelText("พิมพ์คำตอบภาษาอังกฤษ"); await waitFor(() => expect(input).toHaveValue("I can help my team.")); fireEvent.click(screen.getByRole("button", { name: "ตรวจคำตอบ" })); expect(input).toHaveValue("I can help my team."); expect(await screen.findByText("สิ่งที่ทำได้ดี")).toBeInTheDocument(); });
  it("shows a friendly fallback when speech recognition is unsupported", async () => { render(<SpeechPractice />); expect(await screen.findByText(/เบราว์เซอร์นี้ไม่รองรับ Speech Recognition/)).toBeInTheDocument(); expect(screen.getByText(/อ่านตามได้โดยไม่ให้คะแนน/)).toBeInTheDocument(); });
  it("prevents answering a game question twice", () => { render(<GameBoard title="จับคู่คำกับความหมาย" vocabulary={gameVocabulary} />); fireEvent.click(screen.getByRole("button", { name: "มาถึง" })); expect(screen.getByText("ถูกต้อง เก่งมาก")).toBeInTheDocument(); screen.getAllByRole("button").filter((button) => ["ออกเดินทาง", "หลงทาง", "รอคอย"].includes(button.textContent ?? "")).forEach((button) => expect(button).toBeDisabled()); });
  it("handles an offline browser state without crashing core inputs", () => { vi.stubGlobal("navigator", { ...navigator, onLine: false }); render(<SentenceBuilder />); expect(screen.getByLabelText("พิมพ์คำตอบภาษาอังกฤษ")).toBeInTheDocument(); });
  it("highlights saved and confidence actions after selection", async () => { render(<WordActions id="careless" />); await waitFor(() => expect(screen.getByRole("button", { name: "บันทึกคำนี้" })).toBeVisible()); fireEvent.click(screen.getByRole("button", { name: "บันทึกคำนี้" })); expect(screen.getByRole("button", { name: "บันทึกแล้ว" })).toHaveClass("MuiButton-contained"); fireEvent.click(screen.getByRole("button", { name: "รู้แล้ว" })); expect(screen.getByRole("button", { name: "รู้แล้ว" })).toHaveClass("MuiButton-contained"); fireEvent.click(screen.getByRole("button", { name: "ยังไม่แม่น" })); expect(screen.getByRole("button", { name: "ยังไม่แม่น" })).toHaveClass("MuiButton-contained"); expect(screen.getByRole("button", { name: "รู้แล้ว" })).toHaveClass("MuiButton-outlined"); });
  it("paginates long progress details instead of rendering every word", async () => { const vocabulary = Array.from({ length: 31 }, (_, index) => ({ id: `word-${index}`, word: `word-${index}`, normalizedWord: `word-${index}`, level: "A1" as const, partOfSpeech: ["noun"], thaiMeanings: [`คำ ${index}`], topics: [] })); const reviews = Object.fromEntries(vocabulary.map((word) => [word.id, createReviewState()])); localStorage.setItem(STATE_KEY, JSON.stringify({ ...defaultAppState, reviews })); vi.stubGlobal("fetch", vi.fn(async () => ({ ok: true, json: async () => vocabulary }))); render(<ProgressDetails group="practiced" />); expect(await screen.findByText("word-0")).toBeVisible(); expect(screen.getByText("word-29")).toBeVisible(); expect(screen.queryByText("word-30")).not.toBeInTheDocument(); expect(screen.getByRole("navigation")).toBeVisible(); });
  it("creates varied snowflakes across the viewport", async () => { render(<Snowfall />); await waitFor(() => expect(document.querySelectorAll(".snowflake")).toHaveLength(44)); const styles = [...document.querySelectorAll<HTMLElement>(".snowflake")].map((flake) => `${flake.style.left}:${flake.style.width}:${flake.style.animationDuration}`); expect(new Set(styles).size).toBeGreaterThan(35); });
});
