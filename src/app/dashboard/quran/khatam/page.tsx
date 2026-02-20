"use client";

import { useState, useEffect } from "react";
import { BookOpen, Target, Calendar, ChevronLeft, Sparkles, TrendingUp, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import axios from "axios";
import Link from "next/link";

export default function KhatamPage() {
    const [plan, setPlan] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPlan = async () => {
            try {
                const { data } = await axios.get("/api/quran/khatam-plan");
                setPlan(data);
            } catch (err) {
                console.error("Failed to fetch plan", err);
            } finally {
                setLoading(false);
            }
        };
        fetchPlan();
    }, []);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[400px] animate-pulse">
                <div className="w-12 h-12 bg-primary/20 rounded-2xl mb-4" />
                <div className="h-4 w-32 bg-slate-100 rounded mb-2" />
                <div className="h-3 w-48 bg-slate-50 rounded" />
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto space-y-6 md:space-y-8 pb-32 px-4 md:px-0">
            {/* Header */}
            <div className="flex items-center gap-4">
                <Link href="/dashboard/quran" className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-white shadow-sm flex items-center justify-center text-slate-400 border border-slate-200 hover:text-slate-900 hover:border-slate-300 transition-all">
                    <ChevronLeft size={24} />
                </Link>
                <div>
                    <h2 className="text-xl md:text-2xl font-black text-slate-900 leading-tight">Khatam Planner</h2>
                    <p className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-widest">Plan your Ramadan journey</p>
                </div>
            </div>

            {/* Target Card */}
            <div className="bg-slate-900 rounded-[2rem] md:rounded-[2.5rem] p-8 md:p-10 text-white relative overflow-hidden shadow-xl shadow-slate-200 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="relative z-10 space-y-6">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 text-[10px] font-black uppercase tracking-widest">
                        <Target size={14} className="text-accent" />
                        Target: {plan?.targetKhatam}x Khatam
                    </div>
                    <h3 className="text-2xl md:text-4xl font-black leading-tight tracking-tighter">
                        {plan?.summary}
                    </h3>
                    <div className="flex items-center gap-4">
                        <div className="space-y-1">
                            <p className="text-white/40 text-[10px] uppercase font-black tracking-widest">Remaining Days</p>
                            <p className="text-xl font-black">{plan?.daysLeft} Days</p>
                        </div>
                        <div className="w-px h-10 bg-white/10" />
                        <div className="space-y-1">
                            <p className="text-white/40 text-[10px] uppercase font-black tracking-widest">Completion Date</p>
                            <p className="text-xl font-black">20 Mar 2026</p>
                        </div>
                    </div>
                </div>
                <div className="relative flex justify-center md:justify-end">
                    <div className="w-32 h-32 md:w-48 md:h-48 rounded-full border-8 border-white/5 flex items-center justify-center relative">
                        <div className="text-center">
                            <p className="text-3xl md:text-6xl font-black text-accent tracking-tighter">{plan?.dailyTarget}</p>
                            <p className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.2em] opacity-40">Ayat / Day</p>
                        </div>
                        <div className="absolute inset-0 border-8 border-accent rounded-full border-t-transparent -rotate-45 shadow-lg shadow-accent/20" />
                    </div>
                </div>

                {/* Decorative */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full -mr-32 -mt-32 blur-3xl opacity-30" />
            </div>

            {/* Daily Suggestions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/50 space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center shadow-lg shadow-orange-100/50 mb-2 border border-orange-100">
                        <TrendingUp size={24} />
                    </div>
                    <h4 className="text-lg font-black text-slate-900 tracking-tighter">Posisi Saat Ini</h4>
                    <p className="text-slate-500 font-medium text-sm leading-relaxed">
                        Terakhir dibaca: <span className="font-black text-slate-900 leading-none">Surah {plan?.currentProgress?.surah}, Ayat {plan?.currentProgress?.ayah}</span>
                    </p>
                    <Link href={`/dashboard/quran/${plan?.currentProgress?.surah}`} className="inline-flex items-center gap-2 text-accent font-black text-xs uppercase tracking-widest group">
                        Lanjut Membaca
                        <Sparkles size={14} className="group-hover:rotate-12 transition-transform" />
                    </Link>
                </div>

                <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/50 space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-green-50 text-green-600 flex items-center justify-center shadow-lg shadow-green-100/50 mb-2 border border-green-100">
                        <CheckCircle2 size={24} />
                    </div>
                    <h4 className="text-lg font-black text-slate-900 tracking-tighter">Rencana Rekomendasi</h4>
                    <p className="text-slate-500 font-medium text-sm leading-relaxed">
                        Baca <span className="font-black text-green-600">~{Math.ceil(plan?.dailyTarget / 5)} Ayat</span> setiap setelah sholat 5 waktu untuk mencapai target Anda dengan mudah.
                    </p>
                </div>
            </div>

            {/* Quick Tips */}
            <div className="bg-slate-50 p-6 md:p-8 rounded-[2rem] border border-slate-100 shadow-inner">
                <h5 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 mb-4">Tips Cerdas</h5>
                <ul className="space-y-4">
                    <li className="flex gap-4 text-sm font-bold text-slate-600 italic leading-relaxed">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                        "Gunakan aplikasi di pagi hari setelah Subuh untuk mendapatkan fokus terbaik."
                    </li>
                    <li className="flex gap-4 text-sm font-bold text-slate-600 italic leading-relaxed">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                        "Dengarkan audio saat bepergian untuk tetap terhubung dengan ayat-ayat Allah."
                    </li>
                </ul>
            </div>
        </div>
    );
}
