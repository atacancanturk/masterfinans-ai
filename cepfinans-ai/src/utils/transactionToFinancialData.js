import { sampleFinancialData } from "../data/sampleFinancialData";

const incomeCategoryMap = {
    Maaş: "monthlySalary",
    "Ek Gelir": "additionalIncome",
};

const expenseCategoryMap = {
    Kira: "rent",
    Market: "groceries",
    Ulaşım: "transportation",
    Faturalar: "bills",
    Eğlence: "entertainment",
    Eğitim: "education",
    Sağlık: "health",
    Alışveriş: "shopping",
    Diğer: "other",
};

export function createFinancialDataFromTransactions(
    transactions,
    currentFinancialData = sampleFinancialData
) {
    const income = {
        monthlySalary: 0,
        additionalIncome: 0,
    };

    const expenses = {
        rent: 0,
        groceries: 0,
        transportation: 0,
        bills: 0,
        entertainment: 0,
        education: 0,
        health: 0,
        shopping: 0,
        other: 0,
    };

    const debt = {
        ...currentFinancialData.debt,
        monthlyDebtPayment: 0,
    };

    transactions.forEach((transaction) => {
        const amount = Number(transaction.amount || 0);

        if (transaction.type === "income") {
            const incomeKey = incomeCategoryMap[transaction.category];

            if (incomeKey) {
                income[incomeKey] += amount;
            } else {
                income.additionalIncome += amount;
            }

            return;
        }

        if (transaction.type === "expense") {
            const expenseKey = expenseCategoryMap[transaction.category];

            if (expenseKey) {
                expenses[expenseKey] += amount;
            } else {
                expenses.other += amount;
            }

            return;
        }

        if (transaction.type === "debt") {
            debt.monthlyDebtPayment += amount;
        }
    });

    return {
        ...currentFinancialData,
        income,
        expenses,
        debt,
    };
}