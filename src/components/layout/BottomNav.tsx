"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    BookOpen,
    CalendarCheck,
    BarChart3,
    Settings
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
    { name: "Beranda", href: "/dashboard", icon: LayoutDashboard },
    { name: "Tracker", href: "/dashboard/tracker", icon: CalendarCheck },
    { name: "Quran", href: "/dashboard/quran", icon: BookOpen },
    { name: "Statistik", href: "/dashboard/stats", icon: BarChart3 },
    { name: "Pengaturan", href: "/dashboard/settings", icon: Settings },
];

export function BottomNav() {
    const pathname = usePathname();

    return (
        <nav className="lg:hidden fixed bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-w-md bg-white/80 backdrop-blur-2xl rounded-3xl shadow-2xl border border-slate-200 flex justify-around items-center h-20 px-4 z-50">
            {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                            "flex flex-col items-center justify-center gap-1.5 w-14 h-14 rounded-2xl transition-all duration-500 relative group",
                            isActive ? "glass-teal text-accent shadow-lg shadow-accent/10 scale-110 border border-accent/20" : "text-slate-400 hover:text-slate-600"
                        )}
                    >
                        <item.icon size={isActive ? 22 : 20} strokeWidth={isActive ? 2.5 : 2} />
                        {isActive && (
                            <div className="absolute -bottom-1 w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
                        )}

                        {!isActive && (
                            <span className="absolute -top-10 glass-teal text-primary-dark text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-xl opacity-0 group-hover:opacity-100 transition-all pointer-events-none shadow-xl">
                                {item.name}
                            </span>
                        )}
                    </Link>
                );
            })}
        </nav>
    );
}
