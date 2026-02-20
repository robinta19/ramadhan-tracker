"use client";

import { cn } from "@/lib/utils";
import dayjs from "dayjs";
import { Check, Star } from "lucide-react";

interface RamadhanCalendarProps {
    trackers: any[];
    startDate: string; // YYYY-MM-DD
}

export default function RamadhanCalendar({ trackers, startDate }: RamadhanCalendarProps) {
    const start = dayjs(startDate);
    const today = dayjs().startOf("day");

    const days = Array.from({ length: 30 }, (_, i) => {
        const date = start.add(i, "day").startOf("day");
        const tracker = trackers.find(t => dayjs(t.date).isSame(date, "day"));

        return {
            dayIndex: i + 1,
            date,
            isPast: date.isBefore(today),
            isToday: date.isSame(today),
            isFuture: date.isAfter(today),
            puasa: tracker?.puasa || false,
            allPrayers: tracker ? [tracker.subuh, tracker.dzuhur, tracker.ashar, tracker.maghrib, tracker.isya].every(Boolean) : false
        };
    });

    return (
        <div className="glass-dark p-8 rounded-4xl border border-slate-200 shadow-xl shadow-slate-200/50 space-y-8 h-full flex flex-col justify-between">
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="w-14 h-14 rounded-2xl bg-accent text-white flex items-center justify-center shadow-lg shadow-accent/20 border border-accent/20">
                            <Star size={24} fill="currentColor" />
                        </div>
                        <h3 className="text-2xl font-black text-slate-900 tracking-tighter">Kalender Ramadhan</h3>
                    </div>
                    <p className="text-slate-300 text-[10px] font-black uppercase tracking-[0.2em] hidden md:block">Target 30 Hari</p>
                </div>

                <div className="grid grid-cols-5 sm:grid-cols-6 lg:grid-cols-10 gap-2 md:gap-3">
                    {days.map((day) => (
                        <div
                            key={day.dayIndex}
                            className={cn(
                                "aspect-square rounded-2xl border flex flex-col items-center justify-center gap-1 transition-all duration-500 relative group cursor-default shadow-sm",
                                day.isToday && "bg-slate-900 border-slate-900 shadow-xl shadow-slate-200 scale-105 z-10",
                                day.isFuture && "bg-slate-50 border-slate-100 opacity-50",
                                day.isPast && !day.puasa && "bg-red-50 border-red-100",
                                day.isPast && day.puasa && "bg-accent/5 border-accent/10 shadow-lg shadow-accent/5 hover:bg-accent/10"
                            )}
                        >
                            <span className={cn(
                                "text-[10px] font-black",
                                day.isToday ? "text-white" : "text-slate-400"
                            )}>{day.dayIndex}</span>

                            {day.isPast && day.puasa && (
                                <div className="text-accent">
                                    <Check size={16} strokeWidth={4} />
                                </div>
                            )}

                            {day.isToday && !day.puasa && (
                                <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                            )}

                            {/* Tooltip */}
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-accent text-primary-dark text-[10px] font-black rounded-xl opacity-0 group-hover:opacity-100 transition-all scale-75 group-hover:scale-100 whitespace-nowrap z-20 pointer-events-none shadow-xl shadow-accent/20">
                                {day.date.format("DD MMM YYYY")}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-6 mt-4 border-t border-slate-100">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded bg-accent/10 border border-accent/10" />
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Puasa Selesai</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded bg-red-50 border border-red-100" />
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Tidak Puasa</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded bg-slate-900 border border-slate-900" />
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Hari Ini</span>
                </div>
            </div>
        </div>
    );
}
