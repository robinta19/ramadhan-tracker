import { Bell, Target, Sparkles, ChevronRight } from "lucide-react";
import SurahListClient from "@/components/quran/SurahListClient";
import Link from "next/link";

async function getSurahs() {
    try {
        const res = await fetch("https://equran.id/api/v2/surat", {
            next: { revalidate: 3600 }
        });
        if (!res.ok) return [];
        const data = await res.json();
        return data.data || [];
    } catch (error) {
        console.error("Error fetching surahs:", error);
        return [];
    }
}

export default async function QuranPage() {
    const surahs = await getSurahs();

    return (
        <div className="space-y-8 pb-32 md:pb-10 pt-4 px-4 md:px-0 max-w-6xl mx-auto">
            {/* Header */}
            <div className="flex justify-between items-center px-1">
                <div>
                    <h2 className="text-4xl font-black text-slate-900 tracking-tighter uppercase">Al-Qur'anul Karim</h2>
                    <p className="text-accent font-black text-[10px] uppercase tracking-[0.3em] mt-1">Lanjutkan Tadarus & Capai Target</p>
                </div>
                <button className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-accent transition-colors shadow-sm">
                    <Bell size={24} />
                </button>
            </div>

            {/* Khatam Planner Banner - Premium Redesign */}
            <Link href="/dashboard/quran/khatam" className="block relative bg-white rounded-[3.5rem] p-8 md:p-14 text-slate-900 overflow-hidden shadow-xl group transition-all hover:shadow-2xl border border-slate-100">
                <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full -mr-20 -mt-20 blur-[120px] opacity-30" />
                    <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent-pink rounded-full -ml-20 -mb-20 blur-[120px] opacity-10" />
                </div>

                <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-12">
                    <div className="space-y-6 text-center md:text-left max-w-xl">
                        <div className="inline-flex items-center gap-3 px-4 py-2 bg-accent/10 rounded-full border border-accent/20">
                            <Target size={18} className="text-accent animate-pulse" />
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-accent">Target Khatam Ramadhan</span>
                        </div>
                        <h3 className="text-4xl md:text-6xl font-black tracking-tighter leading-[0.9]">Atur Jadwal <br /><span className="text-gradient-teal">Tadarus Cerdas.</span></h3>
                        <p className="text-slate-500 font-medium text-lg leading-relaxed">Gunakan asisten AI untuk membagi target bacaan Anda secara otomatis setiap harinya agar khatam tepat waktu.</p>
                    </div>

                    <div className="relative group/icon">
                        <div className="absolute inset-0 bg-accent/10 blur-3xl rounded-full scale-150 group-hover/icon:scale-200 transition-transform duration-700" />
                        <div className="relative w-32 h-32 md:w-44 md:h-44 rounded-[2.5rem] bg-white border border-slate-100 flex items-center justify-center group-hover:rotate-6 transition-all duration-500 shadow-xl overflow-hidden">
                            <div className="absolute inset-0 bg-linear-to-br from-accent/5 to-transparent" />
                            <Sparkles size={64} className="text-accent relative z-10 group-hover:scale-110 transition-transform" fill="currentColor" />
                        </div>
                        <div className="absolute -bottom-4 -right-4 w-16 h-16 rounded-3xl bg-slate-900 flex items-center justify-center text-white shadow-2xl group-hover:scale-110 transition-all duration-300">
                            <ChevronRight size={32} strokeWidth={3} />
                        </div>
                    </div>
                </div>
            </Link>

            <div className="mt-8">
                <SurahListClient initialSurahs={surahs} />
            </div>
        </div>
    );
}
