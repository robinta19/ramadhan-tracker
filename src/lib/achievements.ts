import prisma from "./prisma";

export const ACHIEVEMENTS = [
    {
        id: "first-step",
        title: "First Step",
        description: "Your first entry in the Ramadhan Tracker!",
        icon: "✨",
        type: "INITIAL",
        requirement: 1
    },
    {
        id: "streak-3",
        title: "Starting Strong",
        description: "Fast for 3 days in a row.",
        icon: "🔥",
        type: "STREAK",
        requirement: 3
    },
    {
        id: "quran-100",
        title: "Devout Reader",
        description: "Read a total of 100 ayat.",
        icon: "📖",
        type: "QURAN",
        requirement: 100
    },
    {
        id: "charity-heart",
        title: "Generous Heart",
        description: "Make your first sedekah entry.",
        icon: "❤️",
        type: "CHARITY",
        requirement: 1
    }
];

export async function seedAchievements() {
    for (const ach of ACHIEVEMENTS) {
        await prisma.achievement.upsert({
            where: { id: ach.id },
            update: ach,
            create: ach
        });
    }
}

export async function checkAndAwardAchievements(userId: string) {
    const trackers = await prisma.dailyTracker.findMany({
      where: { userId },
      orderBy: { date: "asc" }
    });

    if (trackers.length === 0) return [];

    const earnedIds = (await prisma.userAchievement.findMany({
        where: { userId },
        select: { achievementId: true }
    })).map(a => a.achievementId);

    const newlyEarned = [];

    // 1. First Step
    if (!earnedIds.includes("first-step") && trackers.length >= 1) {
        newlyEarned.push("first-step");
    }

    // 2. Streak 3
    if (!earnedIds.includes("streak-3")) {
        let maxStreak = 0;
        let currentStreak = 0;
        trackers.forEach(t => {
            if (t.puasa) currentStreak++;
            else {
                maxStreak = Math.max(maxStreak, currentStreak);
                currentStreak = 0;
            }
        });
        maxStreak = Math.max(maxStreak, currentStreak);
        if (maxStreak >= 3) newlyEarned.push("streak-3");
    }

    // 3. Quran 100
    if (!earnedIds.includes("quran-100")) {
        const totalAyat = trackers.reduce((sum, t) => sum + t.ayatRead, 0);
        if (totalAyat >= 100) newlyEarned.push("quran-100");
    }

    // 4. Charity Heart
    if (!earnedIds.includes("charity-heart")) {
        const totalSedekah = trackers.filter(t => t.sedekah > 0).length;
        if (totalSedekah >= 1) newlyEarned.push("charity-heart");
    }

    // Award newly earned
    for (const achId of newlyEarned) {
        await prisma.userAchievement.create({
            data: {
                userId,
                achievementId: achId
            }
        });
    }

    return newlyEarned;
}
