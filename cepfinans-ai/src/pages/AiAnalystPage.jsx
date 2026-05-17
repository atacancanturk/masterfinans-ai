import ProactiveInsightCards from "../components/ai-analyst/ProactiveInsightCards";
import FinancialSimulator from "../components/ai-analyst/FinancialSimulator";
import GeminiChatInterface from "../components/ai-analyst/GeminiChatInterface";
import MonthlyReportPanel from "../components/MonthlyReportPanel";
import { useFinancialStore } from "../store/useFinancialStore";

function AiAnalystPage() {
    const financialData = useFinancialStore((state) => state.financialData);

    return (
        <section className="space-y-8">
            <div className="rounded-3xl border border-white/5 bg-[#161B26] p-6 shadow-2xl">
                <p className="text-sm font-semibold text-finwise-green">
                    AI Assistant & Decision Center
                </p>

                <h2 className="mt-3 text-4xl font-bold tracking-tight text-white">
                    Finansal kararlarını AI destekli analizle güçlendir
                </h2>

                <p className="mt-4 max-w-4xl text-sm leading-7 text-slate-400">
                    CepFinans AI, finansal sağlık skoru, borç oranı, birikim hedefi,
                    harcama dağılımı ve riskli kategorileri analiz ederek Gemini
                    destekli ajanlara yapılandırılmış context gönderir. Böylece cevaplar
                    genel tavsiye değil, mevcut finansal durumuna göre özelleştirilmiş
                    karar desteği olur.
                </p>
            </div>

            <ProactiveInsightCards financialData={financialData} />

            <div className="grid gap-6 xl:grid-cols-[1fr_1.35fr]">
                <FinancialSimulator financialData={financialData} />
                <GeminiChatInterface financialData={financialData} />
            </div>

            <MonthlyReportPanel financialData={financialData} />
        </section>
    );
}

export default AiAnalystPage;