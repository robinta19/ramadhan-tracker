"use client";

import { useState, useEffect } from "react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    LineChart,
    Line,
    AreaChart,
    Area
} from "recharts";
import { TrendingUp, Award, Calendar, Loader2, BookOpen, Flame, CheckCircle2 } from "lucide-react";
import axios from "axios";
import { cn } from "@/lib/utils";

export default function StatsPage() {
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState<any[]>([]);
    const [summary, setSummary] = useState({
        streak: 0,
        totalAyat: 0,
        completionRate: 0
    });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const { data: statsData } = await axios.get("/api/stats");
                setData(statsData);

                // Calculate summary
                const totalAyat = statsData.reduce((sum: number, d: any) => sum + d.ayat, 0);

                // Calculate streak (simple logic: consecutive fasting days)
                let streak = 0;
                for (let i = statsData.length - 1; i >= 0; i--) {
                    if (statsData[i].fasting) streak++;
                    else break;
                }

                // Completion rate (prayers)
                const totalPrayersPossible = statsData.length * 5;
                const totalPrayersDone = statsData.reduce((sum: number, d: any) => sum + d.prayers, 0);
                const completionRate = totalPrayersPossible > 0
                    ? Math.round((totalPrayersDone / totalPrayersPossible) * 100)
                    : 0;

                setSummary({ streak, totalAyat, completionRate });
            } catch (error) {
                console.error("Failed to fetch stats", error);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
                <Loader2 className="w-12 h-12 text-accent animate-spin" />
                <p className="text-white/40 font-bold italic">Menganalisis perjalanan spiritual Anda...</p>
            </div>
        );
    }

    return (
        <div className="space-y-10 pb-32 md:pb-10 pt-4 px-4 md:px-0 max-w-6xl mx-auto">
            <div className="px-1">
                <h2 className="text-3xl font-black text-slate-900 tracking-tighter uppercase">Statistik Ibadah</h2>
                <p className="text-accent font-black text-xs uppercase tracking-[0.3em] mt-1">Pantau Progres & Motivasi Spiritual Anda</p>
            </div>

            {/* Summary Grid - Premium Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {[
                    { label: "Streak Hari Ini", value: `${summary.streak} Hari`, icon: Flame, color: "text-orange-500", bg: "bg-orange-50", border: "border-orange-100" },
                    { label: "Total Tadarus", value: `${summary.totalAyat} Ayat`, icon: BookOpen, color: "text-blue-500", bg: "bg-blue-50", border: "border-blue-100" },
                    { label: "Shalat Wajib", value: `${summary.completionRate}%`, icon: CheckCircle2, color: "text-emerald-500", bg: "bg-emerald-50", border: "border-emerald-100" },
                ].map((stat, i) => (
                    <div key={i} className={cn("bg-white p-6 rounded-3xl border shadow-lg shadow-slate-200/50 flex items-center gap-5 transition-all hover:scale-[1.02]", stat.border)}>
                        <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center shadow-inner", stat.bg, stat.color)}>
                            <stat.icon size={28} fill="currentColor" />
                        </div>
                        <div>
                            <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest leading-none mb-1.5">{stat.label}</p>
                            <p className="text-2xl font-black text-slate-900 tracking-tighter">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {/* Quran Reading Chart */}
                <div className="bg-white p-8 rounded-4xl border border-slate-100 shadow-xl shadow-slate-200/50 space-y-8">
                    <div className="flex justify-between items-center">
                        <div>
                            <h3 className="text-xl font-black text-slate-900 tracking-tighter">Tren Membaca Quran</h3>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-0.5">Aktivitas 7 Hari Terakhir</p>
                        </div>
                        <div className="px-4 py-2 bg-blue-50 text-blue-500 text-[10px] font-black rounded-full uppercase tracking-widest border border-blue-100 shadow-inner">Ayat / Hari</div>
                    </div>
                    <div className="h-72 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorAyat" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#2563EB" stopOpacity={0.2} />
                                        <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" opacity={0.5} />
                                <XAxis
                                    dataKey="date"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: "#94A3B8", fontSize: 10, fontWeight: 800 }}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: "#94A3B8", fontSize: 10, fontWeight: 800 }}
                                />
                                <Tooltip
                                    contentStyle={{ backgroundColor: "rgba(255, 255, 255, 0.9)", backdropFilter: "blur(12px)", borderRadius: "20px", border: "1px solid #E2E8F0", boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)", fontWeight: 800, color: "#0F172A" }}
                                    itemStyle={{ color: "#0F172A" }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="ayat"
                                    stroke="#3B82F6"
                                    strokeWidth={4}
                                    fillOpacity={1}
                                    fill="url(#colorAyat)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Prayer Consistency Chart */}
                <div className="bg-white p-8 rounded-4xl border border-slate-100 shadow-xl shadow-slate-200/50 space-y-8">
                    <div className="flex justify-between items-center">
                        <div>
                            <h3 className="text-xl font-black text-slate-900 tracking-tighter">Konsistensi Shalat</h3>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-0.5">Wajib & Sunnah</p>
                        </div>
                        <div className="px-4 py-2 bg-accent/10 text-accent text-[10px] font-black rounded-full uppercase tracking-widest border border-accent/20 shadow-inner">Target 5 Waktu</div>
                    </div>
                    <div className="h-72 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" opacity={0.5} />
                                <XAxis
                                    dataKey="date"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: "#94A3B8", fontSize: 10, fontWeight: 800 }}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: "#94A3B8", fontSize: 10, fontWeight: 800 }}
                                    domain={[0, 5]}
                                />
                                <Tooltip
                                    contentStyle={{ backgroundColor: "rgba(255, 255, 255, 0.9)", backdropFilter: "blur(12px)", borderRadius: "20px", border: "1px solid #E2E8F0", boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)", fontWeight: 800, color: "#0F172A" }}
                                    itemStyle={{ color: "#0F172A" }}
                                />
                                <Bar
                                    dataKey="prayers"
                                    fill="#2DD4BF"
                                    radius={[8, 8, 0, 0]}
                                    barSize={24}
                                />
                                <Bar
                                    dataKey="sunnah"
                                    fill="#3B82F6"
                                    radius={[8, 8, 0, 0]}
                                    barSize={24}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Spiritual Insights Area - Premium Layout */}
            <div className="bg-white rounded-4xl p-10 text-slate-900 shadow-xl shadow-slate-200/50 relative overflow-hidden border border-slate-100">
                <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full -mr-32 -mt-32 blur-[100px] opacity-30" />
                </div>

                <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
                    <div className="relative group">
                        <div className="absolute inset-0 bg-accent/10 blur-2xl rounded-full scale-110 group-hover:scale-150 transition-transform duration-700" />
                        <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-3xl bg-accent text-white flex items-center justify-center shrink-0 shadow-2xl shadow-accent/20 transition-transform group-hover:rotate-6 duration-500 border border-accent/20">
                            <Award size={56} />
                        </div>
                    </div>

                    <div className="text-center md:text-left space-y-4">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/5 rounded-full border border-accent/10 shadow-inner">
                            <TrendingUp size={14} className="text-accent" />
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-accent">Wawasan Spiritual AI</span>
                        </div>
                        <h4 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tighter leading-none">Analisis Ibadah Anda</h4>
                        <p className="text-slate-500 font-bold leading-relaxed max-w-2xl text-base md:text-lg">
                            Berdasarkan aktivitas Anda minggu ini, konsistensi Shalat Subuh Anda sangat luar biasa! MashaAllah. Cobalah untuk menjaga ritme yang sama di waktu Dzuhur untuk menyempurnakan ibadah 5 waktu secara konsisten.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
