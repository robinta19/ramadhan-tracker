import { NextResponse } from "next/server";
import axios from "axios";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const surah = searchParams.get("surah");

  const baseUrl = "https://equran.id/api/v2/surat";
  const url = surah ? `${baseUrl}/${surah}` : baseUrl;

  try {
    const response = await axios.get(url);
    // EQuran v2 returns { code, message, data }
    return NextResponse.json(response.data);
  } catch (error: any) {
    console.error("Quran API Proxy Error:", error.message);
    return NextResponse.json({ error: "Failed to fetch Quran data" }, { status: 500 });
  }
}
