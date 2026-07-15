import { expect, test } from "@playwright/test";

const browserErrors = new WeakMap<object, string[]>();
test.beforeEach(async ({ page }) => {
  const errors: string[] = [];
  browserErrors.set(page, errors);
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  await page.addInitScript(() => {
    if (!sessionStorage.getItem("aquavocab:e2e-ready")) {
      localStorage.clear();
      sessionStorage.setItem("aquavocab:e2e-ready", "1");
    }
  });
  await page.goto("/");
});
test.afterEach(async ({ page }) => { expect(browserErrors.get(page) ?? [], "browser console/page errors").toEqual([]); });

test("ผู้ใช้ใหม่เลือกเป้าหมายและเริ่มบทเรียน", async ({ page }) => { await page.getByRole("button", { name: "5 คำ", exact: true }).click(); await page.getByRole("button", { name: /พร้อมแล้ว/ }).click(); await page.getByRole("link", { name: /เรียนต่อจากเดิม/ }).click(); await expect(page).toHaveURL(/learn/); });
test("เรียนคำศัพท์ ตอบผิด และทบทวนคำผิด", async ({ page }) => { await page.goto("/review"); await page.getByRole("button", { name: "ดูคำตอบ" }).click(); await page.getByRole("button", { name: "จำไม่ได้" }).click(); await expect(page.getByText(/คำที่ 2|จบรอบแล้ว/)).toBeVisible(); });
test("ตรวจประโยคแล้วข้อความยังอยู่", async ({ page }) => { await page.goto("/sentence-builder"); const input = page.getByLabel("พิมพ์คำตอบภาษาอังกฤษ"); await input.fill("I can help my team."); await page.getByRole("button", { name: "ตรวจคำตอบ" }).click(); await expect(input).toHaveValue("I can help my team."); });
test("refresh แล้ว draft ยังอยู่", async ({ page }) => { await page.goto("/sentence-builder"); const input = page.getByLabel("พิมพ์คำตอบภาษาอังกฤษ"); await input.fill("We plan the meeting today."); await page.waitForTimeout(500); await page.reload(); await expect(input).toHaveValue("We plan the meeting today."); });
test("เล่นเกมจบและ score ถูกต้อง", async ({ page }) => { await page.goto("/games/match-meaning"); for (let round = 0; round < 5; round += 1) { const answers = ["มาถึง", "เงียบ", "เป็นประโยชน์", "ตารางเวลา", "ยืนยัน"]; await page.getByRole("button", { name: answers[round], exact: true }).click(); await page.getByRole("button", { name: round === 4 ? "ดูคะแนน" : "ข้อต่อไป" }).click(); } await expect(page.getByText("50 คะแนน")).toBeVisible(); });
test("export progress", async ({ page }) => { await page.goto("/settings"); const download = page.waitForEvent("download"); await page.getByRole("button", { name: "Export JSON" }).click(); expect((await download).suggestedFilename()).toMatch(/aquavocab-progress/); });
test("vocabulary ใช้งานได้บน mobile", async ({ page }) => { await page.setViewportSize({ width: 320, height: 700 }); await page.goto("/vocabulary"); await expect(page.getByLabel(/ค้นหาคำศัพท์/)).toBeVisible(); await expect(page.locator("body").evaluate((body) => body.scrollWidth <= 320)).resolves.toBe(true); });
test("ไม่มี API key แล้ว Song Lab ยังใช้ได้", async ({ page }) => { await page.goto("/songs"); await expect(page.getByText("Morning light across my room")).toBeVisible(); await page.getByRole("tab", { name: /Provider/ }).click(); await expect(page.getByText(/ยังไม่ได้เชื่อมต่อ provider/)).toBeVisible(); });
test("speech ไม่รองรับแล้วหน้าไม่ crash", async ({ page }) => { await page.addInitScript(() => { Object.defineProperty(window, "SpeechRecognition", { value: undefined }); Object.defineProperty(window, "webkitSpeechRecognition", { value: undefined }); }); await page.goto("/practice/speaking"); await expect(page.getByText(/ไม่รองรับ Speech Recognition/)).toBeVisible(); });
test("offline fallback เปิดได้", async ({ page }) => { await page.goto("/offline.html"); await expect(page.getByText("ตอนนี้ออฟไลน์อยู่")).toBeVisible(); });
