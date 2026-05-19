import { useState } from "react";
import FinancialDataForm from "../components/FinancialDataForm";
import TransactionModal from "../components/manage-data/TransactionModal";
import IncomeExpenseTables from "../components/manage-data/IncomeExpenseTables";
import GoalsAndLiabilitiesTracker from "../components/manage-data/GoalsAndLiabilitiesTracker";
import TransactionList from "../components/manage-data/TransactionList";
import TransactionSummaryCards from "../components/manage-data/TransactionSummaryCards";
import { useFinancialStore } from "../store/useFinancialStore";
import { useTransactionStore } from "../store/useTransactionStore";
import { exportTransactionsToCsv } from "../utils/csvExport";
function ManageDataPage() {
    const financialData = useFinancialStore((state) => state.financialData);
    const transactions = useTransactionStore((state) => state.transactions);
    const addTransaction = useTransactionStore((state) => state.addTransaction);
    const updateTransaction = useTransactionStore(
        (state) => state.updateTransaction
    );
    const deleteTransaction = useTransactionStore(
        (state) => state.deleteTransaction
    );
    const resetTransactions = useTransactionStore(
        (state) => state.resetTransactions
    );
    const syncTransactionsToFinancialData = useTransactionStore(
        (state) => state.syncTransactionsToFinancialData
    );

    const [isTransactionModalOpen, setIsTransactionModalOpen] = useState(false);
    const [transactionToEdit, setTransactionToEdit] = useState(null);

    function handleOpenAddModal() {
        setTransactionToEdit(null);
        setIsTransactionModalOpen(true);
    }

    function handleOpenEditModal(transaction) {
        setTransactionToEdit(transaction);
        setIsTransactionModalOpen(true);
    }

    function handleCloseModal() {
        setIsTransactionModalOpen(false);
        setTransactionToEdit(null);
    }

    function handleSaveTransaction(transaction) {
        if (transactionToEdit) {
            updateTransaction(transactionToEdit.id, transaction);
            return;
        }

        addTransaction(transaction);
    }

    function handleExportTransactions() {
        exportTransactionsToCsv(transactions);
    }

    return (
        <section className="space-y-8">
            <TransactionModal
                isOpen={isTransactionModalOpen}
                onClose={handleCloseModal}
                onSave={handleSaveTransaction}
                transactionToEdit={transactionToEdit}
            />

            <div className="flex flex-col justify-between gap-4 rounded-3xl border border-white/5 bg-[#161B26] p-6 shadow-2xl lg:flex-row lg:items-center">
                <div>
                    <p className="text-sm font-semibold text-finwise-green">
                        Bütçe ve Veri Yönetimi
                    </p>

                    <h2 className="mt-3 text-4xl font-bold tracking-tight text-white">
                        Finansal verilerini yönet
                    </h2>

                    <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-400">
                        Transaction kayıtları Zustand store ve localStorage ile
                        saklanır. Gelir, gider ve borç işlemlerinde yapılan
                        ekleme, silme ve güncelleme işlemleri dashboard metriklerini
                        ve AI context verisini otomatik olarak günceller.
                    </p>
                </div>

                <div className="flex flex-wrap gap-3">
                    <button
                        type="button"
                        onClick={handleOpenAddModal}
                        className="w-fit rounded-xl bg-finwise-green px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-green-500/20 transition hover:bg-green-400"
                    >
                        + İşlem Ekle
                    </button>

                    <button
                        type="button"
                        onClick={handleExportTransactions}
                        disabled={transactions.length === 0}
                        className="w-fit rounded-xl border border-finwise-green/40 px-6 py-3 font-semibold text-finwise-green transition hover:bg-finwise-green/10 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        CSV İndir
                    </button>

                    <button
                        type="button"
                        onClick={syncTransactionsToFinancialData}
                        className="w-fit rounded-xl border border-finwise-blue/40 px-6 py-3 font-semibold text-finwise-blue transition hover:bg-finwise-blue/10"
                    >
                        Dashboard’u Senkronize Et
                    </button>

                    <button
                        type="button"
                        onClick={resetTransactions}
                        className="w-fit rounded-xl border border-slate-700 px-6 py-3 font-semibold text-slate-200 transition hover:border-red-400 hover:text-red-300"
                    >
                        İşlemleri Sıfırla
                    </button>
                </div>
            </div>

            <TransactionSummaryCards transactions={transactions} />

            <div className="rounded-3xl border border-finwise-green/20 bg-finwise-green/5 p-5">
                <p className="text-sm font-semibold text-finwise-green">
                    Veri Dışa Aktarma
                </p>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                    Transaction kayıtlarını CSV formatında indirerek Excel veya Google Sheets
                    üzerinde inceleyebilirsin. Bu özellik kullanıcı verisinin taşınabilirliği
                    için hazırlanmıştır.
                </p>
            </div>

            <TransactionList
                transactions={transactions}
                onDelete={deleteTransaction}
                onEdit={handleOpenEditModal}
            />

            <IncomeExpenseTables financialData={financialData} />

            <GoalsAndLiabilitiesTracker financialData={financialData} />

            <FinancialDataForm />
        </section>
    );
}

export default ManageDataPage;