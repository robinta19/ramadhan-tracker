import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import dayjs from "dayjs";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Fetch user targets and current progress
  const [user, progress] = (await Promise.all([
    prisma.user.findUnique({
      where: { id: session.user.id },
      select: { targetKhatam: true, createdAt: true }
    }),
    prisma.quranProgress.findFirst({
      where: { userId: session.user.id },
      orderBy: { updatedAt: "desc" }
    })
  ])) as any;

  const targetKhatam = user?.targetKhatam || 1;
  const ramadanStart = dayjs("2026-02-18"); // Context: Ramadan 2026 start
  const ramadanEnd = ramadanStart.add(30, 'day');
  const today = dayjs();
  
  const daysLeft = Math.max(1, ramadanEnd.diff(today, 'day'));
  const totalAyat = 6236;
  const currentAyatRead = progress ? (progress.surah * 50) + progress.ayah : 0; // Simplified estimation for now
  
  const remainingAyat = Math.max(0, (totalAyat * targetKhatam) - currentAyatRead);
  const dailyTarget = Math.ceil(remainingAyat / daysLeft);

  return NextResponse.json({
    targetKhatam,
    daysLeft,
    dailyTarget,
    currentProgress: progress || { surah: 1, ayah: 1 },
    estimatedCompletion: ramadanEnd.format("YYYY-MM-DD"),
    summary: `Untuk mencapai target ${targetKhatam}x Khatam, Anda perlu membaca sekitar ${dailyTarget} ayat per hari.`
  });
}
