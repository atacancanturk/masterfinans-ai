import {
    calculateTotalExpenses,
    calculateTotalIncome,
    formatCurrency,
    formatPercentage,
} from "../../utils/financeCalculations";

function getProgressColor(expenseRatio) {
    if (expenseRatio >= 75) {
        return "bg-red-400";
    }

    if (expenseRatio >= 60) {
        return "bg-orange-400";
    }

    return "bg-finwise-green";
}

function ExpenseCard({ financialData }) {
    const totalIncome = calculateTotalIncome(financialData);
    const totalExpenses = calculateTotalExpenses(financialData);
    const expenseRatio = totalIncome === 0 ? 0 : (totalExpenses / totalIncome) * 100;
    const progressWidth = Math.min(expenseRatio, 100);

    return (
        <div className="rounded-3xl border border-white/5 bg-[#161B26] p-6 shadow-2xl transition-all duration-300 ease-in-out hover:-translate-y-1 hover:border-orange-400/40">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <p className="text-sm font-medium text-slate-400">Toplam Gider</p>

                    <h3 className="mt-3 text-3xl font-bold tracking-tight text-white">
                        {formatCurrency(totalExpenses)}
                    </h3>
                </div>

                <span className="rounded-full border border-orange-400/30 bg-orange-400/10 px-3 py-1 text-xs font-semibold text-orange-300">
                    Gider
                </span>
            </div>

            <div className="mt-5">
                <div className="mb-2 flex items-center justify-between text-xs">
                    <span className="text-slate-400">Gider / Gelir Oranı</span>
                    <span className="font-semibold text-slate-200">
                        {formatPercentage(expenseRatio)}
                    </span>
                </div>

                <div className="h-3 overflow-hidden rounded-full bg-slate-800">
                    <div
                        className={`h-full rounded-full transition-all duration-500 ${getProgressColor(
                            expenseRatio
                        )}`}
                        style={{ width: `${progressWidth}%` }}
                    />
                </div>
            </div>
        </div>
    );
}

export default ExpenseCard;