"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ChevronLeft, Search, Play, Pause, Share2, Heart, BookOpen, ChevronDown, MessageSquare, CheckCircle2, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import axios from "axios";
import { toast } from "sonner";

interface Ayat {
    nomorAyat: number;
    teksArab: string;
    teksLatin: string;
    teksIndonesia: string;
    audio: { [key: string]: string };
}

interface Surah {
    nomor: number;
    nama: string;
    namaLatin: string;
    jumlahAyat: number;
    tempatTurun: string;
    arti: string;
    deskripsi: string;
    ayat: Ayat[];
}

const QARIS = [
    { id: "01", name: "Al-Juhany" },
    { id: "02", name: "Al-Qasim" },
    { id: "03", name: "As-Sudais" },
    { id: "04", name: "Al-Dossari" },
    { id: "05", name: "Al-Afasy" },
];

export default function SurahDetailClient({ surah }: { surah: Surah }) {
    const [playingAyat, setPlayingAyat] = useState<number | null>(null);
    const [selectedQari, setSelectedQari] = useState("01");
    const [bookmarks, setBookmarks] = useState<any[]>([]);
    const [tafsirs, setTafsirs] = useState<{ [key: number]: string }>({});
    const [loadingTafsir, setLoadingTafsir] = useState<number | null>(null);
    const [lastRead, setLastRead] = useState<{ surah: number, ayah: number } | null>(null);
    const [isSavingProgress, setIsSavingProgress] = useState<number | null>(null);
    const [isBookmarking, setIsBookmarking] = useState<number | null>(null);
    const audioRefs = useRef<{ [key: number]: HTMLAudioElement | null }>({});

    useEffect(() => {
        const fetchUserData = async () => {
            try {
                const [bRes, pRes] = await Promise.all([
                    axios.get("/api/bookmarks"),
                    axios.get("/api/quran/progress")
                ]);
                setBookmarks(bRes.data);
                if (pRes.data) setLastRead({ surah: pRes.data.surah, ayah: pRes.data.ayah });
            } catch (error) {
                console.error("Failed to fetch user data", error);
            }
        };
        fetchUserData();
    }, []);

    const markAsRead = async (nomorAyat: number) => {
        setIsSavingProgress(nomorAyat);
        try {
            await axios.post("/api/quran/progress", {
                surah: surah.nomor,
                surahName: surah.namaLatin,
                ayah: nomorAyat,
                juz: 1 // Default to 1, API can refine this
            });
            setLastRead({ surah: surah.nomor, ayah: nomorAyat });
        } catch (error: any) {
            console.error("Failed to mark as read", error);
            const msg = error.response?.data?.message || error.response?.data?.error || "Gagal menyimpan progres";
            toast.error(msg);
        } finally {
            setIsSavingProgress(null);
        }
    };

    const togglePlay = (nomorAyat: number) => {
        const audio = audioRefs.current[nomorAyat];
        if (!audio) return;

        if (playingAyat === nomorAyat) {
            audio.pause();
            setPlayingAyat(null);
        } else {
            if (playingAyat !== null && audioRefs.current[playingAyat]) {
                audioRefs.current[playingAyat]?.pause();
            }
            audio.load(); // Load to apply new Qari audio if changed
            audio.play();
            setPlayingAyat(nomorAyat);
        }
    };

    const toggleBookmark = async (nomorAyat: number) => {
        setIsBookmarking(nomorAyat);
        const existing = bookmarks.find(b => b.surah === surah.nomor && b.ayah === nomorAyat);
        if (existing) {
            try {
                await axios.delete(`/api/bookmarks?id=${existing.id}`);
                setBookmarks(bookmarks.filter(b => b.id !== existing.id));
            } catch (error) {
                console.error("Failed to remove bookmark", error);
            } finally {
                setIsBookmarking(null);
            }
        } else {
            try {
                const { data } = await axios.post("/api/bookmarks", {
                    surah: surah.nomor,
                    ayah: nomorAyat,
                });
                setBookmarks([...bookmarks, data]);
            } catch (error) {
                console.error("Failed to add bookmark", error);
            } finally {
                setIsBookmarking(null);
            }
        }
    };

    const showTafsir = async (nomorAyat: number) => {
        if (tafsirs[nomorAyat]) {
            // Already loaded, just toggle if we want, or keep shown.
            // For now, let's just show it.
            return;
        }

        setLoadingTafsir(nomorAyat);
        try {
            const { data } = await axios.get(`https://equran.id/api/v2/tafsir/${surah.nomor}`);
            const tafsirAyat = data.data.tafsir.find((t: any) => t.ayat === nomorAyat);
            if (tafsirAyat) {
                setTafsirs({ ...tafsirs, [nomorAyat]: tafsirAyat.teks });
            }
        } catch (error) {
            console.error("Failed to fetch tafsir", error);
        } finally {
            setLoadingTafsir(null);
        }
    };

    const handleShare = (nomorAyat: number) => {
        const text = `${surah.namaLatin} Ayat ${nomorAyat}\n\n${surah.ayat.find(a => a.nomorAyat === nomorAyat)?.teksArab}\n\nRead more on ImanTrack.`;
        navigator.clipboard.writeText(text);
        alert("Text copied to clipboard!");
    };

    const isBookmarked = (nomorAyat: number) => {
        return bookmarks.some(b => b.surah === surah.nomor && b.ayah === nomorAyat);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6 md:space-y-8 pb-32 px-4 md:px-0">
            {/* Top Navigation */}
            <div className="flex justify-between items-center sticky top-0 md:top-8 z-50 bg-white/80 backdrop-blur-xl py-3 md:py-4 rounded-3xl md:px-4 -mx-2 md:mx-0 border border-slate-100 shadow-xl shadow-slate-200/50">
                <div className="flex items-center gap-3 md:gap-4 pl-2 md:pl-0">
                    <Link href="/dashboard/quran" className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-white shadow-sm flex items-center justify-center text-slate-400 border border-slate-200 hover:text-slate-900 hover:border-slate-300 transition-all">
                        <ChevronLeft size={24} />
                    </Link>
                    <div>
                        <h2 className="text-lg md:text-xl font-black text-slate-900 leading-tight">Quran</h2>
                        <p className="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-widest">{surah.namaLatin}</p>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <div className="relative group">
                        <button className="flex items-center gap-2 h-10 md:h-12 px-4 rounded-xl md:rounded-2xl bg-white shadow-sm text-slate-600 border border-slate-200 font-bold text-xs">
                            {QARIS.find(q => q.id === selectedQari)?.name}
                            <ChevronDown size={14} />
                        </button>
                        <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-2xl border border-slate-100 shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 overflow-hidden">
                            {QARIS.map(q => (
                                <button
                                    key={q.id}
                                    onClick={() => setSelectedQari(q.id)}
                                    className={cn(
                                        "w-full px-5 py-3 text-left text-sm font-bold transition-colors",
                                        selectedQari === q.id ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-50"
                                    )}
                                >
                                    {q.name}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Surah Hero Card */}
            <div className="bg-slate-900 rounded-[2rem] md:rounded-[2.5rem] p-8 md:p-10 text-center relative overflow-hidden shadow-xl shadow-slate-200">
                <div className="relative z-10 space-y-4">
                    <h3 className="text-3xl md:text-5xl font-black text-accent tracking-tighter">{surah.nama}</h3>
                    <h4 className="text-xl md:text-3xl font-black text-white tracking-tighter">{surah.namaLatin}</h4>
                    <div className="flex items-center justify-center gap-3">
                        <span className="px-4 py-2 rounded-full bg-white/10 text-white text-[10px] md:text-xs font-black uppercase tracking-widest border border-white/10">
                            {surah.jumlahAyat} Ayat
                        </span>
                        <span className="px-4 py-2 rounded-full bg-white/10 text-white text-[10px] md:text-xs font-black uppercase tracking-widest border border-white/10">
                            {surah.tempatTurun}
                        </span>
                    </div>
                </div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full -mr-32 -mt-32 blur-3xl opacity-50" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24 blur-2xl opacity-30" />
            </div>

            {/* Ayat List */}
            <div className="space-y-4 md:space-y-6">
                {surah.ayat.map((a) => (
                    <div key={a.nomorAyat} className="bg-white rounded-[1.5rem] md:rounded-[2rem] border border-slate-100 shadow-lg shadow-slate-200/50 overflow-hidden hover:shadow-xl transition-all p-6 md:p-8 space-y-6 md:space-y-8">
                        {/* Ayat Header */}
                        <div className="flex justify-between items-center bg-slate-50/50 -mx-6 md:-mx-8 -mt-6 md:-mt-8 px-6 md:px-8 py-3 md:py-4 border-b border-slate-100">
                            <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-slate-900 text-white flex items-center justify-center font-black text-xs md:text-sm shadow-lg shadow-slate-200">
                                {a.nomorAyat}
                            </div>
                            <div className="flex gap-2 md:gap-4">
                                <button
                                    onClick={() => togglePlay(a.nomorAyat)}
                                    className={cn(
                                        "transition-colors",
                                        playingAyat === a.nomorAyat ? "text-accent" : "text-slate-400 hover:text-accent"
                                    )}
                                >
                                    {playingAyat === a.nomorAyat ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
                                </button>
                                <audio
                                    ref={el => { audioRefs.current[a.nomorAyat] = el; }}
                                    onEnded={() => setPlayingAyat(null)}
                                >
                                    <source src={a.audio[selectedQari]} type="audio/mpeg" />
                                </audio>
                                <button
                                    onClick={() => showTafsir(a.nomorAyat)}
                                    className={cn(
                                        "transition-colors",
                                        tafsirs[a.nomorAyat] ? "text-accent" : "text-slate-200 hover:text-accent"
                                    )}
                                >
                                    <MessageSquare size={20} />
                                </button>
                                <button
                                    onClick={() => handleShare(a.nomorAyat)}
                                    className="text-slate-200 hover:text-accent transition-colors"
                                >
                                    <Share2 size={20} />
                                </button>
                                <button
                                    onClick={() => toggleBookmark(a.nomorAyat)}
                                    disabled={isBookmarking === a.nomorAyat}
                                    className={cn(
                                        "transition-colors disabled:opacity-50",
                                        isBookmarked(a.nomorAyat) ? "text-red-500 fill-red-500" : "text-slate-200 hover:text-red-500"
                                    )}
                                >
                                    {isBookmarking === a.nomorAyat ? <Loader2 size={20} className="animate-spin" /> : <Heart size={20} />}
                                </button>
                                <button
                                    onClick={() => markAsRead(a.nomorAyat)}
                                    disabled={isSavingProgress === a.nomorAyat}
                                    className={cn(
                                        "transition-colors disabled:opacity-50",
                                        lastRead?.surah === surah.nomor && lastRead?.ayah === a.nomorAyat
                                            ? "text-green-500"
                                            : "text-slate-200 hover:text-green-500"
                                    )}
                                    title="Mark as last read"
                                >
                                    {isSavingProgress === a.nomorAyat ? <Loader2 size={20} className="animate-spin" /> : <CheckCircle2 size={20} fill={lastRead?.surah === surah.nomor && lastRead?.ayah === a.nomorAyat ? "white" : "none"} />}
                                </button>
                            </div>
                        </div>

                        {/* Arabic Text */}
                        <div className="text-right">
                            <p className="text-3xl md:text-5xl font-arabic leading-[4rem] md:leading-[5.5rem] text-slate-900 drop-shadow-xs" dir="rtl">
                                {a.teksArab}
                            </p>
                        </div>

                        {/* Translation & Transliteration */}
                        <div className="space-y-4 md:space-y-6">
                            <div className="space-y-3">
                                <p className="text-accent text-[11px] md:text-sm font-black italic leading-relaxed uppercase tracking-widest leading-relaxed">
                                    {a.teksLatin}
                                </p>
                                <div className="relative pl-4 md:pl-6 border-l-4 border-slate-100">
                                    <p className="text-slate-600 text-sm md:text-lg font-bold leading-relaxed">
                                        {a.teksIndonesia}
                                    </p>
                                </div>
                            </div>

                            {/* Tafsir */}
                            {tafsirs[a.nomorAyat] && (
                                <div className="p-5 md:p-8 rounded-3xl bg-slate-50 border border-slate-100 space-y-4 shadow-inner">
                                    <div className="flex items-center gap-3 text-slate-900 font-black text-xs uppercase tracking-[0.2em]">
                                        <div className="w-8 h-8 rounded-lg bg-accent text-white flex items-center justify-center shadow-lg shadow-accent/20">
                                            <BookOpen size={16} />
                                        </div>
                                        <span>Tafsir Lengkap</span>
                                    </div>
                                    <p className="text-slate-600 text-sm md:text-base leading-relaxed whitespace-pre-line font-medium">
                                        {tafsirs[a.nomorAyat]}
                                    </p>
                                </div>
                            )}
                            {loadingTafsir === a.nomorAyat && (
                                <div className="flex items-center gap-2 text-slate-400 font-bold italic text-sm animate-pulse">
                                    <MessageSquare size={16} />
                                    <span>Loading tafsir...</span>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
