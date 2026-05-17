import { useMemo, useState } from "react";
import { formatCurrency } from "../../utils/financeCalculations";
import { getTransactionTone } from "../../utils/transactionCalculations";

function TransactionList({ transactions, onDelete, onEdit }) {
    const [searchTerm, setSearchTerm] = useState("");
    const [typeFilter, setTypeFilter] = useState("all");

    const filteredTransactions = useMemo(() => {
        return transactions.filter((transaction) => {
            const matchesType =
                typeFilter === "all" || transaction.type === typeFilter;

            const searchableText = `${transaction.title} ${transaction.category} ${transaction.date}`.toLowerCase();

            const matchesSearch = searchableText.includes(
                searchTerm.toLowerCase()
            );

            return matchesType && matchesSearch;
        });
    }, [transactions, searchTerm, typeFilter]);

    return (
        <div className="rounded-3xl border border-white/5 bg-[#161B26] p-6 shadow-2xl">
            <div className="mb-5 flex flex-col justify-between gap-3 xl:flex-row xl:items-end">
                <div>
                    <p className="text-sm font-semibold text-finwise-blue">
                        Transaction Records
                    </p>

                    <h3 className="mt-2 text-2xl font-bold text-white">
                        Son finansal işlemler
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-400">
                        Gelir, gider ve borç işlemleri localStorage destekli
                        transaction store içinde saklanır.
                    </p>
                </div>

                <div className="flex flex-col gap-3 md:flex-row">
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(event) => setSearchTerm(event.target.value)}
                        placeholder="İşlem ara..."
                        className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-finwise-blue"
                    />

                    <select
                        value={typeFilter}
                        onChange={(event) => setTypeFilter(event.target.value)}
                        className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-finwise-blue"
                    >
                        <option value="all">Tüm İşlemler</option>
                        <option value="income">Gelir</option>
                        <option value="expense">Gider</option>
                        <option value="debt">Borç</option>
                    </select>
                </div>
            </div>

            <div className="mb-4 flex flex-wrap gap-3">
                <span className="rounded-full border border-slate-700 px-3 py-1 text-xs font-semibold text-slate-300">
                    Toplam: {transactions.length} kayıt
                </span>

                <span className="rounded-full border border-finwise-blue/30 bg-finwise-blue/10 px-3 py-1 text-xs font-semibold text-finwise-blue">
                    Gösterilen: {filteredTransactions.length} kayıt
                </span>
            </div>

            {filteredTransactions.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-700 p-6 text-center">
                    <p className="text-sm text-slate-400">
                        Arama veya filtreye uygun transaction bulunamadı.
                    </p>
                </div>
            ) : (
                <div className="overflow-hidden rounded-2xl border border-slate-800">
                    {filteredTransactions.map((transaction) => {
                        const tone = getTransactionTone(transaction.type);

                        return (
                            <div
                                key={transaction.id}
                                className="group flex flex-col gap-4 border-b border-slate-800 bg-slate-950/40 px-4 py-4 last:border-b-0 transition hover:bg-slate-900/80 md:flex-row md:items-center md:justify-between"
                            >
                                <div>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <p className="text-sm font-semibold text-white">
                                            {transaction.title}
                                        </p>

                                        <span
                                            className={`rounded-full border px-2 py-1 text-xs font-semibold ${tone.className}`}
                                        >
                                            {tone.label}
                                        </span>
                                    </div>

                                    <p className="mt-1 text-xs text-slate-500">
                                        {transaction.category} · {transaction.date}
                                    </p>
                                </div>

                                <div className="flex items-center justify-between gap-4 md:justify-end">
                                    <p className="text-sm font-semibold text-white">
                                        {formatCurrency(transaction.amount)}
                                    </p>

                                    <div className="flex gap-2 opacity-100 transition-all duration-300 md:opacity-0 md:group-hover:opacity-100">
                                        <button
                                            type="button"
                                            onClick={() => onEdit(transaction)}
                                            className="rounded-lg border border-slate-700 px-2 py-1 text-xs text-slate-300 transition hover:border-finwise-blue hover:text-finwise-blue"
                                        >
                                            Edit
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => onDelete(transaction.id)}
                                            className="rounded-lg border border-slate-700 px-2 py-1 text-xs text-slate-300 transition hover:border-red-400 hover:text-red-300"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            <p className="mt-4 text-xs leading-5 text-slate-500">
                Edit ve Delete işlemleri transaction store üzerinden çalışır. Her
                değişiklik dashboard ve AI context verisini otomatik günceller.
            </p>
        </div>
    );
}

export default TransactionList;