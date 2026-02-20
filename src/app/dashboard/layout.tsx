import { Sidebar } from "@/components/layout/Sidebar";
import { BottomNav } from "@/components/layout/BottomNav";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex h-screen bg-primary-dark relative overflow-hidden">
            {/* Dynamic Background Elements */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-full bg-white opacity-80" />
                <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] glow-teal opacity-5" />
                <div className="absolute bottom-[20%] left-[-10%] w-[40%] h-[40%] glow-pink opacity-5" />
            </div>

            <Sidebar />

            <main className="flex-1 relative z-10 lg:pl-4 overflow-y-auto">
                <div className="px-4 py-6 md:p-8 xl:p-12 max-w-[1600px] mx-auto min-h-full">
                    {children}
                </div>
            </main>

            <BottomNav />
        </div>
    );
}
