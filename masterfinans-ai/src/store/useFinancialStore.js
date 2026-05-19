import { create } from "zustand";
import { sampleFinancialData } from "../data/sampleFinancialData";
import {
    saveFinancialData,
    loadFinancialData,
    clearFinancialData,
} from "../services/storageService";

export const useFinancialStore = create((set) => ({
    financialData: loadFinancialData() || sampleFinancialData,

    updateFinancialData: (updatedData) => {
        saveFinancialData(updatedData);
        set({ financialData: updatedData });
    },

    resetFinancialData: () => {
        clearFinancialData();
        set({ financialData: sampleFinancialData });
    },
}));