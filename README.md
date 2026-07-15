# AquaVocab

AquaVocab คือ PWA เรียนภาษาอังกฤษแบบ local-first สำหรับมือถือ ไม่มีระบบสมัครสมาชิก ฐานข้อมูล หรือ authentication ข้อมูลความก้าวหน้า SRS คำที่บันทึก draft และการตั้งค่าเก็บใน `localStorage` ภายใต้ namespace `aquavocab:*`

## เริ่มใช้งาน

ต้องใช้ Node.js 20.9+ และ pnpm 10+

```bash
pnpm install
pnpm dev
```

เปิด `http://localhost:3000`

## Quality gates

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm data:validate
pnpm build
pnpm test:e2e
```

ข้อมูลที่ generate แล้วอยู่ใน `public/data/` แยกตาม CEFR เพื่อให้ client โหลดเฉพาะ chunk ที่ต้องใช้ Pipeline ต้นทางอยู่ใน `scripts/build-vocabulary.ts`; กำหนด path ของ snapshot ด้วย `LEXITRON_CSV`, `CEFR_CSV`, `CEFR_WORDS_CSV`, และ `CEFR_POS_CSV` แล้วรัน `pnpm data:build` ดูแหล่งข้อมูลและเงื่อนไขใน [ATTRIBUTIONS.md](./ATTRIBUTIONS.md)

## Optional environment variables

คัดลอก `.env.example` เป็น `.env.local` เมื่อมี provider ที่ได้รับสิทธิ์แล้วเท่านั้น Core app และ Song Lab แบบ demo/user-paste ทำงานโดยไม่ต้องมีตัวแปรเหล่านี้

- `LYRICS_PROVIDER_URL`, `LYRICS_PROVIDER_KEY` — provider เนื้อเพลงแบบมีสิทธิ์
- `AI_FEEDBACK_ENABLED`, `OPENAI_API_KEY` — สงวนไว้สำหรับ feedback แบบ opt-in; ปิดเป็นค่าเริ่มต้นและไม่มี secret ส่งไป client

ห้าม commit `.env.local` หรือ key จริง

## Browser limitations

- Text-to-Speech และรายชื่อเสียงขึ้นกับระบบปฏิบัติการ/เบราว์เซอร์
- Speech Recognition รองรับไม่เท่ากัน บาง browser ต้องออนไลน์ ระบบจึงมีโหมดอ่านตามโดยไม่ให้คะแนน
- PWA/service worker ทำงานเต็มรูปแบบบน HTTPS หรือ localhost; external lyrics และ provider ภายนอกไม่ทำงานเมื่อออฟไลน์
- Speech matching score เปรียบเทียบข้อความที่ได้ยินเท่านั้น ไม่ใช่การประเมินสำเนียงระดับมืออาชีพ

## Deploy บน Vercel

1. Push repository ขึ้น Git provider
2. Import project ใน Vercel (Framework Preset: Next.js)
3. ใช้ `pnpm install` และ `pnpm build` ตามค่าอัตโนมัติ
4. ไม่ต้องตั้ง environment variable สำหรับ core app; เพิ่ม Lyrics provider เฉพาะเมื่อมีสิทธิ์ใช้งาน

แอปไม่เขียนไฟล์ถาวรบน serverless และ build ผ่านได้โดยไม่มี external API key
