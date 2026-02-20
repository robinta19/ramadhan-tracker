import Link from "next/link";
import { Moon, ChevronRight, BookOpen, BarChart3, Sparkles, Target } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen relative overflow-hidden bg-white">
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent-pink/5 blur-[120px] rounded-full" />
      </div>

      {/* Navigation */}
      <nav className="nav-island-dark">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-white shadow-lg shadow-slate-200">
            <Moon size={22} fill="currentColor" />
          </div>
          <span className="text-xl font-black text-slate-900 tracking-tighter">ImanTrack</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {["Fitur", "Target", "Coach", "Tentang"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors">
              {item}
            </a>
          ))}
        </div>

        <Link
          href="/login"
          className="bg-slate-900 text-white px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all active:scale-95 shadow-lg shadow-slate-200"
        >
          Masuk
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 min-h-screen flex flex-col items-center justify-center pt-32 pb-20 px-4">
        <div className="max-w-5xl mx-auto text-center space-y-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark border-slate-100 text-slate-900 text-[10px] font-black uppercase tracking-[0.2em] shadow-sm">
            <Sparkles size={14} fill="currentColor" className="text-accent animate-pulse" />
            Edisi Ramadhan 1446H
          </div>

          <h1 className="text-6xl md:text-9xl font-black tracking-tighter leading-[0.8] text-slate-900">
            <span className="text-gradient-teal">Digitalisasi</span> <br />
            Spiritualitas Anda.
          </h1>

          <p className="text-lg md:text-xl text-slate-500 font-bold max-w-2xl mx-auto leading-relaxed">
            Rasakan pengalaman beribadah yang lebih presisi dengan jurnal spiritual modern,
            perencanaan khatam AI, dan analitik progres harian yang mendalam.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
            <Link
              href="/register"
              className="btn-premium px-12 py-6 text-lg group"
            >
              Mulai Sekarang
              <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="#fitur"
              className="btn-outline-premium px-12 py-6 text-lg"
            >
              Lihat Fitur
            </Link>
          </div>
        </div>

        {/* Hero Visual Overlay */}
        <div className="mt-20 w-full max-w-5xl relative animate-float">
          <div className="aspect-video bg-white/50 backdrop-blur-xl rounded-3xl border border-slate-100 p-4 md:p-12 overflow-hidden group shadow-2xl shadow-slate-200">
            <div className="absolute inset-0 bg-linear-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="relative w-full h-full flex items-center justify-center">
              <div className="relative">
                <div className="absolute -inset-20 bg-accent/10 blur-[100px] rounded-full animate-pulse" />
                <Moon size={160} className="text-slate-900 relative z-10 drop-shadow-[0_0_50px_rgba(45,212,191,0.2)]" fill="currentColor" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid Features */}
      <section id="fitur" className="relative z-10 py-32 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[350px]">
          {/* Main Feature */}
          <div className="md:col-span-8 card-dark flex flex-col justify-end p-12 overflow-hidden group border-slate-100 shadow-xl shadow-slate-100/50">
            <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-accent/5 blur-[120px] rounded-full" />
            <div className="relative z-10 space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-accent text-white flex items-center justify-center shadow-lg shadow-accent/20">
                <Target size={32} />
              </div>
              <h3 className="text-4xl font-black text-slate-900 tracking-tighter">Smart Spiritual Tracker</h3>
              <p className="text-slate-500 text-lg font-bold max-w-md">
                Catat setiap progres ibadah dengan satu sentuhan. Mulai dari shalat 5 waktu hingga target sedekah harian.
              </p>
            </div>
          </div>

          <div className="md:col-span-4 card-dark flex flex-col justify-between p-10 group border-slate-100 shadow-xl shadow-slate-100/50">
            <div className="w-14 h-14 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-lg shadow-slate-200">
              <BarChart3 size={28} />
            </div>
            <div className="space-y-2">
              <h4 className="text-2xl font-black text-slate-900 tracking-tight">Analitik Presisi</h4>
              <p className="text-slate-400 text-sm font-bold uppercase tracking-widest leading-tight">Visualisasi data ibadah Anda dalam grafik yang indah dan mudah dimengerti.</p>
            </div>
          </div>

          <div className="md:col-span-4 card-dark flex flex-col justify-between p-10 group border-slate-100 shadow-xl shadow-slate-100/50">
            <div className="w-14 h-14 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-lg shadow-slate-200">
              <BookOpen size={28} />
            </div>
            <div className="space-y-2">
              <h4 className="text-2xl font-black text-slate-900 tracking-tight">Khatam AI Planner</h4>
              <p className="text-slate-400 text-sm font-bold uppercase tracking-widest leading-tight">Bagi target bacaan Al-Quran Anda secara cerdas berdasarkan waktu luang harian.</p>
            </div>
          </div>

          <div className="md:col-span-8 card-dark flex items-center justify-between p-12 bg-linear-to-br from-slate-50 to-transparent border-slate-100 shadow-xl shadow-slate-100/50 group">
            <div className="space-y-4 max-w-sm">
              <div className="inline-block px-3 py-1 rounded-lg bg-accent/10 border border-accent/20 text-[10px] font-black uppercase tracking-widest text-accent mb-2 shadow-sm">Exclusive</div>
              <h3 className="text-4xl font-black text-slate-900 tracking-tighter">AI Spiritual Coach</h3>
              <p className="text-slate-500 font-bold">Asisten cerdas yang memberikan nasihat fiqh dan motivasi harian khusus untuk Anda.</p>
            </div>
            <div className="hidden lg:block relative text-slate-900">
              <div className="absolute -inset-10 bg-accent/10 blur-3xl animate-pulse" />
              <Sparkles size={120} className="relative z-10 text-accent opacity-20" fill="currentColor" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-48 px-4 text-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-full bg-accent/5 blur-[120px] rounded-full opacity-50" />
        <div className="max-w-4xl mx-auto space-y-12">
          <h2 className="text-5xl md:text-8xl font-black text-slate-900 tracking-tighter leading-none">
            Siap Menjadi <br />
            <span className="text-gradient-pink">Versi Terbaik?</span>
          </h2>
          <p className="text-xl text-slate-500 font-bold max-w-xl mx-auto">
            Bergabunglah dengan komunitas muslim modern yang mengutamakan kualitas ibadah di bulan Ramadhan.
          </p>
          <div className="pt-8">
            <Link
              href="/register"
              className="btn-premium px-16 py-8 text-xl"
            >
              Mulai Perjalanan Anda
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-100 py-24 px-4 bg-slate-50/50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-slate-900 shadow-xl shadow-slate-200">
              <Moon size={24} fill="currentColor" />
            </div>
            <span className="text-2xl font-black text-slate-900 tracking-tighter">ImanTrack</span>
          </div>

          <div className="flex gap-12">
            {["Twitter", "Threads", "GitHub"].map((link) => (
              <a key={link} href="#" className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 hover:text-slate-900 transition-colors">
                {link}
              </a>
            ))}
          </div>

          <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest text-center md:text-right">
            © 2026 ImanTrack. <br className="md:hidden" /> Built for the Ummah.
          </p>
        </div>
      </footer>
    </div>
  );
}
