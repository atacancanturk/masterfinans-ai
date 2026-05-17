import { useState } from "react";
import FinancialDataForm from "../components/FinancialDataForm";
import TransactionModal from "../components/manage-data/TransactionModal";
import IncomeExpenseTables from "../components/manage-data/IncomeExpenseTables";
import GoalsAndLiabilitiesTracker from "../components/manage-data/GoalsAndLiabilitiesTracker";
import { useFinancialStore } from "../store/useFinancialStore";

function ManageDataPage() {
    const financialData = useFinancialStore((state) => state.financialData);
    const [isTransactionModalOpen, setIsTransactionModalOpen] = useState(false);
    const [demoTransactions, setDemoTransactions] = useState([]);

    function handleSaveTransaction(transaction) {
        setDemoTransactions((previousTransactions) => [
            transaction,
            ...previousTransactions,
        ]);
    }

    return (
        <section className="space-y-8">
            <TransactionModal
                isOpen={isTransactionModalOpen}
                onClose={() => setIsTransactionModalOpen(false)}
                onSave={handleSaveTransaction}
            />

            <div className="flex flex-col justify-between gap-4 rounded-3xl border border-white/5 bg-[#161B26] p-6 shadow-2xl lg:flex-row lg:items-center">
                <div>
                    <p className="text-sm font-semibold text-finwise-green">
                        Budget & Data Management
                    </p>

                    <h2 className="mt-3 text-4xl font-bold tracking-tight text-white">
                        Finansal verilerini yönet
                    </h2>

                    <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-400">
                        Gelir, gider, borç ve birikim hedefi bilgilerini buradan
                        yönetebilirsin. Güncellenen veriler dashboard, grafikler,
                        AI asistan ve rapor context’i üzerinde anında etkili olur.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => setIsTransactionModalOpen(true)}
                    className="w-fit rounded-xl bg-finwise-green px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-green-500/20 transition hover:bg-green-400"
                >
                    + Add Transaction
                </button>
            </div>

            {demoTransactions.length > 0 && (
                <div className="rounded-3xl border border-finwise-blue/30 bg-finwise-blue/10 p-5 shadow-xl">
                    <p className="text-sm font-semibold text-finwise-blue">
                        Son Eklenen Demo İşlemler
                    </p>

                    <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                        {demoTransactions.slice(0, 6).map((transaction) => (
                            <div
                                key={transaction.id}
                                className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <div>
                                        <p className="text-sm font-semibold text-white">
                                            {transaction.title}
                                        </p>
                                        <p className="mt-1 text-xs text-slate-500">
                                            {transaction.category} · {transaction.date}
                                        </p>
                                    </div>

                                    <span className="rounded-full border border-slate-700 px-2 py-1 text-xs text-slate-300">
                                        {transaction.type}
                                    </span>
                                </div>

                                <p className="mt-3 text-lg font-bold text-white">
                                    {transaction.amount.toLocaleString("tr-TR")} TL
                                </p>
                            </div>
                        ))}
                    </div>

                    <p className="mt-4 text-xs leading-5 text-slate-400">
                        Bu kayıtlar şimdilik demo state içinde tutulur. Bir sonraki
                        adımda transaction store ve LocalStorage desteği eklenecek.
                    </p>
                </div>
            )}

            <IncomeExpenseTables financialData={financialData} />

            <GoalsAndLiabilitiesTracker financialData={financialData} />

            <FinancialDataForm />
        </section>
    );
}

export default ManageDataPage;