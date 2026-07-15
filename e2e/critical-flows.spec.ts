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
test("เล่นเกมจบและเล่นรอบใหม่ได้คำใหม่ทั้งชุด", async ({ page }) => { await page.goto("/games/match-meaning"); const play = async () => { const words: string[] = []; for (let round = 0; round < 5; round += 1) { words.push((await page.locator(".MuiCard-root h1").textContent()) ?? ""); await page.locator(".MuiCard-root button").first().click(); await page.getByRole("button", { name: round === 4 ? "ดูคะแนน" : "ข้อต่อไป" }).click(); } return words; }; const first = await play(); await expect(page.getByText(/^\d+ คะแนน$/)).toBeVisible(); await page.getByRole("button", { name: "เล่นอีกครั้งด้วยคำใหม่" }).click(); const second = await play(); expect(first.filter((word) => second.includes(word))).toEqual([]); });
test("export progress", async ({ page }) => { await page.goto("/settings"); const download = page.waitForEvent("download"); await page.getByRole("button", { name: "Export JSON" }).click(); expect((await download).suggestedFilename()).toMatch(/aquavocab-progress/); });
test("mobile เปิดเมนูเพิ่มเติมและเข้าหน้าที่ซ่อนไว้ได้", async ({ page }) => { await page.setViewportSize({ width: 320, height: 700 }); await page.goto("/"); const more = page.getByRole("button", { name: "เพิ่มเติม" }); await expect(more).toHaveAttribute("aria-expanded", "false"); await more.click(); await expect(page.getByRole("heading", { name: "เมนูเพิ่มเติม" })).toBeVisible(); for (const name of ["ทบทวน", "สร้างประโยค", "Song Lab", "ความก้าวหน้า", "ตั้งค่า"]) await expect(page.getByRole("link", { name })).toBeVisible(); await page.getByRole("link", { name: "Song Lab" }).click(); await expect(page).toHaveURL(/\/songs$/); await expect(page.getByRole("button", { name: "เพิ่มเติม" })).toHaveAttribute("aria-current", "page"); });
test("vocabulary ใช้งานได้บน mobile", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/vocabulary");

  await expect(page.getByLabel(/ค้นหาคำศัพท์/)).toBeVisible();
  await expect(page.getByText("5,200 ผลลัพธ์")).toBeVisible();
  await expect(page.getByText(/\[object Object\]/)).toHaveCount(0);

  const firstWord = page.getByRole("heading", { name: "about", exact: true });
  await expect(firstWord).toBeVisible();
  expect((await firstWord.boundingBox())?.y).toBeLessThan(700);

  const filters = page.getByRole("button", { name: "ตัวกรองเพิ่มเติม" });
  await expect(filters).toHaveAttribute("aria-expanded", "false");
  await filters.click();
  await expect(filters).toHaveAttribute("aria-expanded", "true");

  await expect(page.locator("body").evaluate((body) => body.scrollWidth <= 320)).resolves.toBe(true);
});
test("input ขนาดมาตรฐานและหน้ามี gutter ทุก breakpoint", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/vocabulary");

  const search = page.getByLabel("ค้นหาคำศัพท์หรือคำแปลไทย");
  const level = page.locator(".MuiSelect-select:visible").first();
  await expect(search.locator("..")).toHaveCSS("height", "56px");
  await expect(level.locator("..")).toHaveCSS("height", "56px");
  const searchBox = await search.locator("..").boundingBox();
  const levelBox = await level.locator("..").boundingBox();
  expect((levelBox?.y ?? 0) - ((searchBox?.y ?? 0) + (searchBox?.height ?? 0))).toBeGreaterThanOrEqual(16);

  await page.goto("/practice/listening");
  await expect(page.getByLabel("พิมพ์ประโยคที่ได้ยิน").locator("..")).toHaveCSS("height", "56px");
  await expect(page.locator(".MuiSelect-select:visible").first().locator("..")).toHaveCSS("height", "56px");
  const desktopMain = await page.locator("main").boundingBox();
  const desktopCard = await page.locator(".MuiCard-root").first().boundingBox();
  expect((desktopCard?.x ?? 0) - (desktopMain?.x ?? 0)).toBeGreaterThanOrEqual(32);

  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/practice/listening");
  expect((await page.locator(".MuiCard-root").first().boundingBox())?.x).toBeGreaterThanOrEqual(20);
  await expect(page.locator("body").evaluate((body) => body.scrollWidth <= 320)).resolves.toBe(true);
});
test("surface และกลุ่มปุ่มไม่โค้งหรือติดกันเกินไปบน mobile", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/vocabulary/words/about");

  await expect(page.locator(".MuiCard-root").first()).toHaveCSS("border-radius", "12px");
  await expect(page.getByRole("button", { name: "บันทึกคำนี้" })).toHaveCSS("border-radius", "8px");

  const actionButtons = page.getByRole("button").filter({ hasText: /บันทึกคำนี้|รู้แล้ว|ยังไม่แม่น/ });
  const boxes = await actionButtons.evaluateAll((buttons) => buttons.map((button) => {
    const { top, bottom } = button.getBoundingClientRect();
    return { top, bottom };
  }));
  const lastRowTop = Math.max(...boxes.map((box) => box.top));
  const previousRowBottom = Math.max(...boxes.filter((box) => box.top < lastRowTop).map((box) => box.bottom));
  expect(lastRowTop - previousRowBottom).toBeGreaterThanOrEqual(8);
  await expect(page.locator("body").evaluate((body) => body.scrollWidth <= 320)).resolves.toBe(true);

  await page.goto("/vocabulary/sets/ways-of-seeing");
  await expect(page.locator("body").evaluate((body) => body.scrollWidth <= 320)).resolves.toBe(true);
});
test("ไม่มี API key แล้ว Song Lab ยังใช้ได้", async ({ page }) => { await page.goto("/songs"); await expect(page.getByText("Morning light across my room")).toBeVisible(); await page.getByRole("tab", { name: /Provider/ }).click(); await expect(page.getByText(/ยังไม่ได้เชื่อมต่อ provider/)).toBeVisible(); });
test("speech ไม่รองรับแล้วหน้าไม่ crash", async ({ page }) => { await page.addInitScript(() => { Object.defineProperty(window, "SpeechRecognition", { value: undefined }); Object.defineProperty(window, "webkitSpeechRecognition", { value: undefined }); }); await page.goto("/practice/speaking"); await expect(page.getByText(/ไม่รองรับ Speech Recognition/)).toBeVisible(); });
test("offline fallback เปิดได้", async ({ page }) => { await page.goto("/offline.html"); await expect(page.getByText("ตอนนี้ออฟไลน์อยู่")).toBeVisible(); });
