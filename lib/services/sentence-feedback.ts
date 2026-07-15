import { normalizeText } from "@/lib/services/text";

export type SentenceFeedback = { good: string[]; improve: string[]; suggestion: string; explanation: string };

export function checkSentence(value: string, targetWord: string): SentenceFeedback {
  const text = value.trim();
  const words = text.split(/\s+/).filter(Boolean);
  const improve: string[] = [];
  if (!/^[A-Z]/.test(text)) improve.push("เริ่มประโยคด้วยตัวพิมพ์ใหญ่");
  if (!/[.!?]$/.test(text)) improve.push("เติมเครื่องหมายวรรคตอนท้ายประโยค");
  if (/\s{2,}/.test(value)) improve.push("ลบช่องว่างที่ซ้ำกัน");
  if (words.length < 4) improve.push("ลองเพิ่มรายละเอียดให้ประโยคสมบูรณ์ขึ้น");
  if (!new RegExp(`\\b${targetWord}\\b`, "i").test(normalizeText(text))) improve.push(`ใช้คำเป้าหมาย “${targetWord}” ในประโยค`);
  if (!/\b(i|you|we|they|he|she|it|the|a|an|[A-Z][a-z]+)\b/i.test(text)) improve.push("ตรวจว่าประโยคมีประธานชัดเจน");
  if (!/\b(am|is|are|was|were|be|have|has|had|do|does|did|can|will|should|would|[a-z]+(?:ed|ing|s))\b/i.test(text)) improve.push("ตรวจว่าประโยคมีกริยา");
  return {
    good: [words.length >= 4 ? "สื่อความหมายเป็นประโยคได้" : "เริ่มใช้คำศัพท์ด้วยตัวเองแล้ว", ...(improve.some((item) => item.includes("คำเป้าหมาย")) ? [] : ["ใช้คำเป้าหมายได้ถูกจุด"])],
    improve,
    suggestion: `I use ${targetWord} in a clear sentence.`,
    explanation: improve.length ? "ปรับทีละจุดแล้วลองอ่านออกเสียงอีกครั้งได้เลย" : "โครงสร้างพื้นฐานครบและอ่านเข้าใจง่าย",
  };
}
