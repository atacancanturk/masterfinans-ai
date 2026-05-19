import { calculateGoalAnalysis } from "../../utils/goalPlanner";
import { analyzeDebt } from "../../utils/debtAnalyzer";
import { formatCurrency, formatPercentage } from "../../utils/financeCalculations";

function GoalsAndLiabilitiesTracker({ financialData }) {
    const goalAnalysis = calculateGoalAnalysis(financialData);
    const debtAnalysis = analyzeDebt(financialData);

    return (
        <div className="grid gap-6 xl:grid-cols-2">
            <TrackerCard
                label="Birikim Hedefi"
                title={financialData.savingGoal.title}
                value={formatCurrency(goalAnalysis.currentSaving)}
                target={formatCurrency(goalAnalysis.targetAmount)}
                progress={goalAnalysis.progressPercentage}
                description={`Hedef durumu: ${goalAnalysis.status}. Kalan hedef ${formatCurrency(
                    goalAnalysis.remainingTargetAmount
                )}.`}
                tone="success"
            />

            <TrackerCard
                label="Borç Yükümlülüğü"
                title="Toplam Borç Takibi"
                value={formatCurrency(debtAnalysis.monthlyDebtPayment)}
                target={formatCurrency(debtAnalysis.totalDebt)}
                progress={Math.min(debtAnalysis.debtRatio, 100)}
                description={`Aylık borç ödeme oranı ${formatPercentage(
                    debtAnalysis.debtRatio
                )}. Risk seviyesi: ${debtAnalysis.riskLevel}.`}
                tone="danger"
            />
        </div>
    );
}

function TrackerCard({
    label,
    title,
    value,
    target,
    progress,
    description,
    tone,
}) {
    const progressColor = tone === "success" ? "bg-finwise-green" : "bg-red-400";
    const labelColor = tone === "success" ? "text-finwise-green" : "text-red-300";

    return (
        <div className="rounded-3xl border border-white/5 bg-[#161B26] p-6 shadow-2xl">
            <p className={`text-sm font-semibold ${labelColor}`}>{label}</p>

            <div className="mt-3 flex items-start justify-between gap-4">
                <div>
                    <h3 className="text-2xl font-bold text-white">{title}</h3>

                    <p className="mt-2 text-sm leading-6 text-slate-400">
                        {description}
                    </p>
                </div>

                <span className="rounded-full border border-slate-700 px-3 py-1 text-xs font-semibold text-slate-300">
                    %{progress.toFixed(0)}
                </span>
            </div>

            <div className="mt-6">
                <div className="mb-2 flex items-center justify-between text-xs">
                    <span className="text-slate-400">Mevcut: {value}</span>
                    <span className="text-slate-400">Hedef/Toplam: {target}</span>
                </div>

                <div className="h-3 overflow-hidden rounded-full bg-slate-800">
                    <div
                        className={`h-full rounded-full transition-all duration-500 ${progressColor}`}
                        style={{ width: `${Math.min(progress, 100)}%` }}
                    />
                </div>
            </div>
        </div>
    );
}

export default GoalsAndLiabilitiesTracker;