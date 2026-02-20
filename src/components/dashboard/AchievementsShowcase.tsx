"use client";

import { Award } from "lucide-react";
import { cn } from "@/lib/utils";

interface AchievementsShowcaseProps {
    achievements: any[];
}

export default function AchievementsShowcase({ achievements }: AchievementsShowcaseProps) {
    if (achievements.length === 0) return null;

    return (
        <div className="glass-dark p-8 rounded-4xl border border-slate-200 shadow-xl shadow-slate-200/50 space-y-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-accent text-white flex items-center justify-center shadow-lg shadow-accent/20 border border-accent/20">
                        <Award size={32} />
                    </div>
                    <div>
                        <h3 className="text-2xl font-black text-slate-900 tracking-tighter">Lencana Ramadhan</h3>
                        <p className="text-accent text-[10px] font-black uppercase tracking-[0.4em] mt-1">Penghargaan Spiritual</p>
                    </div>
                </div>
                <div className="px-5 py-2.5 bg-slate-50 rounded-full border border-slate-100 shadow-inner">
                    <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">{achievements.length} Lencana Diraih</p>
                </div>
            </div>

            <div className="flex flex-wrap gap-6">
                {achievements.map((ua) => (
                    <div
                        key={ua.id}
                        className="group relative flex flex-col items-center gap-4 p-8 rounded-4xl bg-white border border-slate-100 hover:bg-accent hover:border-accent transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 cursor-pointer flex-1 min-w-[140px] max-w-[180px] shadow-sm shadow-slate-200"
                    >
                        <div className="text-5xl filter drop-shadow-sm group-hover:drop-shadow-xl transition-all duration-500 scale-100 group-hover:scale-125 group-hover:rotate-6">
                            {ua.achievement.icon}
                        </div>
                        <span className="text-[10px] font-black text-slate-400 group-hover:text-white transition-colors uppercase tracking-[0.3em] text-center leading-tight">
                            {ua.achievement.title}
                        </span>

                        {/* Tooltip */}
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 w-48 p-4 bg-slate-900 text-white text-[10px] font-bold rounded-2xl opacity-0 group-hover:opacity-100 transition-all z-20 pointer-events-none shadow-2xl scale-90 group-hover:scale-100 origin-bottom">
                            <p className="text-white font-black mb-1.5 uppercase tracking-widest">{ua.achievement.title}</p>
                            <p className="text-white/70 font-bold leading-relaxed">{ua.achievement.description}</p>
                            <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-8 border-transparent border-t-slate-900" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
