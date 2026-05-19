import {
    findRiskyExpenseCategories,
    formatCategoryName,
    formatCurrency,
    formatPercentage,
} from "../utils/financeCalculations";

function RiskyCategoriesPanel({ financialData }) {
    const riskyCategories = findRiskyExpenseCategories(financialData);

    return (
        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl">
            <p className="text-sm font-semibold text-yellow-400">
                Riskli Harcama Alanları
            </p>

            <h3 className="mt-3 text-2xl font-bold text-white">
                Takip edilmesi gereken kategoriler
            </h3>

            {riskyCategories.length === 0 ? (
                <p className="mt-4 text-sm leading-6 text-slate-400">
                    Mevcut kurallara göre riskli isteğe bağlı harcama kategorisi
                    tespit edilmedi. MasterFinans AI eğlence, alışveriş ve diğer esnek
                    giderleri izlemeye devam eder.
                </p>
            ) : (
                <div className="mt-5 space-y-4">
                    {riskyCategories.map((item) => (
                        <div
                            key={item.category}
                            className="rounded-2xl border border-yellow-500/20 bg-yellow-500/5 p-4"
                        >
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <p className="font-semibold text-white">
                                        {formatCategoryName(item.category)}
                                    </p>
                                    <p className="mt-1 text-sm text-slate-400">
                                        {formatCurrency(item.amount)}
                                    </p>
                                </div>

                                <span className="rounded-full bg-yellow-500/10 px-3 py-1 text-xs font-semibold text-yellow-400">
                                    {formatPercentage(item.percentage)}
                                </span>
                            </div>

                            <p className="mt-3 text-sm leading-6 text-slate-400">
                                Bu kategori, gelirin önerilen{" "}
                                {formatPercentage(item.limitPercentage)} sınırının üzerinde.
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default RiskyCategoriesPanel;