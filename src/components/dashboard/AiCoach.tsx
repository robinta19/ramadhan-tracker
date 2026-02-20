"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Sparkles, User, Loader2, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import axios from "axios";

export default function AiCoach() {
    const [messages, setMessages] = useState<{ role: "user" | "ai"; text: string }[]>([
        { role: "ai", text: "Assalamu'alaikum! Saya adalah Coach Spiritual AI Anda. Ada yang ingin Anda tanyakan atau butuh motivasi hari ini?" }
    ]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim() || loading) return;

        const userMsg = input;
        setInput("");
        setMessages(prev => [...prev, { role: "user", text: userMsg }]);
        setLoading(true);

        try {
            const { data } = await axios.post("/api/ai/coach", { message: userMsg });
            setMessages(prev => [...prev, { role: "ai", text: data.text }]);
        } catch (error: any) {
            console.error("AI Coach Error:", error);
            const errorMsg = error.response?.data?.error || "Maaf, sistem AI sedang sibuk. Silakan coba lagi nanti.";
            setMessages(prev => [...prev, { role: "ai", text: errorMsg }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="glass-dark rounded-4xl border border-slate-200 shadow-xl shadow-slate-200/50 flex flex-col h-[600px] overflow-hidden">
            {/* Header */}
            <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-accent text-white flex items-center justify-center shadow-lg shadow-accent/20 border border-accent/20">
                        <Sparkles size={28} fill="currentColor" />
                    </div>
                    <div>
                        <h3 className="text-2xl font-black text-slate-900 tracking-tighter leading-none mb-1.5">Coach Spiritual AI</h3>
                        <p className="text-[10px] font-black text-accent uppercase tracking-[0.4em] flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                            Siap Membimbing
                        </p>
                    </div>
                </div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-6 scroll-smooth bg-transparent">
                {messages.map((m, i) => (
                    <div
                        key={i}
                        className={cn(
                            "flex gap-4 max-w-[85%]",
                            m.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                        )}
                    >
                        <div className={cn(
                            "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-sm border",
                            m.role === "user" ? "bg-accent text-white border-accent shadow-lg shadow-accent/20" : "bg-slate-50 text-slate-300 border-slate-100 shadow-inner"
                        )}>
                            {m.role === "user" ? <User size={20} /> : <Sparkles size={20} fill="currentColor" />}
                        </div>
                        <div className={cn(
                            "p-6 rounded-4xl text-sm font-bold leading-relaxed shadow-lg",
                            m.role === "user" ? "bg-accent text-white border border-accent rounded-tr-none shadow-accent/10" : "bg-white border border-slate-100 rounded-tl-none text-slate-700 shadow-slate-200/50"
                        )}>
                            {m.text}
                        </div>
                    </div>
                ))}
                {loading && (
                    <div className="flex gap-4">
                        <div className="w-10 h-10 rounded-xl bg-slate-50 text-accent flex items-center justify-center shrink-0 border border-slate-100 shadow-inner">
                            <Loader2 size={18} className="animate-spin" />
                        </div>
                        <div className="bg-white border border-slate-100 p-5 rounded-3xl rounded-tl-none flex items-center shadow-lg shadow-slate-200/50">
                            <div className="flex gap-1.5">
                                <span className="w-2 h-2 rounded-full bg-accent animate-bounce" style={{ animationDelay: '0ms' }} />
                                <span className="w-2 h-2 rounded-full bg-accent animate-bounce" style={{ animationDelay: '150ms' }} />
                                <span className="w-2 h-2 rounded-full bg-accent animate-bounce" style={{ animationDelay: '300ms' }} />
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Input */}
            <div className="p-8 bg-slate-50/50 border-t border-slate-100">
                <div className="relative flex items-center gap-4">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Tanya Coach Spiritual..."
                        className="flex-1 h-16 pl-8 pr-20 rounded-2xl bg-white border border-slate-200 text-slate-900 font-bold focus:ring-8 focus:ring-accent/5 focus:border-accent/40 outline-none transition-all placeholder:text-slate-200 shadow-sm"
                    />
                    <button
                        onClick={handleSend}
                        disabled={!input.trim() || loading}
                        className="absolute right-3 w-12 h-12 rounded-xl bg-slate-900 text-white flex items-center justify-center hover:scale-110 active:scale-95 disabled:opacity-30 disabled:hover:scale-100 transition-all shadow-xl shadow-slate-200"
                    >
                        <Send size={24} />
                    </button>
                </div>
            </div>
        </div>
    );
}
