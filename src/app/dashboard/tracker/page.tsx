"use client";

import Link from "next/link";
import { useTrackerStore } from "@/lib/store";
import { useEffect } from "react";
import dayjs from "dayjs";
import { cn } from "@/lib/utils";
import {
    ChevronLeft,
    Save,
    Star,
    Moon,
    CheckCircle2,
    Book,
    Trophy,
    Clock,
    BookOpen,
    Heart,
    Loader2
} from "lucide-react";
import { toast } from "sonner";

export default function TrackerPage() {
    const { currentTracker, fetchTracker, updateField, saveTracker, loading } = useTrackerStore();
    const today = dayjs().format("YYYY-MM-DD");

    useEffect(() => {
        fetchTracker(today);
    }, [fetchTracker, today]);

    if (!currentTracker && loading) {
        return (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
                <div className="w-16 h-16 rounded-full border-4 border-slate-200 border-t-accent animate-spin" />
                <p className="text-slate-400 font-bold italic">Memuat perjalanan Anda...</p>
            </div>
        );
    }

    const tracker = currentTracker || {
        date: today,
        puasa: false,
        subuh: false,
        dzuhur: false,
        ashar: false,
        maghrib: false,
        isya: false,
        tarawih: false,
        tahajud: false,
        witir: false,
        dhuha: false,
        sedekah: 0,
        dzikirPagi: false,
        dzikirPetang: false,
        ayatRead: 0,
    };

    const prayers = [
        { id: "subuh", label: "Subuh", icon: Moon },
        { id: "dzuhur", label: "Dzuhur", icon: Star },
        { id: "ashar", label: "Ashar", icon: Star },
        { id: "maghrib", label: "Maghrib", icon: Moon },
        { id: "isya", label: "Isya", icon: Moon },
    ];

    const sunnah = [
        { id: "tarawih", label: "Tarawih", icon: Trophy },
        { id: "tahajud", label: "Tahajud", icon: Clock },
        { id: "witir", label: "Witir", icon: Moon },
        { id: "dhuha", label: "Dhuha", icon: Star },
    ];

    const dzikir = [
        { id: "dzikirPagi", label: "Dzikir Pagi", icon: Star },
        { id: "dzikirPetang", label: "Dzikir Petang", icon: Moon },
    ];

    const wajibScore =
        prayers.filter(p => (tracker as any)[p.id]).length +
        (tracker.puasa ? 1 : 0);

    const wajibMax = prayers.length + 1; // 5 sholat + 1 puasa
    const progressPercent = Math.round((wajibScore / wajibMax) * 100);

    return (
        <div className="space-y-8 md:space-y-12 pb-32 md:pb-10 pt-4 px-2 md:px-0 max-w-6xl mx-auto">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 px-2">
                <div className="flex items-center gap-4">
                    <Link href="/dashboard" className="lg:hidden w-11 h-11 rounded-2xl bg-white/80 backdrop-blur-xl flex items-center justify-center text-slate-400 border border-slate-200 hover:text-slate-900 transition-colors">
                        <ChevronLeft size={22} />
                    </Link>
                    <div>
                        <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tighter">Tracker Harian</h2>
                        <p className="text-accent font-black mt-1 uppercase text-[10px] tracking-[0.3em] flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                            {dayjs().format("dddd, D MMM YYYY")}
                        </p>
                    </div>
                </div>
                <button
                    onClick={async () => {
                        await saveTracker();
                        toast.success("Jurnal ibadah berhasil disimpan!");
                    }}
                    disabled={loading}
                    className="btn-premium w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-slate-900 text-white shadow-xl shadow-slate-200 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {loading ? <Loader2 size={20} className="animate-spin" /> : <Save size={20} />}
                    <span>{loading ? "Menyimpan..." : "Simpan Perubahan"}</span>
                </button>
            </div>

            {/* Progress Overview Card - Premium Glass */}
            <div className="relative overflow-hidden glass-teal rounded-4xl p-8 md:p-12 text-slate-900 shadow-xl flex flex-col md:flex-row items-center justify-between gap-10 border border-accent/20">
                <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
                    <div className="absolute top-0 right-0 w-80 h-80 bg-white rounded-full -mr-20 -mt-20 blur-3xl opacity-40" />
                </div>

                <div className="relative z-10 space-y-6 text-center md:text-left">
                    <h3 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tighter leading-tight">MashaAllah,<br /><span className="text-accent">Semangat Hari Ini!</span></h3>
                    <p className="text-slate-600 font-bold max-w-sm text-lg leading-relaxed">
                        {progressPercent === 100
                            ? "Sempurna! Semua shalat wajib telah tertunaikan. Semoga Allah memberkahi langkah Anda."
                            : "Setiap amalan kecil yang konsisten sangat dicintai Allah. Ayo penuhi target hari ini!"}
                    </p>
                </div>

                <div className="relative w-40 h-40 md:w-48 md:h-48 flex items-center justify-center shrink-0 scale-110 md:scale-100">
                    <svg
                        viewBox="0 0 160 160"
                        className="w-full h-full -rotate-90"
                    >
                        <circle
                            cx="80"
                            cy="80"
                            r="70"
                            className="fill-none stroke-accent/5 stroke-[12]"
                        />
                        <circle
                            cx="80"
                            cy="80"
                            r="70"
                            className="fill-none stroke-accent stroke-[12] transition-all duration-1000"
                            strokeDasharray={440}
                            strokeDashoffset={440 - (440 * progressPercent) / 100}
                            strokeLinecap="round"
                        />
                    </svg>

                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-3xl md:text-4xl font-black text-slate-900">
                            {progressPercent}%
                        </span>
                        <span className="text-[10px] font-black opacity-40 uppercase tracking-widest text-slate-500">
                            Selesai
                        </span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
                {/* Puasa & Obligatory */}
                <div className="space-y-6">
                    <div className="flex items-center gap-3 px-2">
                        <div className="w-3 h-3 rounded-full bg-accent" />
                        <h3 className="text-xl font-black text-slate-900 tracking-tighter uppercase">Puasa & Shalat Wajib</h3>
                    </div>

                    <label
                        className={cn(
                            "flex items-center justify-between p-8 rounded-4xl border-2 transition-all duration-500 cursor-pointer group",
                            tracker.puasa
                                ? "bg-accent/5 border-accent shadow-lg shadow-accent/5"
                                : "glass-dark border-slate-200 hover:border-accent/20"
                        )}
                    >
                        <div className="flex items-center gap-5">
                            <div className={cn(
                                "w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500 shrink-0 shadow-sm border",
                                tracker.puasa ? "bg-accent text-white border-accent scale-110 rotate-3 shadow-lg shadow-accent/20" : "bg-slate-50 text-slate-200 border-slate-100"
                            )}>
                                <CheckCircle2 size={32} />
                            </div>
                            <div>
                                <h4 className={cn("font-black text-xl tracking-tighter", tracker.puasa ? "text-accent" : "text-slate-900")}>Berpuasa</h4>
                                <p className={cn("text-[10px] font-black uppercase tracking-[0.2em]", tracker.puasa ? "text-accent/60" : "text-slate-400")}>Catat keberhasilan puasa</p>
                            </div>
                        </div>
                        <input
                            type="checkbox"
                            className="hidden"
                            checked={tracker.puasa}
                            onChange={(e) => updateField("puasa", e.target.checked)}
                        />
                        <div className={cn(
                            "w-10 h-10 rounded-xl border-2 flex items-center justify-center transition-all shrink-0 shadow-inner",
                            tracker.puasa ? "bg-slate-900 border-slate-900 text-white scale-110" : "border-slate-200"
                        )}>
                            {tracker.puasa && <CheckCircle2 size={24} strokeWidth={4} />}
                        </div>
                    </label>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {prayers.map((prayer) => {
                            const isChecked = (tracker as any)[prayer.id];
                            return (
                                <label
                                    key={prayer.id}
                                    className={cn(
                                        "flex items-center gap-4 p-5 rounded-3xl transition-all duration-300 cursor-pointer border",
                                        isChecked
                                            ? "bg-slate-900 text-white shadow-xl shadow-slate-200 scale-[1.02] z-10 border-slate-900"
                                            : "glass-dark border-slate-200 hover:border-accent/20"
                                    )}
                                >
                                    <div className={cn(
                                        "w-11 h-11 rounded-2xl flex items-center justify-center transition-all shrink-0 border",
                                        isChecked ? "bg-white/10 text-white border-white/10" : "bg-slate-50 text-slate-300 border-slate-100"
                                    )}>
                                        <prayer.icon size={20} />
                                    </div>
                                    <span className={cn("font-black text-sm tracking-tight flex-1", isChecked ? "text-white" : "text-slate-900")}>
                                        {prayer.label}
                                    </span>
                                    <input
                                        type="checkbox"
                                        className="hidden"
                                        checked={isChecked}
                                        onChange={(e) => updateField(prayer.id as any, e.target.checked)}
                                    />
                                    <div className={cn(
                                        "w-6 h-6 rounded-lg border flex items-center justify-center transition-all shrink-0",
                                        isChecked ? "bg-accent border-accent text-white" : "border-slate-200"
                                    )}>
                                        {isChecked && <CheckCircle2 size={12} strokeWidth={4} />}
                                    </div>
                                </label>
                            );
                        })}
                    </div>
                </div>

                {/* Sunnah & Quran */}
                <div className="space-y-6">
                    <div className="flex items-center gap-3 px-2">
                        <div className="w-3 h-3 rounded-full bg-accent" />
                        <h3 className="text-xl font-black text-slate-900 tracking-tighter uppercase">Sunnah & Tilawah</h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {sunnah.map((s) => {
                            const isChecked = (tracker as any)[s.id];
                            return (
                                <label
                                    key={s.id}
                                    className={cn(
                                        "flex items-center gap-4 p-6 rounded-3xl border transition-all duration-500 cursor-pointer",
                                        isChecked
                                            ? "bg-accent text-white shadow-xl shadow-accent/10 scale-[1.02] border-accent"
                                            : "glass-dark border-slate-200 hover:border-accent/20"
                                    )}
                                >
                                    <div className={cn(
                                        "w-12 h-12 rounded-2xl flex items-center justify-center transition-all shrink-0 border",
                                        isChecked ? "bg-white/20 text-white border-white/10" : "bg-slate-50 text-slate-300 border-slate-100"
                                    )}>
                                        <s.icon size={22} />
                                    </div>
                                    <span className={cn("font-black text-sm tracking-tight flex-1", isChecked ? "text-white" : "text-slate-900")}>
                                        {s.label}
                                    </span>
                                    <input
                                        type="checkbox"
                                        className="hidden"
                                        checked={isChecked}
                                        onChange={(e) => updateField(s.id as any, e.target.checked)}
                                    />
                                </label>
                            );
                        })}
                    </div>

                    <div className="glass-dark p-8 rounded-3xl border border-slate-200 space-y-6 shadow-xl shadow-slate-200/50">
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 rounded-2xl bg-accent text-white flex items-center justify-center shadow-lg shadow-accent/20 shrink-0">
                                <BookOpen size={28} />
                            </div>
                            <div>
                                <h4 className="font-black text-xl text-slate-900 tracking-tighter leading-none mb-1">Tilawah Al-Qur'an</h4>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Catat jumlah ayat hari ini</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 w-full">
                            <input
                                type="number"
                                value={tracker.ayatRead}
                                onChange={(e) => updateField("ayatRead", parseInt(e.target.value) || 0)}
                                className="w-full bg-white border border-slate-200 h-16 px-6 rounded-2xl font-black text-3xl text-slate-900 outline-none focus:ring-4 focus:ring-accent/10 focus:border-accent/30 transition-all text-center"
                            />
                            <div className="w-16 h-16 rounded-2xl bg-slate-900 flex items-center justify-center text-white font-black text-sm tracking-widest shrink-0 shadow-lg">
                                AYAT
                            </div>
                        </div>
                    </div>

                    {/* Dzikir & Sedekah Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="glass-dark p-8 rounded-4xl border border-slate-200 space-y-6 shadow-xl shadow-slate-200/50">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-slate-50 text-accent flex items-center justify-center shrink-0 border border-slate-100 shadow-inner">
                                    <Moon size={22} fill="currentColor" />
                                </div>
                                <h4 className="text-lg font-black text-slate-900 tracking-tighter">Dzikir Pagi/Petang</h4>
                            </div>
                            <div className="grid grid-cols-1 gap-3">
                                {dzikir.map((d) => {
                                    const isChecked = (tracker as any)[d.id];
                                    return (
                                        <button
                                            key={d.id}
                                            onClick={() => updateField(d.id as any, !isChecked)}
                                            className={cn(
                                                "w-full flex items-center justify-between p-4 rounded-2xl border transition-all text-[10px] font-black uppercase tracking-[0.2em]",
                                                isChecked ? "bg-accent border-accent text-white shadow-lg shadow-accent/10" : "bg-slate-50 border-slate-100 text-slate-400"
                                            )}
                                        >
                                            {d.label}
                                            {isChecked && <CheckCircle2 size={16} />}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="glass-dark p-8 rounded-4xl border border-slate-200 space-y-6 shadow-xl shadow-slate-200/50">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-slate-50 text-accent-pink flex items-center justify-center shrink-0 border border-slate-100 shadow-inner">
                                    <Heart size={22} fill="currentColor" />
                                </div>
                                <h4 className="text-lg font-black text-slate-900 tracking-tighter">Sedekah</h4>
                            </div>
                            <div className="relative">
                                <span className="absolute left-6 top-1/2 -translate-y-1/2 text-[10px] font-black text-slate-400 tracking-widest">RP</span>
                                <input
                                    type="number"
                                    value={tracker.sedekah}
                                    onChange={(e) => updateField("sedekah", parseFloat(e.target.value) || 0)}
                                    className="w-full bg-white border border-slate-200 h-16 pl-14 pr-6 rounded-2xl font-black text-xl text-slate-900 outline-none focus:border-accent/30 transition-all placeholder:text-slate-200"
                                    placeholder="0"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
