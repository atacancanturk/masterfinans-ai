import { describe, expect, it } from "vitest";
import {
    calculateTotalIncome,
    calculateTotalExpenses,
    calculateRemainingMoney,
    calculateSavingRate,
    formatCurrency,
} from "../utils/financeCalculations";

const sampleFinancialData = {
    income: {
        monthlySalary: 60000,
        additionalIncome: 3000,
    },
    expenses: {
        rent: 15000,
        groceries: 7500,
        transportation: 2000,
        bills: 3000,
        entertainment: 4000,
        education: 1500,
        health: 1500,
        shopping: 2500,
        other: 1000,
    },
    debt: {
        creditCardDebt: 18000,
        loanDebt: 35000,
        otherDebt: 0,
        monthlyDebtPayment: 6000,
    },
};

function calculateDebtRatioForTest(financialData) {
    const totalIncome = calculateTotalIncome(financialData);
    const monthlyDebtPayment = Number(
        financialData?.debt?.monthlyDebtPayment || 0
    );

    if (totalIncome <= 0) {
        return 0;
    }

    return (monthlyDebtPayment / totalIncome) * 100;
}

describe("financeCalculations", () => {
    it("calculates total income correctly", () => {
        expect(calculateTotalIncome(sampleFinancialData)).toBe(63000);
    });

    it("calculates total expenses correctly", () => {
        expect(calculateTotalExpenses(sampleFinancialData)).toBe(38000);
    });

    it("calculates remaining money correctly", () => {
        expect(calculateRemainingMoney(sampleFinancialData)).toBe(25000);
    });

    it("calculates saving rate correctly", () => {
        expect(calculateSavingRate(sampleFinancialData)).toBeCloseTo(39.68, 1);
    });

    it("calculates debt payment ratio from income and monthly debt payment", () => {
        expect(calculateDebtRatioForTest(sampleFinancialData)).toBeCloseTo(
            9.52,
            1
        );
    });

    it("formats currency with Turkish number format", () => {
        expect(formatCurrency(63000)).toContain("63");
        expect(formatCurrency(63000)).toContain("TL");
    });
});