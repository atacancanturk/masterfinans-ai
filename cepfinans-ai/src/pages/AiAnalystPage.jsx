import AiAssistantPanel from "../components/AiAssistantPanel";
import MonthlyReportPanel from "../components/MonthlyReportPanel";
import { useFinancialStore } from "../store/useFinancialStore";

function AiAnalystPage() {
    const financialData = useFinancialStore((state) => state.financialData);

    return (
        <section className="space-y-8">
            <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl">
                <p className="text-sm font-semibold text-finwise-green">
                    AI Assistant & Decision Center
                </p>

                <h2 className="mt-2 text-3xl font-bold text-white">
                    Finansal kararlarını AI destekli analizle güçlendir
                </h2>

                <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-400">
                    CepFinans AI, mevcut finansal verilerini yapılandırılmış context
                    olarak kullanır ve Gemini destekli ajanlarla bütçe, borç, hedef
                    ve harcama kararlarına yönelik öneriler üretir.
                </p>
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
                <ProactiveInsightCard
                    title="Abonelik Harcaması Kontrolü"
                    type="Uyarı"
                    description="Düzenli giderleriniz içinde tekrar eden abonelik veya esnek harcama kalemleri kontrol edilmelidir."
                />

                <ProactiveInsightCard
                    title="Birikim Fırsatı"
                    type="Fırsat"
                    description="Aylık kalan para pozitifse, bu tutar birikim hedefi veya borç azaltma planı için kullanılabilir."
                />
            </div>

            <AiAssistantPanel financialData={financialData} />

            <MonthlyReportPanel financialData={financialData} />
        </section>
    );
}

function ProactiveInsightCard({ title, type, description }) {
    return (
        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl transition hover:border-finwise-blue/50">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <p className="text-sm font-semibold text-finwise-blue">
                        {type}
                    </p>

                    <h3 className="mt-2 text-xl font-bold text-white">
                        {title}
                    </h3>
                </div>

                <span className="rounded-full border border-finwise-green/30 bg-finwise-green/10 px-3 py-1 text-xs font-semibold text-finwise-green">
                    AI Insight
                </span>
            </div>

            <p className="mt-4 text-sm leading-6 text-slate-400">
                {description}
            </p>
        </div>
    );
}

export default AiAnalystPage;