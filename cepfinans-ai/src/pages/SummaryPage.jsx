import FinancialSummaryGrid from "../components/FinancialSummaryGrid";
import ExpenseChart from "../components/ExpenseChart";
import TopSpendingCard from "../components/TopSpendingCard";
import RiskyCategoriesPanel from "../components/RiskyCategoriesPanel";
import DashboardHeader from "../components/DashboardHeader";
import { useFinancialStore } from "../store/useFinancialStore";
import {
    calculateFinancialHealthScore,
    getScoreLabel,
    getScoreDescription,
    getScoreBadgeClass,
    getScoreTextClass,
} from "../utils/scoreCalculator";

function SummaryPage() {
    const financialData = useFinancialStore((state) => state.financialData);

    const financialHealthScore = calculateFinancialHealthScore(financialData);
    const scoreLabel = getScoreLabel(financialHealthScore);
    const scoreDescription = getScoreDescription(financialHealthScore);
    const scoreBadgeClass = getScoreBadgeClass(financialHealthScore);
    const scoreTextClass = getScoreTextClass(financialHealthScore);

    return (
        <section>
            <DashboardHeader />

            <div className="mb-8 grid gap-5 lg:grid-cols-[1fr_2fr]">
                <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl">
                    <p className="text-sm text-finwise-muted">
                        Finansal Sağlık Skoru
                    </p>

                    <div className="mt-4 flex items-center justify-between gap-4">
                        <p className={`text-5xl font-bold ${scoreTextClass}`}>
                            {financialHealthScore}
                            <span className="text-2xl text-slate-500"> / 100</span>
                        </p>

                        <span
                            className={`rounded-full px-4 py-2 text-sm font-semibold ${scoreBadgeClass}`}
                        >
                            {scoreLabel}
                        </span>
                    </div>

                    <p className="mt-5 text-sm leading-6 text-slate-300">
                        {scoreDescription}
                    </p>
                </div>

                <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl">
                    <p className="text-sm font-semibold text-finwise-blue">
                        AI İçin Hazır Finansal Bağlam
                    </p>

                    <h3 className="mt-3 text-2xl font-bold text-white">
                        Kişiselleştirilmiş öneriler için yapılandırılmış metrikler
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-slate-300">
                        CepFinans AI önce birikim oranı, borç ödeme oranı ve temel
                        gider oranı gibi güvenilir finansal metrikleri hesaplar. Bu
                        yapılandırılmış sonuçlar, Gemini destekli ajanlara gönderilerek
                        daha doğru ve kişiselleştirilmiş öneriler üretir.
                    </p>
                </div>
            </div>

            <FinancialSummaryGrid financialData={financialData} />

            <div className="mt-8 grid gap-5 xl:grid-cols-[2fr_1fr]">
                <ExpenseChart financialData={financialData} />

                <div className="space-y-5">
                    <TopSpendingCard financialData={financialData} />
                    <RiskyCategoriesPanel financialData={financialData} />
                </div>
            </div>
        </section>
    );
}

export default SummaryPage;