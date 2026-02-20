"use client";

import { useState, useEffect } from "react";
import { Moon, Sun, CloudSun, Sunset, Loader2, MapPin, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import axios from "axios";
import dayjs from "dayjs";

interface Timings {
    Fajr: string;
    Dhuhr: string;
    Asr: string;
    Maghrib: string;
    Isha: string;
    Imsak: string;
    Sunrise: string;
}

const PRAYER_ICONS: { [key: string]: any } = {
    Fajr: Moon,
    Dhuhr: Sun,
    Asr: CloudSun,
    Maghrib: Sunset,
    Isha: Moon,
    Imsak: Clock,
};

export default function PrayerTimes() {
    const [timings, setTimings] = useState<Timings | null>(null);
    const [location, setLocation] = useState<string>("Mendeteksi lokasi...");
    const [loading, setLoading] = useState(true);
    const [nextPrayer, setNextPrayer] = useState<{ name: string; time: string; countdown: string } | null>(null);

    useEffect(() => {
        const fetchTimings = async (lat: number, lon: number) => {
            try {
                const { data } = await axios.get(`https://api.aladhan.com/v1/timings?latitude=${lat}&longitude=${lon}&method=2`);
                setTimings(data.data.timings);

                // Get approximate address
                const geoRes = await axios.get(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`);
                const addr = geoRes.data.address;
                setLocation(`${addr.city || addr.town || addr.village || "Unknown"}, ${addr.country}`);
            } catch (error) {
                console.error("Failed to fetch prayer times", error);
                setLocation("Jakarta, Indonesia (Default)");
                // Fallback to Jakarta if geopermission denied or API fails
                const { data } = await axios.get(`https://api.aladhan.com/v1/timingsByCity?city=Jakarta&country=Indonesia&method=2`);
                setTimings(data.data.timings);
            } finally {
                setLoading(false);
            }
        };

        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (pos) => fetchTimings(pos.coords.latitude, pos.coords.longitude),
                () => fetchTimings(-6.2088, 106.8456) // Fallback to Jakarta
            );
        } else {
            fetchTimings(-6.2088, 106.8456);
        }
    }, []);

    useEffect(() => {
        if (!timings) return;

        const interval = setInterval(() => {
            const now = dayjs();
            const prayerNames = ["Imsak", "Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];
            let found = false;

            for (const name of prayerNames) {
                const timeStr = (timings as any)[name];
                const prayerTime = dayjs(`${now.format("YYYY-MM-DD")} ${timeStr}`);

                if (prayerTime.isAfter(now)) {
                    const diff = prayerTime.diff(now);
                    const hours = Math.floor(diff / 3600000);
                    const mins = Math.floor((diff % 3600000) / 60000);
                    setNextPrayer({
                        name,
                        time: timeStr,
                        countdown: `${hours}j ${mins}m`
                    });
                    found = true;
                    break;
                }
            }

            if (!found) {
                // Next day's Imsak
                setNextPrayer({ name: "Imsak (Besok)", time: timings.Imsak, countdown: "--" });
            }
        }, 1000);

        return () => clearInterval(interval);
    }, [timings]);

    if (loading) {
        return (
            <div className="glass-dark rounded-4xl p-10 flex flex-col items-center justify-center gap-4 min-h-[300px] border border-slate-200 shadow-xl shadow-slate-200/50">
                <Loader2 className="w-10 h-10 text-accent animate-spin" />
                <p className="text-slate-400 font-bold italic">Menghitung waktu shalat...</p>
            </div>
        );
    }

    const mainPrayers = ["Imsak", "Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];

    return (
        <div className="glass-dark rounded-4xl p-8 md:p-12 border border-slate-200 space-y-10 shadow-xl shadow-slate-200/50">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-accent text-white flex items-center justify-center shrink-0 shadow-lg shadow-accent/20 border border-accent/20">
                        <Clock size={32} />
                    </div>
                    <div>
                        <h3 className="text-slate-900 font-black text-2xl md:text-4xl tracking-tighter leading-none">Jadwal Shalat</h3>
                        {nextPrayer && (
                            <p className="text-accent text-[10px] md:text-xs font-black uppercase tracking-[0.2em] mt-1">
                                Selanjutnya: {nextPrayer.name} dalam {nextPrayer.countdown}
                            </p>
                        )}
                    </div>
                </div>
                <div className="flex items-center gap-2 bg-slate-50 px-5 py-2.5 rounded-full border border-slate-100 shadow-inner">
                    <MapPin size={16} className="text-accent" />
                    <p className="text-slate-500 text-[10px] md:text-xs font-black uppercase tracking-widest">{location}</p>
                </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-6">
                {mainPrayers.map((name) => {
                    const time = (timings as any)[name];
                    const Icon = PRAYER_ICONS[name] || Moon;
                    const isNext = nextPrayer?.name === name;

                    return (
                        <div
                            key={name}
                            className={cn(
                                "flex flex-col items-center gap-6 p-8 rounded-3xl border transition-all duration-500 group",
                                isNext
                                    ? "glass-teal border-accent/20 text-accent shadow-xl shadow-accent/10 scale-[1.05] z-10"
                                    : "glass-dark border-slate-100 text-slate-900 hover:border-slate-300"
                            )}
                        >
                            <p className={cn(
                                "text-[10px] font-black uppercase tracking-[0.3em]",
                                isNext ? "text-accent/60" : "text-slate-400"
                            )}>
                                {name}
                            </p>
                            <div className={cn("transition-transform duration-500 group-hover:scale-125 group-hover:rotate-6", isNext ? "text-accent" : "text-slate-200")}>
                                <Icon size={36} fill="currentColor" />
                            </div>
                            <p className={cn("font-black text-3xl md:text-4xl tracking-tighter leading-none", isNext ? "text-accent" : "text-slate-900")}>{time}</p>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
