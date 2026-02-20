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

  const progress = await prisma.quranProgress.findFirst({
    where: { userId: session.user.id }
  });

  return NextResponse.json(progress || { surah: 1, ayah: 1, juz: 1 });
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { surah, surahName, ayah, juz } = await request.json();
    const userId = session.user.id;

    console.log(`Saving progress for user ${userId}: Surah ${surah} (${surahName}), Ayah ${ayah}`);

    // Verify user exists in DB (especially after reset)
    const dbUser = await prisma.user.findUnique({ where: { id: userId } });
    if (!dbUser) {
        console.error(`User ${userId} not found in database!`);
        return NextResponse.json({ error: "User not found. Please log out and log in again." }, { status: 404 });
    }

    // Find existing progress first
    const existingProgress = await prisma.quranProgress.findFirst({
      where: { userId }
    });

    let progress;
    if (existingProgress) {
        progress = await prisma.quranProgress.update({
            where: { id: existingProgress.id },
            data: { 
                surah, 
                surahName, 
                ayah, 
                juz 
            } as any
        });
    } else {
        progress = await prisma.quranProgress.create({
            data: {
                userId,
                surah,
                surahName,
                ayah,
                juz
            } as any
        });
    }

    // Also update total ayat read in DailyTracker for today
    const today = dayjs().startOf("day").toDate();

    console.log(`Updating DailyTracker for user ${userId} on ${today.toISOString()}`);

    await prisma.dailyTracker.upsert({
      where: {
        userId_date: {
          userId: session.user.id,
          date: today,
        },
      },
      update: {
        ayatRead: { increment: 1 } 
      },
      create: {
        userId: session.user.id,
        date: today,
        ayatRead: 1,
      },
    });

    return NextResponse.json(progress);
  } catch (error: any) {
    console.error("FATAL Quran progress error:", error);
    return NextResponse.json({ 
      error: "Internal Server Error", 
      message: error.message,
      code: error.code, // Prisma error code
      meta: error.meta  // Prisma error meta
    }, { status: 500 });
  }
}
