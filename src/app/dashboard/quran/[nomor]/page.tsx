import SurahDetailClient from "@/components/quran/SurahDetailClient";

async function getSurahDetail(nomor: string) {
    try {
        const res = await fetch(`https://equran.id/api/v2/surat/${nomor}`, {
            next: { revalidate: 3600 }
        });
        if (!res.ok) return null;
        const data = await res.json();
        return data.data;
    } catch (error) {
        console.error("Error fetching surah detail:", error);
        return null;
    }
}

export default async function SurahDetailPage({ params }: { params: Promise<{ nomor: string }> }) {
    const { nomor } = await params;
    const surah = await getSurahDetail(nomor);

    if (!surah) {
        return (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
                <div className="w-16 h-16 rounded-full bg-red-50 text-red-400 flex items-center justify-center">
                    <span className="text-2xl font-black">!</span>
                </div>
                <h3 className="text-xl font-black text-primary">Surah not found</h3>
            </div>
        );
    }

    return <SurahDetailClient surah={surah} />;
}
