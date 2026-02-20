export const dynamic = "force-dynamic";

import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import Link from "next/link";
import {
    TrendingUp,
    BookOpen,
    Settings,
    ChevronRight,
    BookOpenCheck
} from "lucide-react";
import dayjs from "dayjs";
import PrayerTimes from "@/components/dashboard/PrayerTimes";
import RamadhanCalendar from "@/components/dashboard/RamadhanCalendar";
import AchievementsShowcase from "@/components/dashboard/AchievementsShowcase";
import AiCoach from "@/components/dashboard/AiCoach";
import { seedAchievements } from "@/lib/achievements";

export default async function DashboardPage() {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) return null;

    // Ensure achievements are seeded
    await seedAchievements();

    // Fetch stats and data from DB
    const trackers = await prisma.dailyTracker.findMany({
        where: { userId: session.user.id },
        orderBy: { date: "asc" }
    });

    const achievements = await prisma.userAchievement.findMany({
        where: { userId: session.user.id },
        include: { achievement: true }
    });

    const quranProgress = (await prisma.quranProgress.findFirst({
        where: { userId: session.user.id },
        orderBy: { updatedAt: "desc" }
    })) as any;

    const totalAyat = trackers.reduce((sum, t) => sum + t.ayatRead, 0);
    const completedDays = trackers.filter(t => t.puasa).length;

    // Ramadan start date - 2026-02-18 for this context
    const ramadanStart = "2026-02-18";
    const ramadanDay = dayjs().diff(dayjs(ramadanStart), "day") + 1;

    const stats = {
        ramadanDay: Math.max(1, Math.min(30, ramadanDay)),
        completedDays: completedDays,
        totalAyat: totalAyat,
    };

    return (
        <div className="space-y-8 pb-32 md:pb-10 pt-4 px-4 md:px-0 max-w-7xl mx-auto">
            {/* Top Greeting Section */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 px-1">
                <div>
                    <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter leading-none">
                        Selamat Datang, <span className="text-gradient-teal">{session?.user?.name?.split(" ")[0] || "Hamba Allah"}</span>!
                    </h2>
                    <p className="text-accent font-black mt-2 text-xs uppercase tracking-[0.4em] flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                        Ramadhan 1447H • {dayjs().format("D MMMM YYYY")}
                    </p>
                </div>

                <div className="flex items-center gap-3 w-full lg:w-auto">
                    <div className="flex-1 lg:flex-none h-16 glass-teal rounded-2xl px-8 flex items-center gap-4 border border-accent/10 shadow-lg shadow-accent/5">
                        <div className="w-10 h-10 rounded-full bg-accent text-white flex items-center justify-center shadow-inner">
                            <TrendingUp size={20} />
                        </div>
                        <div>
                            <p className="text-[10px] font-black uppercase text-slate-500 leading-none mb-1">Streak</p>
                            <p className="font-black text-slate-900 leading-none text-lg">12 Hari</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bento Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[minmax(180px,auto)]">

                {/* Main Ramadan Banner - Bento Centerpiece */}
                <div className="md:col-span-8 md:row-span-2 relative overflow-hidden glass-teal rounded-4xl p-8 md:p-16 text-slate-900 shadow-xl flex flex-col justify-end min-h-[450px] border border-accent/20">
                    <div className="absolute top-0 right-0 w-full h-full pointer-events-none">
                        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full -mr-32 -mt-32 blur-[120px]" />
                        <div className="absolute bottom-0 left-0 w-80 h-80 bg-white rounded-full -ml-32 -mb-32 blur-[100px] opacity-60" />
                    </div>

                    <div className="relative z-10 space-y-8">
                        <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent/10 rounded-full backdrop-blur-md border border-accent/10">
                            <span className="w-2 h-2 rounded-full bg-accent" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-accent">Hari Puasa ke-{stats.ramadanDay}</span>
                        </div>

                        <h3 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.9] max-w-xl">
                            Manfaatkan Setiap <span className="opacity-30">Detik</span> Keberkahan.
                        </h3>

                        <p className="text-slate-600 font-bold max-w-md text-xl leading-relaxed">
                            "Puasa adalah perisai, maka janganlah berkata-kata kotor dan berbuat bodoh."
                        </p>

                        <Link
                            href="/dashboard/tracker"
                            className="btn-premium w-fit mt-4 py-6 px-12 bg-accent text-white hover:bg-teal-700 transition-all shadow-xl shadow-accent/20"
                        >
                            Catat Amal Hari Ini
                            <ChevronRight size={24} />
                        </Link>
                    </div>
                </div>

                {/* Quick Stats - Bento Aside Top */}
                <div className="md:col-span-4 md:row-span-1 glass-dark rounded-4xl p-8 flex flex-col justify-between border-slate-200 shadow-xl">
                    <div className="flex justify-between items-start">
                        <div className="w-14 h-14 rounded-2xl bg-slate-50 text-accent flex items-center justify-center border border-slate-100 shadow-inner">
                            <BookOpenCheck size={28} />
                        </div>
                        <div className="text-right">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-2">Total Ayat</p>
                            <p className="text-4xl font-black text-slate-900 tracking-tighter leading-none">{stats.totalAyat}</p>
                        </div>
                    </div>
                    <div className="mt-6">
                        <div className="flex justify-between items-end mb-3">
                            <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">Progres Khatam</span>
                            <span className="text-sm font-black text-accent">{Math.round((stats.totalAyat / 6236) * 100)}%</span>
                        </div>
                        <div className="h-3 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200">
                            <div
                                className="h-full bg-accent rounded-full shadow-accent transition-all duration-1000"
                                style={{ width: `${(stats.totalAyat / 6236) * 100}%` }}
                            />
                        </div>
                    </div>
                </div>

                {/* Quran Shortcut - Bento Aside Bottom */}
                <div className="md:col-span-4 md:row-span-1 bg-linear-to-br from-teal-400 to-teal-600 rounded-4xl p-8 text-white relative group overflow-hidden shadow-xl">
                    <div className="relative z-10 h-full flex flex-col justify-between">
                        <div>
                            <p className="text-[10px] font-black uppercase tracking-widest text-white/80 mb-2">Lanjutkan Tadarus</p>
                            <h4 className="text-3xl font-black tracking-tighter leading-none mb-1">Surah {quranProgress?.surahName || "Al-Fatihah"}</h4>
                        </div>
                        <Link
                            href={quranProgress?.surah ? `/dashboard/quran/${quranProgress.surah}` : `/dashboard/quran`}
                            className="bg-white text-slate-900 rounded-2xl p-4 flex items-center justify-between transition-all hover:scale-[1.02] shadow-xl"
                        >
                            <span className="text-xs font-black uppercase tracking-widest">Mulai Membaca</span>
                            <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center">
                                <ChevronRight size={20} />
                            </div>
                        </Link>
                    </div>
                    <div className="absolute -right-8 -bottom-8 w-40 h-40 bg-white/20 rounded-full group-hover:scale-125 transition-transform duration-700 blur-2xl" />
                </div>

                {/* Grid Widgets Middle Row */}
                <div className="md:col-span-6 md:row-span-2">
                    <RamadhanCalendar trackers={trackers} startDate={ramadanStart} />
                </div>

                <div className="md:col-span-6 md:row-span-2">
                    <AiCoach />
                </div>

                {/* Bottom Wide Row */}
                <div className="md:col-span-8 md:row-span-1">
                    <AchievementsShowcase achievements={achievements} />
                </div>

                <div className="md:col-span-4 md:row-span-1">
                    <div className="glass-dark h-full flex flex-col justify-center gap-6 p-10 rounded-4xl border border-slate-200 text-slate-900 shadow-xl">
                        <div className="flex items-center gap-5">
                            <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center text-accent border border-slate-100 shadow-inner">
                                <Settings size={28} />
                            </div>
                            <div>
                                <h4 className="text-2xl font-black tracking-tighter">Pengaturan</h4>
                                <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Atur target profil</p>
                            </div>
                        </div>
                        <Link href="/dashboard/settings" className="w-full h-16 btn-premium bg-slate-900 text-white rounded-2xl flex items-center justify-center font-black text-[10px] uppercase tracking-[0.3em] transition-all hover:scale-[1.02] shadow-lg shadow-slate-200">
                            Buka Pengaturan
                        </Link>
                    </div>
                </div>

                {/* Prayer Times - Full Width Mobile, Specific Grid Desktop */}
                <div className="md:col-span-12">
                    <PrayerTimes />
                </div>
            </div>
        </div>
    );
}
