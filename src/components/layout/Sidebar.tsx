"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    BookOpen,
    CalendarCheck,
    BarChart3,
    Settings,
    LogOut,
    Moon
} from "lucide-react";
import { cn } from "@/lib/utils";
import { signOut } from "next-auth/react";

const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Tracker Harian", href: "/dashboard/tracker", icon: CalendarCheck },
    { name: "Al-Qur'an", href: "/dashboard/quran", icon: BookOpen },
    { name: "Statistik", href: "/dashboard/stats", icon: BarChart3 },
    { name: "Pengaturan", icon: Settings, href: "/dashboard/settings" },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="hidden lg:flex flex-col w-80 h-full p-8 z-50 overflow-hidden group relative border-r border-slate-200 bg-white/60 backdrop-blur-3xl shadow-xl shadow-slate-200/50">
            <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-accent to-transparent opacity-30" />

            {/* Logo Section */}
            <div className="mb-12 px-2">
                <Link href="/dashboard" className="flex items-center gap-4 group/logo">
                    <div className="w-14 h-14 rounded-2xl bg-accent flex items-center justify-center text-white shadow-lg shadow-accent/20 group-hover/logo:scale-110 transition-transform duration-500">
                        <Moon size={28} fill="currentColor" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-black text-slate-900 tracking-tighter leading-none mb-1">
                            ImanTrack
                        </h1>
                        <p className="text-[10px] font-black text-accent uppercase tracking-[0.2em] opacity-80">Ramadhan 1447H</p>
                    </div>
                </Link>
            </div>

            {/* Navigation */}
            <nav className="flex-1 flex flex-col gap-3">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] px-4 mb-2">Menu Utama</p>
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "group relative flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-500",
                                isActive
                                    ? "glass-teal text-accent shadow-lg shadow-accent/5 scale-[1.02] border border-accent/20"
                                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                            )}
                        >
                            <div className={cn(
                                "w-10 h-10 rounded-xl flex items-center justify-center transition-all",
                                isActive ? "bg-accent/10 text-accent" : "bg-slate-100 text-slate-400 group-hover:bg-accent/5 group-hover:text-accent"
                            )}>
                                <item.icon size={20} strokeWidth={isActive ? 3 : 2} />
                            </div>
                            <span className="font-bold text-sm tracking-tight">{item.name}</span>

                            {isActive && (
                                <div className="absolute left-[-2px] w-1.5 h-6 bg-accent rounded-r-full shadow-accent" />
                            )}
                        </Link>
                    );
                })}
            </nav>

            {/* Bottom Section */}
            <div className="pt-8 border-t border-slate-100">
                <button
                    onClick={() => signOut({ callbackUrl: "/login" })}
                    className="flex items-center gap-4 w-full px-5 py-4 rounded-2xl text-slate-400 font-black hover:bg-red-50 hover:text-red-600 transition-all group/logout"
                >
                    <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center group-hover/logout:bg-red-100 transition-colors">
                        <LogOut size={20} />
                    </div>
                    <span className="text-sm uppercase tracking-widest">Keluar</span>
                </button>
            </div>
        </aside>
    );
}
