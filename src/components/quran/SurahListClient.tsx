"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Mic, Book, ChevronRight, Filter } from "lucide-react";
import { cn } from "@/lib/utils";

interface Surah {
    nomor: number;
    nama: string;
    namaLatin: string;
    jumlahAyat: number;
    tempatTurun: string;
    arti: string;
    deskripsi: string;
}

export default function SurahListClient({ initialSurahs }: { initialSurahs: Surah[] }) {
    const [searchQuery, setSearchQuery] = useState("");
    const [activeCategory, setActiveCategory] = useState("All Surahs");

    const categories = ["All Surahs", "Mekkah", "Madinah"];

    const filteredSurahs = initialSurahs.filter((surah) => {
        const matchesSearch = surah.namaLatin.toLowerCase().includes(searchQuery.toLowerCase()) ||
            surah.nama.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = activeCategory === "All Surahs" || surah.tempatTurun === activeCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="space-y-10">
            {/* Search & Categories */}
            <div className="space-y-6">
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="relative flex-1 group">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-accent transition-colors" size={24} />
                        <input
                            type="text"
                            placeholder="Cari Nama Surah..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-white h-16 md:h-20 pl-16 pr-8 rounded-3xl border border-slate-200 focus:border-accent/40 outline-none font-bold text-slate-900 placeholder:text-slate-200 transition-all shadow-xl shadow-slate-200/50"
                        />
                    </div>
                    <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar md:pb-0">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={cn(
                                    "px-8 py-4 rounded-2xl text-[10px] uppercase tracking-[0.2em] font-black transition-all whitespace-nowrap border",
                                    activeCategory === cat
                                        ? "bg-slate-900 text-white border-slate-900 shadow-xl shadow-slate-200"
                                        : "bg-white text-slate-400 border-slate-200 hover:text-slate-900 shadow-sm"
                                )}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Surah Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredSurahs.map((surah) => (
                    <Link
                        key={surah.nomor}
                        href={`/dashboard/quran/${surah.nomor}`}
                        className="group relative bg-white min-h-[180px] p-8 rounded-4xl border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-500 overflow-hidden"
                    >
                        {/* Decorative Background */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-bl-4xl group-hover:bg-accent/10 transition-colors" />

                        <div className="relative z-10 h-full flex flex-col justify-between">
                            <div className="flex items-start justify-between">
                                <div className="flex items-center gap-5">
                                    <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-accent font-black text-sm shadow-inner group-hover:bg-accent group-hover:text-white group-hover:border-accent transition-all duration-500">
                                        {surah.nomor}
                                    </div>
                                    <div className="space-y-1">
                                        <h4 className="text-2xl font-black text-slate-900 tracking-tighter group-hover:text-accent transition-colors">
                                            {surah.namaLatin}
                                        </h4>
                                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                            {surah.tempatTurun} • {surah.jumlahAyat} AYAT
                                        </p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-3xl font-arabic text-slate-900 group-hover:text-accent transition-colors">{surah.nama}</p>
                                </div>
                            </div>

                            <div className="pt-6 flex items-center justify-between border-t border-slate-50 mt-auto">
                                <p className="text-xs font-bold text-slate-300 capitalize italic">{surah.arti}</p>
                                <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-accent opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                                    Mulai Baca <ChevronRight size={14} strokeWidth={3} />
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

            {filteredSurahs.length === 0 && (
                <div className="py-32 flex flex-col items-center gap-6 text-center bg-white rounded-4xl border border-slate-100 shadow-xl shadow-slate-200/50">
                    <div className="w-24 h-24 rounded-full bg-slate-50 flex items-center justify-center text-slate-200 animate-pulse border border-slate-100">
                        <Filter size={48} />
                    </div>
                    <div className="space-y-2">
                        <p className="text-2xl font-black text-slate-900 tracking-tighter">Surah Tidak Ditemukan</p>
                        <p className="text-slate-400 font-bold max-w-xs mx-auto">Coba gunakan kata kunci lain untuk mencari surah favoritmu.</p>
                    </div>
                </div>
            )}
        </div>
    );
}
