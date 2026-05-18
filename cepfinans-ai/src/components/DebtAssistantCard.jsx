import {
    analyzeDebt,
    getDebtRiskBadgeClass,
    getDebtRecommendation,
    findLargestDebtSource,
} from "../utils/debtAnalyzer";
import {
    formatCurrency,
    formatPercentage,
} from "../utils/financeCalculations";

function translateDebtRisk(riskLevel) {
    const risks = {
        Low: "Düşük",
        Moderate: "Orta",
        High: "Yüksek",
        Critical: "Kritik",
    };

    return risks[riskLevel] || riskLevel;
}

function translateDebtLabel(label) {
    const labels = {
        "Credit Card Debt": "Kredi Kartı Borcu",
        "Loan Debt": "Kredi Borcu",
        "Other Debt": "Diğer Borç",
        "No Debt": "Borç Yok",
    };

    return labels[label] || label;
}

function translateDebtDescription(description) {
    const descriptions = {
        "Your monthly debt payment is at a manageable level compared to your income.":
            "Aylık borç ödemeniz gelirinize kıyasla yönetilebilir seviyede.",
        "Your debt payment ratio is moderate. It is manageable, but you should monitor it closely.":
            "Borç ödeme oranınız orta seviyede. Yönetilebilir durumda olsa da yakından takip edilmelidir.",
        "Your debt burden is high. You should carefully review repayment priorities and avoid taking new debt.":
            "Borç yükünüz yüksek. Ödeme önceliklerinizi dikkatlice gözden geçirmeli ve yeni borç almaktan kaçınmalısınız.",
        "Your monthly debt payment takes a very large portion of your income. Reducing debt pressure should be a priority.":
            "Aylık borç ödemeniz gelirinizin çok büyük bir bölümünü kaplıyor. Borç baskısını azaltmak öncelik olmalıdır.",
    };

    return descriptions[description] || description;
}

function translateDebtRecommendation(recommendation) {
    return recommendation
        .replace("You currently have no recorded debt. This gives you more flexibility for saving and future planning.", "Kayıtlı borcunuz bulunmuyor. Bu durum birikim ve gelecek planlaması için size daha fazla esneklik sağlar.")
        .replace("Your debt payment ratio is", "Borç ödeme oranınız")
        .replace("which looks manageable. Continue making regular payments and avoid unnecessary new debt.", "seviyesinde ve yönetilebilir görünüyor. Düzenli ödeme yapmaya devam edin ve gereksiz yeni borçlardan kaçının.")
        .replace("Try to keep monthly debt payments under control and prioritize high-interest debts such as credit card debt.", "Aylık borç ödemelerini kontrol altında tutmaya çalışın ve kredi kartı gibi yüksek faizli borçlara öncelik verin.")
        .replace("Your monthly debt payment is", "Aylık borç ödemeniz")
        .replace("Consider reducing flexible expenses and focusing on high-priority debts first.", "Esnek giderleri azaltmayı ve öncelikli borçlara odaklanmayı düşünebilirsiniz.")
        .replace("Your debt burden is critical. Monthly debt payments are taking", "Borç yükünüz kritik seviyede. Aylık borç ödemeleri gelirinizin")
        .replace("of your income. A strict repayment plan is strongly recommended.", "kadarını kaplıyor. Daha sıkı bir ödeme planı önerilir.");
}

function DebtAssistantCard({ financialData }) {
    const debtAnalysis = analyzeDebt(financialData);
    const badgeClass = getDebtRiskBadgeClass(debtAnalysis.riskLevel);
    const recommendation = getDebtRecommendation(debtAnalysis);
    const largestDebtSource = findLargestDebtSource(debtAnalysis);

    return (
        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl">
            <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-start">
                <div>
                    <p className="text-sm font-semibold text-finwise-blue">
                        Borç Asistanı
                    </p>

                    <h3 className="mt-2 text-2xl font-bold text-white">
                        Borç yükü ve ödeme analizi
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-400">
                        MasterFinans AI borç ödemelerinizi gelirinize göre analiz eder
                        ve borç risk seviyenizi gösterir.
                    </p>
                </div>

                <span
                    className={`w-fit rounded-full px-4 py-2 text-sm font-semibold ${badgeClass}`}
                >
                    {translateDebtRisk(debtAnalysis.riskLevel)} Risk
                </span>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                <DebtMetric
                    label="Toplam Borç"
                    value={formatCurrency(debtAnalysis.totalDebt)}
                />

                <DebtMetric
                    label="Aylık Borç Ödemesi"
                    value={formatCurrency(debtAnalysis.monthlyDebtPayment)}
                />

                <DebtMetric
                    label="Borç Ödeme Oranı"
                    value={formatPercentage(debtAnalysis.debtRatio)}
                />

                <DebtMetric
                    label="En Büyük Borç Kaynağı"
                    value={translateDebtLabel(largestDebtSource.label)}
                />
            </div>

            <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_1fr]">
                <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
                    <p className="text-sm font-semibold text-white">Borç Dağılımı</p>

                    <div className="mt-4 space-y-3">
                        {debtAnalysis.debtBreakdown.map((debtItem) => (
                            <div
                                key={debtItem.type}
                                className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3"
                            >
                                <span className="text-sm text-slate-300">
                                    {translateDebtLabel(debtItem.label)}
                                </span>

                                <span className="text-sm font-semibold text-white">
                                    {formatCurrency(debtItem.amount)}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="space-y-5">
                    <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
                        <p className="text-sm font-semibold text-finwise-blue">
                            Risk Analizi
                        </p>

                        <p className="mt-2 text-sm leading-6 text-slate-300">
                            {translateDebtDescription(debtAnalysis.riskDescription)}
                        </p>
                    </div>

                    <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
                        <p className="text-sm font-semibold text-finwise-green">
                            Öneri
                        </p>

                        <p className="mt-2 text-sm leading-6 text-slate-300">
                            {translateDebtRecommendation(recommendation)}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

function DebtMetric({ label, value }) {
    return (
        <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
            <p className="text-sm text-finwise-muted">{label}</p>
            <p className="mt-2 text-xl font-bold text-white">{value}</p>
        </div>
    );
}

export default DebtAssistantCard;