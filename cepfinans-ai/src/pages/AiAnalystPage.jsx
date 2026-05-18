import ProactiveInsightCards from "../components/ai-analyst/ProactiveInsightCards";
import FinancialSimulator from "../components/ai-analyst/FinancialSimulator";
import GeminiChatInterface from "../components/ai-analyst/GeminiChatInterface";
import WeeklyMissionsCard from "../components/ai-analyst/WeeklyMissionsCard";
import MonthlyReportPanel from "../components/MonthlyReportPanel";
import { useFinancialStore } from "../store/useFinancialStore";
import { useMissionStore } from "../store/useMissionStore";

function AiAnalystPage() {
    const financialData = useFinancialStore((state) => state.financialData);

    const storedMissions = useMissionStore((state) => state.missions);
    const clearAllMissions = useMissionStore((state) => state.clearAllMissions);

    return (
        <section className="space-y-8">
            <div className="rounded-3xl border border-white/5 bg-[#161B26] p-6 shadow-2xl">
                <p className="text-sm font-semibold text-finwise-green">
                    AI Finans Koçu ve Karar Merkezi
                </p>

                <h2 className="mt-3 text-4xl font-bold tracking-tight text-white">
                    Finansal kararlarını AI destekli analizle güçlendir
                </h2>

                <p className="mt-4 max-w-4xl text-sm leading-7 text-slate-400">
                    MasterFinans AI; finansal sağlık skoru, borç oranı, birikim
                    hedefi, harcama dağılımı ve riskli kategorileri analiz ederek
                    ilgili finans ajanını seçer. Böylece verilen cevaplar genel
                    tavsiye değil, mevcut finansal durumuna göre özelleştirilmiş
                    karar desteği olur.
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                    <span className="rounded-full border border-finwise-blue/30 bg-finwise-blue/10 px-4 py-2 text-xs font-semibold text-finwise-blue">
                        Backend Agent Routing
                    </span>

                    <span className="rounded-full border border-finwise-green/30 bg-finwise-green/10 px-4 py-2 text-xs font-semibold text-finwise-green">
                        Structured AI Response
                    </span>

                    <span className="rounded-full border border-slate-700 bg-slate-950/60 px-4 py-2 text-xs font-semibold text-slate-300">
                        Deterministic Financial Context
                    </span>
                </div>
            </div>

            <ProactiveInsightCards financialData={financialData} />

            <div className="grid gap-6 xl:grid-cols-[1fr_1.35fr]">
                <FinancialSimulator financialData={financialData} />
                <GeminiChatInterface financialData={financialData} />
            </div>

            <div className="rounded-3xl border border-white/5 bg-[#161B26] p-6 shadow-2xl">
                <div className="mb-5 flex flex-col justify-between gap-3 md:flex-row md:items-center">
                    <div>
                        <p className="text-sm font-semibold text-finwise-green">
                            Finansal Görev Alanı
                        </p>

                        <h3 className="mt-2 text-2xl font-bold text-white">
                            Haftalık alışkanlık görevlerin
                        </h3>

                        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">
                            AI Finans Koçu tarafından önerilen görevler burada kalıcı
                            olarak takip edilir. Görevler localStorage üzerinde
                            saklanır. İleride kullanıcı girişi ve profil sistemi
                            eklendiğinde bu alan her kullanıcının kişisel finansal
                            alışkanlık paneli olarak kullanılabilir.
                        </p>
                    </div>

                    {storedMissions.length > 0 && (
                        <button
                            type="button"
                            onClick={clearAllMissions}
                            className="w-fit rounded-xl border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-300 transition hover:border-red-400 hover:text-red-300"
                        >
                            Görevleri Temizle
                        </button>
                    )}
                </div>

                {storedMissions.length > 0 ? (
                    <WeeklyMissionsCard mode="store" />
                ) : (
                    <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-950/50 p-5">
                        <p className="text-sm font-semibold text-slate-300">
                            Henüz kayıtlı görev yok.
                        </p>

                        <p className="mt-2 text-sm leading-6 text-slate-500">
                            AI Finans Koçu’na bir soru sorduğunda önerilen haftalık
                            görevler burada birikir. Görevleri tamamladıkça puan
                            kazanabilir ve ilerlemeni takip edebilirsin.
                        </p>
                    </div>
                )}
            </div>

            <MonthlyReportPanel financialData={financialData} />
        </section>
    );
}

export default AiAnalystPage;