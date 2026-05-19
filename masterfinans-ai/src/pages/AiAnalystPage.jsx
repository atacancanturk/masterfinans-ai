import FinancialSimulator from "../components/ai-analyst/FinancialSimulator";
import AiAssistantPanel from "../components/AiAssistantPanel";
import MonthlyReportPanel from "../components/MonthlyReportPanel";
import { useFinancialStore } from "../store/useFinancialStore";

function AiAnalystPage() {
    const financialData = useFinancialStore((state) => state.financialData);

    return (
        <div className="space-y-6">
            <section className="rounded-3xl border border-white/10 bg-[#111827] p-6 shadow-2xl">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        <p className="text-sm font-semibold text-finwise-green">
                            AI Assistant & Decision Center
                        </p>

                        <h1 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">
                            Finansal kararlarını AI destekli analizle güçlendir
                        </h1>

                        <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-400">
                            MasterFinans AI; finansal sağlık skoru, borç oranı,
                            birikim hedefi, harcama dağılımı ve riskli kategorileri
                            analiz ederek Gemini destekli ajanlarla kişiselleştirilmiş
                            finansal içgörüler üretir.
                        </p>
                    </div>

                    <div className="w-fit rounded-2xl border border-finwise-green/30 bg-finwise-green/10 px-4 py-3">
                        <p className="text-xs text-slate-400">Sistem Durumu</p>
                        <p className="mt-1 text-sm font-semibold text-finwise-green">
                            Backend Proxy Aktif
                        </p>
                    </div>
                </div>
            </section>

            <section className="rounded-3xl border border-white/10 bg-[#161B26] p-6 shadow-2xl">
                <FinancialSimulator financialData={financialData} />
            </section>

            <section className="rounded-3xl border border-white/10 bg-[#161B26] p-6 shadow-2xl">
                <AiAssistantPanel financialData={financialData} />
            </section>

            <section className="rounded-3xl border border-white/10 bg-[#161B26] p-6 shadow-2xl">
                <MonthlyReportPanel financialData={financialData} />
            </section>
        </div>
    );
}

export default AiAnalystPage;