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

function translateScoreLabel(label) {
    const labels = {
        Healthy: "Sağlıklı",
        Stable: "Dengeli",
        Risky: "Riskli",
        Critical: "Kritik",
    };

    return labels[label] || label;
}

function translateScoreDescription(description) {
    const descriptions = {
        "Your financial situation looks healthy. You have a strong balance between income, expenses, and savings.":
            "Finansal durumunuz sağlıklı görünüyor. Gelir, gider ve birikim arasında güçlü bir denge var.",
        "Your financial situation is stable, but there are areas that can be improved to increase your financial flexibility.":
            "Finansal durumunuz dengeli, ancak finansal esnekliğinizi artırmak için geliştirilebilecek alanlar var.",
        "Your financial situation has some risks. Spending, debt payments, or essential expenses should be reviewed carefully.":
            "Finansal durumunuzda bazı riskler var. Harcamalar, borç ödemeleri veya temel giderler dikkatlice gözden geçirilmeli.",
        "Your financial situation is critical. A clear budget plan and urgent expense control are recommended.":
            "Finansal durumunuz kritik seviyede. Net bir bütçe planı ve acil gider kontrolü önerilir.",
    };

    return descriptions[description] || description;
}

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
                    {formatPercentage(debtRatio)}. CepFinans AI bu metrikleri
                    kişiselleştirilmiş finansal öneriler üretmek için kullanır.
                </p>
            </div>
        </div>
    );
}

export default DashboardPreview;