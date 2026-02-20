"use client";

import { useState, useEffect } from "react";
import { Label } from "../../../components/ui/label";
import { Input } from "../../../components/ui/input";
import { Checkbox } from "../../../components/ui/checkbox";
import { Save, User, Bell, Target, Globe, Loader2 } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";

export default function SettingsPage() {
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [user, setUser] = useState({
        name: "",
        dailyGoal: 30,
        targetKhatam: 1,
        timezone: "Asia/Jakarta",
        notificationPrefs: {
            sahur: true,
            iftar: true,
            quran: true,
            prayer: true
        }
    });

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const { data } = await axios.get("/api/user");
                setUser({
                    ...data,
                    notificationPrefs: data.notificationPrefs || {
                        sahur: true,
                        iftar: true,
                        quran: true,
                        prayer: true
                    }
                });
            } catch (error) {
                console.error("Failed to fetch user settings", error);
            } finally {
                setLoading(false);
            }
        };
        fetchUser();
    }, []);

    const handleSave = async () => {
        setSaving(true);
        try {
            await axios.patch("/api/user", user);
            toast.success("Pengaturan berhasil diperbarui!");
        } catch (error) {
            console.error("Failed to update settings", error);
            toast.error("Gagal memperbarui pengaturan. Silakan coba lagi.");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
                <Loader2 className="w-12 h-12 text-primary animate-spin" />
                <p className="text-slate-400 font-bold italic">Memuat preferensi Anda...</p>
            </div>
        );
    }

    return (
        <div className="space-y-10 pb-32 md:pb-10 pt-4 px-4 md:px-0 max-w-4xl mx-auto">
            <div className="px-1">
                <h2 className="text-3xl font-black text-slate-900 tracking-tighter uppercase">Pengaturan Profil</h2>
                <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mt-1">Kelola Akun & Personalisasi Ibadah Anda</p>
            </div>

            <div className="grid grid-cols-1 gap-8">
                {/* Profile Section */}
                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 space-y-8">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-lg shadow-slate-200 shrink-0">
                            <User size={28} />
                        </div>
                        <h3 className="text-xl font-black text-slate-900 tracking-tighter">Informasi Dasar</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Nama Lengkap</label>
                            <input
                                type="text"
                                value={user.name}
                                onChange={(e) => setUser({ ...user, name: e.target.value })}
                                className="w-full bg-slate-50 border border-slate-100 h-14 px-6 rounded-2xl font-bold text-slate-900 outline-none focus:border-accent transition-all"
                                placeholder="Nama Lengkap"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Zona Waktu</label>
                            <div className="relative">
                                <Globe className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                                <input
                                    type="text"
                                    value={user.timezone}
                                    onChange={(e) => setUser({ ...user, timezone: e.target.value })}
                                    className="w-full bg-slate-50 border border-slate-100 h-14 pl-14 pr-6 rounded-2xl font-bold text-slate-900 outline-none focus:border-accent transition-all"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Spiritual Targets */}
                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 space-y-8">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-accent text-white flex items-center justify-center shadow-lg shadow-accent/20 shrink-0">
                            <Target size={28} />
                        </div>
                        <h3 className="text-xl font-black text-slate-900 tracking-tighter">Target Spiritual</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Target Khatam (Kali)</label>
                            <input
                                type="number"
                                value={user.targetKhatam}
                                onChange={(e) => setUser({ ...user, targetKhatam: parseInt(e.target.value) || 0 })}
                                className="w-full bg-slate-50 border border-slate-100 h-14 px-6 rounded-2xl font-black text-xl text-slate-900 outline-none focus:border-accent transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Target Ayat Per Hari</label>
                            <input
                                type="number"
                                value={user.dailyGoal}
                                onChange={(e) => setUser({ ...user, dailyGoal: parseInt(e.target.value) || 0 })}
                                className="w-full bg-slate-50 border border-slate-100 h-14 px-6 rounded-2xl font-black text-xl text-slate-900 outline-none focus:border-accent transition-all"
                            />
                        </div>
                    </div>
                </div>

                {/* Notifications */}
                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 space-y-8">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-500 flex items-center justify-center border border-blue-100 shadow-sm shrink-0">
                            <Bell size={28} />
                        </div>
                        <h3 className="text-xl font-black text-slate-900 tracking-tighter">Notifikasi</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {Object.entries(user.notificationPrefs).map(([key, value]) => (
                            <label key={key} className="flex items-center justify-between p-5 rounded-2xl bg-slate-50 border border-slate-100 cursor-pointer hover:bg-slate-100 transition-colors shadow-sm">
                                <div>
                                    <p className="font-black text-sm text-slate-900 capitalize">Pengingat {key}</p>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mt-1">Dapatkan notifikasi {key}</p>
                                </div>
                                <Checkbox
                                    checked={value as boolean}
                                    onChange={(e) => setUser({
                                        ...user,
                                        notificationPrefs: {
                                            ...user.notificationPrefs,
                                            [key]: e.target.checked
                                        }
                                    })}
                                />
                            </label>
                        ))}
                    </div>
                </div>

                {/* Save Button */}
                <div className="pt-4">
                    <button
                        onClick={handleSave}
                        disabled={saving}
                        className="w-full bg-slate-900 text-white h-16 rounded-3xl text-lg font-black shadow-xl shadow-slate-200 flex items-center justify-center gap-3 hover:scale-[1.01] transition-all hover:bg-slate-800 disabled:opacity-50"
                    >
                        {saving ? <Loader2 className="w-6 h-6 animate-spin" /> : <Save size={24} />}
                        {saving ? "Menyimpan..." : "SIMPAN SEMUA PENGATURAN"}
                    </button>
                    <p className="text-center text-[10px] font-black text-slate-400 uppercase tracking-widest mt-6">
                        Data Anda tersimpan dengan aman di server kami.
                    </p>
                </div>
            </div>
        </div>
    );
}
