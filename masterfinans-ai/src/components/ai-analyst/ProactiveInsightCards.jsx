import {
    calculateRemainingMoney,
    calculateSavingRate,
    calculateDebtRatio,
    findRiskyExpenseCategories,
    formatCurrency,
    formatPercentage,
} from "../../utils/financeCalculations";
import { calculateGoalAnalysis } from "../../utils/goalPlanner";
import { analyzeDebt } from "../../utils/debtAnalyzer";

function ProactiveInsightCards({ financialData }) {
    const remainingMoney = calculateRemainingMoney(financialData);
    const savingRate = calculateSavingRate(financialData);
    const debtRatio = calculateDebtRatio(financialData);
    const riskyCategories = findRiskyExpenseCategories(financialData);
    const goalAnalysis = calculateGoalAnalysis(financialData);
    const debtAnalysis = analyzeDebt(financialData);

    const insights = [
        {
            type: "Fırsat",
            title: "Birikim Potansiyeli",
            description:
                remainingMoney > 0
                    ? `Bu ay ${formatCurrency(
                          remainingMoney
                      )} kullanılabilir bakiye oluşuyor. Bu tutar birikim hedefi veya borç azaltma planı için değerlendirilebilir.`
                    : "Bu ay kullanılabilir bakiye oluşmuyor. Öncelik giderleri azaltmak ve negatif nakit akışını önlemek olmalı.",
            badge: formatPercentage(savingRate),
            tone: "success",
        },
        {
            type: "Uyarı",
            title: "Riskli Harcama Kontrolü",
            description:
                riskyCategories.length > 0
                    ? `${riskyCategories.length} kategori önerilen limitlerin üzerinde. Esnek giderleri azaltmak finansal esnekliği artırabilir.`
                    : "Şu an riskli isteğe bağlı harcama kategorisi tespit edilmedi. Bu durum bütçe disiplini açısından olumlu.",
            badge: riskyCategories.length > 0 ? "Kontrol" : "Stabil",
            tone: riskyCategories.length > 0 ? "warning" : "success",
        },
        {
            type: "Borç",
            title: "Borç Baskısı",
            description: `Borç ödeme oranınız ${formatPercentage(
                debtRatio
            )}. Borç risk seviyeniz ${debtAnalysis.riskLevel}.`,
            badge: debtAnalysis.riskLevel,
            tone:
                debtAnalysis.riskLevel === "Low"
                    ? "success"
                    : debtAnalysis.riskLevel === "Moderate"
                      ? "warning"
                      : "danger",
        },
        {
            type: "Hedef",
            title: "Birikim Hedefi Durumu",
            description: `Birikim hedefiniz şu anda "${goalAnalysis.status}" durumunda. Gerekli aylık birikim ${formatCurrency(
                goalAnalysis.requiredMonthlySaving
            )}.`,
            badge: goalAnalysis.status,
            tone:
                goalAnalysis.status === "Achievable" ||
                goalAnalysis.status === "Completed"
                    ? "success"
                    : goalAnalysis.status === "Challenging"
                      ? "warning"
                      : "danger",
        },
    ];

    return (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {insights.map((insight) => (
                <InsightCard key={insight.title} insight={insight} />
            ))}
        </div>
    );
}

function InsightCard({ insight }) {
    const toneClasses = {
        success: {
            border: "border-finwise-green/30",
            bg: "bg-finwise-green/10",
            text: "text-finwise-green",
        },
        warning: {
            border: "border-yellow-500/30",
            bg: "bg-yellow-500/10",
            text: "text-yellow-300",
        },
        danger: {
            border: "border-red-500/30",
            bg: "bg-red-500/10",
            text: "text-red-300",
        },
    };

    const tone = toneClasses[insight.tone];

    return (
        <div className="rounded-3xl border border-white/5 bg-[#161B26] p-5 shadow-2xl transition-all duration-300 ease-in-out hover:-translate-y-1 hover:border-finwise-blue/40">
            <div className="mb-4 flex items-start justify-between gap-3">
                <div>
                    <p className={`text-sm font-semibold ${tone.text}`}>
                        {insight.type}
                    </p>

                    <h3 className="mt-2 text-lg font-bold text-white">
                        {insight.title}
                    </h3>
                </div>

                <span
                    className={`rounded-full border px-3 py-1 text-xs font-semibold ${tone.border} ${tone.bg} ${tone.text}`}
                >
                    {insight.badge}
                </span>
            </div>

            <p className="text-sm leading-6 text-slate-400">
                {insight.description}
            </p>
        </div>
    );
}

export default ProactiveInsightCards;