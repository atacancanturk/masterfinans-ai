import { describe, expect, it } from "vitest";
import { createFinancialDataFromTransactions } from "../utils/transactionToFinancialData";

const baseFinancialData = {
    income: {
        monthlySalary: 0,
        additionalIncome: 0,
    },
    expenses: {
        rent: 0,
        groceries: 0,
        transportation: 0,
        bills: 0,
        entertainment: 0,
        education: 0,
        health: 0,
        shopping: 0,
        other: 0,
    },
    debt: {
        creditCardDebt: 18000,
        loanDebt: 35000,
        otherDebt: 0,
        monthlyDebtPayment: 0,
    },
    savingGoal: {
        goalName: "Acil Durum Fonu",
        targetAmount: 20000,
        currentAmount: 5000,
        targetMonths: 3,
    },
};

const transactions = [
    {
        id: "tx-1",
        title: "Aylık maaş",
        category: "Maaş",
        amount: 60000,
        type: "income",
        date: "2026-05-01",
    },
    {
        id: "tx-2",
        title: "Ek gelir",
        category: "Ek Gelir",
        amount: 3000,
        type: "income",
        date: "2026-05-05",
    },
    {
        id: "tx-3",
        title: "Kira ödemesi",
        category: "Kira",
        amount: 15000,
        type: "expense",
        date: "2026-05-02",
    },
    {
        id: "tx-4",
        title: "Market",
        category: "Market",
        amount: 7500,
        type: "expense",
        date: "2026-05-04",
    },
    {
        id: "tx-5",
        title: "Kredi kartı ödemesi",
        category: "Borç Ödemesi",
        amount: 6000,
        type: "debt",
        date: "2026-05-20",
    },
];

describe("transactionToFinancialData", () => {
    it("maps income transactions correctly", () => {
        const result = createFinancialDataFromTransactions(
            transactions,
            baseFinancialData
        );

        expect(result.income.monthlySalary).toBe(60000);
        expect(result.income.additionalIncome).toBe(3000);
    });

    it("maps expense transactions correctly", () => {
        const result = createFinancialDataFromTransactions(
            transactions,
            baseFinancialData
        );

        expect(result.expenses.rent).toBe(15000);
        expect(result.expenses.groceries).toBe(7500);
    });

    it("maps debt transactions to monthly debt payment", () => {
        const result = createFinancialDataFromTransactions(
            transactions,
            baseFinancialData
        );

        expect(result.debt.monthlyDebtPayment).toBe(6000);
    });

    it("preserves existing debt totals and saving goal", () => {
        const result = createFinancialDataFromTransactions(
            transactions,
            baseFinancialData
        );

        expect(result.debt.creditCardDebt).toBe(18000);
        expect(result.debt.loanDebt).toBe(35000);
        expect(result.savingGoal.targetAmount).toBe(20000);
    });
});