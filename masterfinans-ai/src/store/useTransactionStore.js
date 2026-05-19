import { create } from "zustand";
import { sampleTransactions } from "../data/sampleTransactions";
import {
    saveTransactions,
    loadTransactions,
    clearTransactions,
} from "../services/transactionStorageService";
import { useFinancialStore } from "./useFinancialStore";
import { createFinancialDataFromTransactions } from "../utils/transactionToFinancialData";

function syncFinancialDataWithTransactions(transactions) {
    const currentFinancialData = useFinancialStore.getState().financialData;

    const updatedFinancialData = createFinancialDataFromTransactions(
        transactions,
        currentFinancialData
    );

    useFinancialStore.getState().updateFinancialData(updatedFinancialData);
}

export const useTransactionStore = create((set, get) => ({
    transactions: loadTransactions() || sampleTransactions,

    addTransaction: (transaction) => {
        const newTransaction = {
            ...transaction,
            id: transaction.id || crypto.randomUUID(),
        };

        const updatedTransactions = [newTransaction, ...get().transactions];

        saveTransactions(updatedTransactions);
        set({ transactions: updatedTransactions });
        syncFinancialDataWithTransactions(updatedTransactions);
    },

    updateTransaction: (transactionId, updatedTransaction) => {
        const updatedTransactions = get().transactions.map((transaction) =>
            transaction.id === transactionId
                ? {
                      ...transaction,
                      ...updatedTransaction,
                      id: transactionId,
                  }
                : transaction
        );

        saveTransactions(updatedTransactions);
        set({ transactions: updatedTransactions });
        syncFinancialDataWithTransactions(updatedTransactions);
    },

    deleteTransaction: (transactionId) => {
        const updatedTransactions = get().transactions.filter(
            (transaction) => transaction.id !== transactionId
        );

        saveTransactions(updatedTransactions);
        set({ transactions: updatedTransactions });
        syncFinancialDataWithTransactions(updatedTransactions);
    },

    resetTransactions: () => {
        clearTransactions();
        set({ transactions: sampleTransactions });
        syncFinancialDataWithTransactions(sampleTransactions);
    },

    syncTransactionsToFinancialData: () => {
        syncFinancialDataWithTransactions(get().transactions);
    },
}));