import { Link } from "react-router-dom";

const featureBadges = [
    {
        title: "6 AI Finans Ajanı",
        description: "Bütçe, borç, hedef ve harcama analizleri",
        icon: "🧠",
    },
    {
        title: "Güvenli Backend Proxy",
        description: "Gemini API key frontend’de tutulmaz",
        icon: "🛡️",
    },
    {
        title: "Anlık Finansal Simülasyon",
        description: "Büyük harcama kararlarını önceden test et",
        icon: "📊",
    },
];

function HeroSection() {
    return (
        <div className="relative">
            <div className="pointer-events-none absolute -left-10 top-10 h-40 w-40 rounded-full bg-finwise-green/10 blur-3xl" />

            <div className="relative z-10">
                <p className="mb-4 inline-flex rounded-full border border-finwise-blue/40 bg-finwise-blue/10 px-4 py-2 text-sm font-medium text-finwise-blue shadow-lg shadow-blue-500/10">
                    Gemini Destekli Finansal Zeka
                </p>

                <h2 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
                    Finansal verilerini anlaşılır, aksiyon alınabilir kararlara
                    dönüştür.
                </h2>

                <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                    MasterFinans AI gelir, gider, borç ve birikim hedeflerini
                    analiz ederek finansal sağlık skorunu hesaplar, riskli
                    harcama alanlarını tespit eder ve Gemini destekli ajanlarla
                    kişiselleştirilmiş öneriler üretir.
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                    <Link
                        to="/dashboard"
                        className="rounded-xl bg-finwise-green px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-green-500/20 transition hover:-translate-y-0.5 hover:bg-green-400"
                    >
                        Dashboard’u Aç
                    </Link>

                    <Link
                        to="/ai-analyst"
                        className="rounded-xl border border-slate-700 px-6 py-3 font-semibold text-slate-200 transition hover:-translate-y-0.5 hover:border-finwise-blue hover:text-finwise-blue"
                    >
                        AI Asistan’a Sor
                    </Link>
                </div>

                <div className="mt-10 grid gap-4 sm:grid-cols-3">
                    {featureBadges.map((feature) => (
                        <div
                            key={feature.title}
                            className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 shadow-xl shadow-black/10 transition hover:-translate-y-1 hover:border-finwise-green/30 hover:bg-finwise-green/5"
                        >
                            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-slate-950/70 text-lg">
                                {feature.icon}
                            </div>

                            <p className="text-sm font-semibold text-white">
                                {feature.title}
                            </p>

                            <p className="mt-2 text-xs leading-5 text-slate-400">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="mt-6 rounded-2xl border border-finwise-blue/20 bg-finwise-blue/5 p-4">
                    <p className="text-sm font-semibold text-finwise-blue">
                        Demo MVP notu
                    </p>

                    <p className="mt-2 text-sm leading-6 text-slate-400">
                        Bu sürüm örnek finansal profil ile gelir. Kendi verilerini
                        girmek için Dashboard veya Verileri Düzenle sayfasına
                        geçebilirsin.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default HeroSection;