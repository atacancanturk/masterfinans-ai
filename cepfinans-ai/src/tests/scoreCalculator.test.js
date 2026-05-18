import { describe, expect, it } from "vitest";
import {
    calculateFinancialHealthScore,
    getScoreLabel,
} from "../utils/scoreCalculator";

const healthyFinancialData = {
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

const riskyFinancialData = {
    income: {
        monthlySalary: 30000,
        additionalIncome: 0,
    },
    expenses: {
        rent: 18000,
        groceries: 9000,
        transportation: 3000,
        bills: 3000,
        entertainment: 4000,
        education: 0,
        health: 0,
        shopping: 4000,
        other: 2000,
    },
    debt: {
        creditCardDebt: 50000,
        loanDebt: 70000,
        otherDebt: 0,
        monthlyDebtPayment: 15000,
    },
};

describe("scoreCalculator", () => {
    it("returns a score between 0 and 100", () => {
        const score = calculateFinancialHealthScore(healthyFinancialData);

        expect(score).toBeGreaterThanOrEqual(0);
        expect(score).toBeLessThanOrEqual(100);
    });

    it("gives better score to healthier financial data", () => {
        const healthyScore = calculateFinancialHealthScore(healthyFinancialData);
        const riskyScore = calculateFinancialHealthScore(riskyFinancialData);

        expect(healthyScore).toBeGreaterThan(riskyScore);
    });

    it("returns a valid score label", () => {
        const score = calculateFinancialHealthScore(healthyFinancialData);
        const label = getScoreLabel(score);

        expect(["Healthy", "Stable", "Risky", "Critical"]).toContain(label);
    });
});