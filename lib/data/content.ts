import type { CEFRLevel } from "@/lib/types/vocabulary";

export const scenarios = [
  ["introductions", "แนะนำตัว", "Nice to meet you. I’m…", "ยินดีที่ได้รู้จัก ฉันชื่อ…"],
  ["coworkers", "คุยกับเพื่อนร่วมงาน", "How is your day going?", "วันนี้เป็นอย่างไรบ้าง"],
  ["standup", "Daily stand-up", "Yesterday I finished…", "เมื่อวานฉันทำ…เสร็จ"],
  ["help", "ขอความช่วยเหลือ", "Could you help me with this?", "ช่วยฉันเรื่องนี้ได้ไหม"],
  ["technical-problem", "อธิบายปัญหาทางเทคนิค", "The app stops responding when…", "แอปหยุดตอบสนองเมื่อ…"],
  ["meeting", "นัดประชุม", "Are you available on Thursday?", "วันพฤหัสบดีคุณสะดวกไหม"],
  ["reschedule", "เลื่อนนัด", "Could we move this to Friday?", "เราเลื่อนไปวันศุกร์ได้ไหม"],
  ["work-chat", "เขียนแชตงาน", "Quick update: the task is done.", "อัปเดตสั้น ๆ: งานเสร็จแล้ว"],
  ["email", "เขียนอีเมล", "I’m writing to follow up on…", "ฉันเขียนมาเพื่อติดตามเรื่อง…"],
  ["interview", "สัมภาษณ์งาน", "One of my strengths is…", "จุดแข็งอย่างหนึ่งของฉันคือ…"],
  ["airport", "สนามบิน", "Where is the check-in counter?", "เคาน์เตอร์เช็กอินอยู่ที่ไหน"],
  ["immigration", "ตม.", "I’m here for a short holiday.", "ฉันมาเที่ยวระยะสั้น"],
  ["hotel", "โรงแรม", "I have a reservation under…", "ฉันจองไว้ในชื่อ…"],
  ["restaurant", "ร้านอาหาร", "Could I see the menu, please?", "ขอดูเมนูหน่อยได้ไหม"],
  ["train", "รถไฟและรถไฟฟ้า", "Does this train stop at…?", "รถไฟขบวนนี้จอดที่…ไหม"],
  ["directions", "ถามทาง", "How do I get to the station?", "ไปสถานีอย่างไร"],
  ["shopping", "ซื้อของ", "Do you have this in another size?", "มีไซซ์อื่นไหม"],
  ["emergency", "โรงพยาบาลและเหตุฉุกเฉิน", "I need medical help.", "ฉันต้องการความช่วยเหลือทางการแพทย์"],
] as const;

export const games = [
  ["match-meaning", "จับคู่คำกับความหมาย", "เชื่อมคำอังกฤษกับคำแปลไทย"],
  ["antonyms", "จับคู่คำตรงข้าม", "มองหาคำที่มีความหมายตรงข้าม"],
  ["odd-one-out", "เลือกคำที่ไม่เข้าพวก", "แยกคำที่อยู่คนละกลุ่ม"],
  ["scramble", "Spelling scramble", "เรียงตัวอักษรให้เป็นคำ"],
  ["missing-letters", "เติมตัวอักษรที่หายไป", "สะกดคำจากคำใบ้"],
  ["listen-select", "ฟังแล้วเลือกคำ", "ใช้เสียงจากอุปกรณ์ของคุณ"],
  ["speed-quiz", "Speed quiz", "ตอบให้แม่นในเวลาที่เลือก"],
  ["word-family", "Word family challenge", "เชื่อมคำในครอบครัวเดียวกัน"],
  ["confusing-words", "Confusing words battle", "แยกคำที่มักใช้สับสน"],
  ["sentence-puzzle", "Sentence puzzle", "เรียงคำเป็นประโยคธรรมชาติ"],
] as const;

