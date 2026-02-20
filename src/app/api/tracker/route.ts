import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import dayjs from "dayjs";
import { checkAndAwardAchievements } from "@/lib/achievements";

export async function GET(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const dateStr = searchParams.get("date") || dayjs().format("YYYY-MM-DD");
  const date = dayjs(dateStr).startOf("day").toDate();

  let tracker = await prisma.dailyTracker.findUnique({
    where: {
      userId_date: {
        userId: session.user.id,
        date: date,
      },
    },
  });

  if (!tracker) {
    tracker = await prisma.dailyTracker.create({
      data: {
        userId: session.user.id,
        date: date,
      },
    });
  }

  return NextResponse.json(tracker);
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const data = await request.json();
  const { id, ...updateData } = data;

  if (updateData.date) {
    updateData.date = dayjs(updateData.date).startOf("day").toDate();
  }

  const tracker = await prisma.dailyTracker.upsert({
    where: {
      userId_date: {
        userId: session.user.id,
        date: updateData.date,
      },
    },
    update: updateData,
    create: {
      ...updateData,
      userId: session.user.id,
    },
  });

  // Check achievements after update
  const newlyEarned = await checkAndAwardAchievements(session.user.id);

  return NextResponse.json({ ...tracker, newlyEarned });
}
