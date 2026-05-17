import { formatCurrency } from "../../utils/financeCalculations";

function IncomeExpenseTables({ financialData }) {
    const incomeRows = [
        {
            id: "monthlySalary",
            name: "Aylık Maaş",
            amount: financialData.income.monthlySalary,
        },
        {
            id: "additionalIncome",
            name: "Ek Gelir",
            amount: financialData.income.additionalIncome,
        },
    ];

    const expenseRows = [
        {
            id: "rent",
            name: "Kira",
            amount: financialData.expenses.rent,
        },
        {
            id: "groceries",
            name: "Market",
            amount: financialData.expenses.groceries,
        },
        {
            id: "transportation",
            name: "Ulaşım",
            amount: financialData.expenses.transportation,
        },
        {
            id: "bills",
            name: "Faturalar",
            amount: financialData.expenses.bills,
        },
        {
            id: "entertainment",
            name: "Eğlence",
            amount: financialData.expenses.entertainment,
        },
        {
            id: "education",
            name: "Eğitim",
            amount: financialData.expenses.education,
        },
        {
            id: "health",
            name: "Sağlık",
            amount: financialData.expenses.health,
        },
        {
            id: "shopping",
            name: "Alışveriş",
            amount: financialData.expenses.shopping,
        },
        {
            id: "other",
            name: "Diğer",
            amount: financialData.expenses.other,
        },
    ];

    return (
        <div className="grid gap-6 xl:grid-cols-2">
            <DataTable
                title="Gelir Kalemleri"
                description="Aylık gelir kaynaklarının hızlı görünümü."
                rows={incomeRows}
                tone="income"
            />

            <DataTable
                title="Gider Kalemleri"
                description="Kategori bazlı aylık gider kalemleri."
                rows={expenseRows}
                tone="expense"
            />
        </div>
    );
}

function DataTable({ title, description, rows, tone }) {
    const toneClass =
        tone === "income" ? "text-finwise-green" : "text-orange-300";

    return (
        <div className="rounded-3xl border border-white/5 bg-[#161B26] p-6 shadow-2xl">
            <div className="mb-5">
                <p className={`text-sm font-semibold ${toneClass}`}>{title}</p>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                    {description}
                </p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-800">
                {rows.map((row) => (
                    <div
                        key={row.id}
                        className="group flex items-center justify-between gap-4 border-b border-slate-800 bg-slate-950/40 px-4 py-4 last:border-b-0 transition hover:bg-slate-900/80"
                    >
                        <div>
                            <p className="text-sm font-semibold text-white">
                                {row.name}
                            </p>

                            <p className="mt-1 text-xs text-slate-500">
                                Kategori kodu: {row.id}
                            </p>
                        </div>

                        <div className="flex items-center gap-4">
                            <p className="text-sm font-semibold text-white">
                                {formatCurrency(row.amount)}
                            </p>

                            <div className="flex gap-2 opacity-0 transition-all duration-300 group-hover:opacity-100">
                                <button
                                    type="button"
                                    className="rounded-lg border border-slate-700 px-2 py-1 text-xs text-slate-300 transition hover:border-finwise-blue hover:text-finwise-blue"
                                >
                                    Edit
                                </button>

                                <button
                                    type="button"
                                    className="rounded-lg border border-slate-700 px-2 py-1 text-xs text-slate-300 transition hover:border-red-400 hover:text-red-300"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <p className="mt-4 text-xs leading-5 text-slate-500">
                Edit/Delete kontrolleri şu anda UI hazırlığıdır. Transaction modeline
                geçildiğinde gerçek CRUD işlemlerine bağlanacaktır.
            </p>
        </div>
    );
}

export default IncomeExpenseTables;