const levels: CEFRLevel[] = ["A1", "A2", "B1", "B2", "C1", "C2"];
const readingKinds = ["บทสนทนาสั้น", "อีเมล", "เรื่องสั้น", "เนื้อหาการเดินทาง"];
export const readingLessons = levels.flatMap((level, levelIndex) => readingKinds.map((kind, index) => ({
  id: `reading-${level.toLowerCase()}-${index + 1}`, level, kind,
  title: `${kind}: ${["A small favor", "The changed plan", "A surprising message", "Finding the right platform"][index]}`,
  minutes: 2 + levelIndex,
  passage: `${[
    "Mina sees a note near the office door. The meeting will start ten minutes later, so she sends a short message to her team.",
    "Kai writes to confirm the new schedule. He explains the reason clearly and asks everyone to reply before noon.",
    "A quiet morning changes when an unexpected parcel arrives. The label offers one clue, but the sender remains a mystery.",
    "The display changes just before departure. Nira checks the train number, asks a member of staff, and reaches the new platform in time.",
  ][index]} ${[
    "The message uses short, familiar words.",
    "Everyone checks the details before making the next move.",
    "The people involved remain calm and decide what matters most.",
    "Although the change is inconvenient, careful communication prevents a larger problem.",
    "By responding thoughtfully, the group turns an uncertain moment into a practical lesson.",
    "The episode illustrates how precise language can reconcile competing priorities without unnecessary friction.",
  ][levelIndex]}`,
  question: "What is the main idea of this text?",
})));

const targets = ["help", "plan", "travel", "meeting", "clear", "change", "support", "arrive", "choose", "explain"];
const writingConstraints = ["ให้เหตุผลด้วย because", "ใช้ past tense", "ใช้คำถามสุภาพ", "ระบุเวลาให้ชัด", "เพิ่มคำคุณศัพท์หนึ่งคำ", "เขียนให้กระชับไม่เกิน 12 คำ", "ใช้ประธานเป็น we", "เชื่อมสองใจความด้วย but", "ใช้รูปปฏิเสธ", "ปิดท้ายอย่างเป็นมิตร"];
export const sentenceExercises = Array.from({ length: 150 }, (_, index) => ({ id: `sentence-${index + 1}`, mode: index % 8, target: targets[index % targets.length], prompt: `เขียนประโยคที่ใช้คำว่า “${targets[index % targets.length]}” ในสถานการณ์${scenarios[index % scenarios.length][1]} และ${writingConstraints[Math.floor(index / 18) % writingConstraints.length]}` }));
const listeningExtensions = ["Please let me know when you are ready.", "We can check the details together.", "I will send a short update this afternoon.", "Thank you for taking the time to help.", "Let us choose the clearest next step.", "Could you confirm that you understood?"];
export const listeningExercises = Array.from({ length: 100 }, (_, index) => ({ id: `listening-${index + 1}`, text: `${scenarios[index % scenarios.length][2]} ${listeningExtensions[Math.floor(index / 18)]}`, answer: `${scenarios[index % scenarios.length][3]} แล้วตามด้วยประโยคเสริมในบริบท` }));
const speakingExtensions = ["Please say it clearly.", "Give one short reason.", "Add a polite ending.", "Imagine you are speaking at work."];
export const speakingPrompts = Array.from({ length: 60 }, (_, index) => ({ id: `speaking-${index + 1}`, text: `${scenarios[index % scenarios.length][2]} ${speakingExtensions[Math.floor(index / 18)]}`, context: scenarios[index % scenarios.length][1] }));

export const songDemos = [
  ["Morning Window", "Morning light across my room\nA quiet day begins to bloom\nI take one breath and choose my way\nA little braver than yesterday"],
  ["City Steps", "Footsteps moving with the street\nDifferent stories when we meet\nEvery corner has a sound\nSmall discoveries all around"],
  ["Paper Plane", "Fold a hope into a plane\nLet it travel through the rain\nIf it lands beyond my view\nI will make another new"],
  ["After the Storm", "Clouds are leaving one by one\nSilver puddles catch the sun\nWe can start from where we stand\nDraw tomorrow in the sand"],
  ["Night Train", "Windows frame the passing lights\nQuiet towns and open nights\nI may not know where roads will bend\nStill I welcome every friend"],
  ["Good Enough Today", "I do not need a perfect line\nOne honest word will work just fine\nStep by step I learn to say\nI was good enough today"],
] as const;

export const curatedSets = [
  ["ways-of-seeing", "คำที่เกี่ยวกับการมอง", "see, look, watch, stare และ glance", "B1", "meaning"],
  ["suffix-tion", "คำลงท้ายด้วย -tion", "สังเกตรูปคำนามและจังหวะเสียง", "B2", "suffix"],
  ["affect-effect", "คำที่มักสับสน: affect และ effect", "แยกหน้าที่ verb และ noun", "B2", "confusing"],
  ["accept-except-expect", "คำสะกดคล้าย: accept, except, expect", "จำจากความหมายในบริบท", "B1", "spelling"],
  ["work-talk", "การพูดในที่ทำงาน", "วลีสั้น กระชับ และสุภาพ", "A2", "situation"],
  ["air-travel", "การเดินทางด้วยเครื่องบิน", "ตั้งแต่เช็กอินจนถึงรับกระเป๋า", "A2", "situation"],
] as const;
