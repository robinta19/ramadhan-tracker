"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";
import { Label } from "../../../components/ui/label";
import { Input } from "../../../components/ui/input";

export default function RegisterPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
    });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            await axios.post("/api/register", formData);
            router.push("/login?message=Pendaftaran berhasil. Silakan masuk.");
        } catch (err: any) {
            setError(err.response?.data?.error || "Pendaftaran gagal");
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-white flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
            {/* Background Decorations */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/5 blur-[120px] rounded-full" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent-pink/5 blur-[120px] rounded-full" />
            </div>

            <div className="relative z-10 sm:mx-auto sm:w-full sm:max-w-md text-center">
                <Link href="/" className="inline-block text-4xl font-black text-slate-900 mb-6 hover:scale-110 transition-transform">
                    🌙 <span className="tracking-tighter">ImanTrack</span>
                </Link>
                <h2 className="text-3xl font-black text-slate-900 tracking-tighter">Buat Akun</h2>
                <p className="mt-2 text-slate-500 font-bold">Bergabunglah dengan komunitas produktivitas Ramadhan</p>
            </div>

            <div className="mt-8 relative z-10 sm:mx-auto sm:w-full sm:max-w-md px-4 sm:px-0">
                <div className="bg-white/80 backdrop-blur-xl py-10 px-6 sm:px-12 shadow-2xl shadow-slate-200/50 rounded-[2.5rem] border border-slate-100">
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        {error && (
                            <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-xs font-black uppercase tracking-widest border border-red-100 text-center">
                                {error}
                            </div>
                        )}

                        <div className="space-y-2">
                            <Label htmlFor="name" className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Nama Lengkap</Label>
                            <Input
                                id="name"
                                type="text"
                                required
                                value={formData.name}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, name: e.target.value })}
                                className="h-14"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="email" className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Alamat Email</Label>
                            <Input
                                id="email"
                                type="email"
                                required
                                value={formData.email}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, email: e.target.value })}
                                className="h-14"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password" className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Kata Sandi</Label>
                            <Input
                                id="password"
                                type="password"
                                required
                                value={formData.password}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, password: e.target.value })}
                                className="h-14"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-slate-900 text-white h-14 rounded-2xl font-black uppercase tracking-[0.2em] text-xs shadow-xl shadow-slate-200 hover:scale-[1.02] transition-all active:scale-95 disabled:opacity-50"
                        >
                            {loading ? "Membuat akun..." : "Daftar"}
                        </button>
                    </form>

                    <p className="mt-10 text-center text-xs font-bold text-slate-500">
                        Sudah punya akun?{" "}
                        <Link href="/login" className="text-accent font-black hover:underline uppercase tracking-widest ml-1">
                            Masuk di sini
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
