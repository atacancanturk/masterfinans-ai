import { formatCurrency } from "../../utils/financeCalculations";
import { calculateTransactionTotalByType } from "../../utils/transactionCalculations";

function translateTone(tone) {
    const tones = {
        income: "Gelir",
        expense: "Gider",
        debt: "Borç",
    };

    return tones[tone] || tone;
}

function TransactionSummaryCards({ transactions }) {
    const incomeTotal = calculateTransactionTotalByType(transactions, "income");
    const expenseTotal = calculateTransactionTotalByType(transactions, "expense");
    const debtTotal = calculateTransactionTotalByType(transactions, "debt");

    return (
        <div className="grid gap-5 md:grid-cols-3">
            <SummaryCard
                label="İşlem Geliri"
                value={formatCurrency(incomeTotal)}
                description="İşlem kayıtlarındaki toplam gelir."
                tone="income"
            />

            <SummaryCard
                label="İşlem Gideri"
                value={formatCurrency(expenseTotal)}
                description="İşlem kayıtlarındaki toplam gider."
                tone="expense"
            />

            <SummaryCard
                label="Borç İşlemleri"
                value={formatCurrency(debtTotal)}
                description="Borç tipi işlem toplamı."
                tone="debt"
            />
        </div>
    );
}

function SummaryCard({ label, value, description, tone }) {
    const toneClasses = {
        income: "text-finwise-green border-finwise-green/30 bg-finwise-green/10",
        expense: "text-orange-300 border-orange-500/30 bg-orange-500/10",
        debt: "text-red-300 border-red-500/30 bg-red-500/10",
    };

    return (
        <div className="rounded-3xl border border-white/5 bg-[#161B26] p-6 shadow-2xl">
            <div className="mb-4 flex items-start justify-between gap-4">
                <p className="text-sm font-medium text-slate-400">{label}</p>

                <span
                    className={`rounded-full border px-3 py-1 text-xs font-semibold ${toneClasses[tone]}`}
                >
                    {translateTone(tone)}
                </span>
            </div>

            <h3 className="text-3xl font-bold tracking-tight text-white">
                {value}
            </h3>

            <p className="mt-3 text-sm leading-6 text-slate-400">
                {description}
            </p>
        </div>
    );
}

export default TransactionSummaryCards;