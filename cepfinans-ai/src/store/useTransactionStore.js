import { create } from "zustand";
import { sampleTransactions } from "../data/sampleTransactions";
import {
    saveTransactions,
    loadTransactions,
    clearTransactions,
} from "../services/transactionStorageService";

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
    },

    deleteTransaction: (transactionId) => {
        const updatedTransactions = get().transactions.filter(
            (transaction) => transaction.id !== transactionId
        );

        saveTransactions(updatedTransactions);
        set({ transactions: updatedTransactions });
    },

    resetTransactions: () => {
        clearTransactions();
        set({ transactions: sampleTransactions });
    },
}));