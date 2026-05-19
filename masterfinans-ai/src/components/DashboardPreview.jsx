import {
    translateScoreLabel,
    translateScoreDescription,
} from "../utils/scoreTranslations";
import DashboardPreviewCard from "./DashboardPreviewCard";
import {
    calculateTotalIncome,
    calculateTotalExpenses,
    calculateRemainingMoney,
    calculateSavingRate,
    calculateDebtRatio,
    formatCurrency,
    formatPercentage,
} from "../utils/financeCalculations";
import {
    calculateFinancialHealthScore,
    getScoreLabel,
    getScoreDescription,
    getScoreBadgeClass,
    getScoreTextClass,
} from "../utils/scoreCalculator";

function DashboardPreview({ financialData }) {
    const totalIncome = calculateTotalIncome(financialData);
    const totalExpenses = calculateTotalExpenses(financialData);
    const remainingMoney = calculateRemainingMoney(financialData);
    const savingRate = calculateSavingRate(financialData);
    const debtRatio = calculateDebtRatio(financialData);

    const financialHealthScore = calculateFinancialHealthScore(financialData);
    const scoreLabel = getScoreLabel(financialHealthScore);
    const scoreDescription = getScoreDescription(financialHealthScore);
    const scoreBadgeClass = getScoreBadgeClass(financialHealthScore);
    const scoreTextClass = getScoreTextClass(financialHealthScore);

    return (
        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <p className="text-sm text-finwise-muted">Finansal Sağlık</p>
                    <h3 className={`text-3xl font-bold ${scoreTextClass}`}>
                        {financialHealthScore} / 100
                    </h3>
                </div>

                <span
                    className={`rounded-full px-4 py-2 text-sm font-semibold ${scoreBadgeClass}`}
                >
                    {translateScoreLabel(scoreLabel)}
                </span>
            </div>

            <div className="mb-6 rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                <p className="text-sm leading-6 text-slate-300">
                    {translateScoreDescription(scoreDescription)}
                </p>
            </div>

            <div className="space-y-4">
                <DashboardPreviewCard
                    title="Aylık Gelir"
                    value={formatCurrency(totalIncome)}
                    description="Kullanıcının toplam aylık geliri"
                />

                <DashboardPreviewCard
                    title="Toplam Gider"
                    value={formatCurrency(totalExpenses)}
                    description="Kategori bazlı aylık harcama toplamı"
                />

                <DashboardPreviewCard
                    title="Kalan Para"
                    value={formatCurrency(remainingMoney)}
                    description="Potansiyel aylık birikim tutarı"
                />

                <DashboardPreviewCard
                    title="Birikim Oranı"
                    value={formatPercentage(savingRate)}
                    description="Giderlerden sonra kalan gelirin yüzdesi"
                />

                <DashboardPreviewCard
                    title="Borç Ödeme Oranı"
                    value={formatPercentage(debtRatio)}
                    description="Aylık borç ödemesinin gelire oranı"
                />
            </div>

            <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
                <p className="text-sm font-semibold text-finwise-blue">AI İçgörüsü</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                    Finansal sağlık skorunuz {financialHealthScore}/100 (
                    {translateScoreLabel(scoreLabel)}). Mevcut birikim oranınız{" "}
                    {formatPercentage(savingRate)} ve borç ödeme oranınız{" "}
                    {formatPercentage(debtRatio)}. MasterFinans AI bu metrikleri
                    kişiselleştirilmiş finansal öneriler üretmek için kullanır.
                </p>
            </div>
        </div>
    );
}

export default DashboardPreview;