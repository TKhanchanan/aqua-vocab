import { NextResponse } from "next/server";
import { LicensedLyricsProvider } from "@/lib/services/lyrics-provider";

export const runtime = "nodejs";
export async function GET(request: Request) {
  const endpoint = process.env.LYRICS_PROVIDER_URL; const key = process.env.LYRICS_PROVIDER_KEY;
  if (!endpoint || !key) return NextResponse.json({ available: false, results: [], message: "ยังไม่ได้เชื่อมต่อผู้ให้บริการเนื้อเพลงแบบมีสิทธิ์" });
  const query = new URL(request.url).searchParams.get("q")?.trim();
  if (!query) return NextResponse.json({ available: true, results: [] });
  try { return NextResponse.json({ available: true, results: await new LicensedLyricsProvider(endpoint, key).search(query) }); }
  catch { return NextResponse.json({ available: false, results: [], message: "ติดต่อผู้ให้บริการเนื้อเพลงไม่สำเร็จ" }, { status: 503 }); }
}
