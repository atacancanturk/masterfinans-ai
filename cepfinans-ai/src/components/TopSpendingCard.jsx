import {
    findTopExpenseCategory,
    formatCategoryName,
    formatCurrency,
    calculateTotalExpenses,
} from "../utils/financeCalculations";

function TopSpendingCard({ financialData }) {
    const topExpense = findTopExpenseCategory(financialData);
    const totalExpenses = calculateTotalExpenses(financialData);
    const percentage =
        totalExpenses === 0 ? 0 : (topExpense.amount / totalExpenses) * 100;

    return (
        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl">
            <p className="text-sm font-semibold text-finwise-green">
                En Yüksek Harcama Kategorisi
            </p>

            <h3 className="mt-3 text-3xl font-bold text-white">
                {formatCategoryName(topExpense.category)}
            </h3>

            <p className="mt-2 text-2xl font-semibold text-finwise-blue">
                {formatCurrency(topExpense.amount)}
            </p>

            <p className="mt-4 text-sm leading-6 text-slate-400">
                Bu kategori toplam aylık giderlerinizin %{percentage.toFixed(1)}
                kadarını oluşturuyor.
            </p>
        </div>
    );
}

export default TopSpendingCard;