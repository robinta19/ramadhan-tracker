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

  // Get last 30 days of data
  const thirtyDaysAgo = dayjs().subtract(30, "day").toDate();

  const trackers = await prisma.dailyTracker.findMany({
    where: {
      userId: session.user.id,
      date: { gte: thirtyDaysAgo },
    },
    orderBy: { date: "asc" },
  });

  const stats = trackers.map((t) => {
    const prayerCount = [t.subuh, t.dzuhur, t.ashar, t.maghrib, t.isya].filter(Boolean).length;
    const sunnahCount = [t.tarawih, t.tahajud, t.witir, t.dhuha].filter(Boolean).length;

    return {
      date: dayjs(t.date).format("DD MMM"),
      prayers: prayerCount,
      sunnah: sunnahCount,
      ayat: t.ayatRead,
      fasting: t.puasa ? 1 : 0,
      sedekah: t.sedekah,
    };
  });

  return NextResponse.json(stats);
}
