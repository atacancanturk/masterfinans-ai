import {
    calculateTotalIncome,
    formatCategoryName,
    formatCurrency,
} from "../../utils/financeCalculations";

const categoryLimits = {
    groceries: 15,
    entertainment: 10,
    shopping: 10,
    transportation: 8,
    bills: 10,
};

function getLimitColor(usage) {
    if (usage >= 100) {
        return "bg-red-400";
    }

    if (usage >= 80) {
        return "bg-orange-400";
    }

    return "bg-finwise-green";
}

function CategoryLimitTracker({ financialData }) {
    const totalIncome = calculateTotalIncome(financialData);

    const trackedCategories = Object.entries(categoryLimits).map(
        ([category, limitPercentage]) => {
            const amount = financialData.expenses[category] || 0;
            const categoryPercentage =
                totalIncome === 0 ? 0 : (amount / totalIncome) * 100;
            const usage = limitPercentage === 0 ? 0 : (categoryPercentage / limitPercentage) * 100;

            return {
                category,
                amount,
                limitPercentage,
                categoryPercentage,
                usage,
            };
        }
    );

    return (
        <div className="rounded-3xl border border-white/5 bg-[#161B26] p-6 shadow-2xl">
            <div className="mb-6">
                <p className="text-sm font-semibold text-finwise-green">
                    Kategori Limit Takibi
                </p>

                <h3 className="mt-2 text-2xl font-bold text-white">
                    Alt bütçe kullanımı
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                    Esnek gider kategorilerinin önerilen bütçe limitlerine göre
                    kullanım oranı.
                </p>
            </div>

            <div className="space-y-5">
                {trackedCategories.map((item) => (
                    <div key={item.category}>
                        <div className="mb-2 flex items-center justify-between gap-4">
                            <div>
                                <p className="text-sm font-semibold text-white">
                                    {formatCategoryName(item.category)}
                                </p>
                                <p className="text-xs text-slate-500">
                                    {formatCurrency(item.amount)} · Gelirin %
                                    {item.categoryPercentage.toFixed(1)}
                                </p>
                            </div>

                            <span
                                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                    item.usage >= 100
                                        ? "bg-red-500/10 text-red-300"
                                        : item.usage >= 80
                                          ? "bg-orange-500/10 text-orange-300"
                                          : "bg-green-500/10 text-green-300"
                                }`}
                            >
                                %{item.usage.toFixed(0)}
                            </span>
                        </div>

                        <div className="h-3 overflow-hidden rounded-full bg-slate-800">
                            <div
                                className={`h-full rounded-full transition-all duration-500 ${getLimitColor(
                                    item.usage
                                )}`}
                                style={{ width: `${Math.min(item.usage, 100)}%` }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default CategoryLimitTracker;