import { describe, expect, it } from "vitest";
import { detectTransactionAnomalies } from "../utils/anomalyDetector";

describe("anomalyDetector", () => {
    it("detects high amount expense transactions", () => {
        const transactions = [
            {
                id: "tx-1",
                title: "Market",
                category: "Market",
                amount: 1000,
                type: "expense",
                date: "2026-05-01",
            },
            {
                id: "tx-2",
                title: "Büyük alışveriş",
                category: "Alışveriş",
                amount: 40000,
                type: "expense",
                date: "2026-05-02",
            },
        ];

        const anomalies = detectTransactionAnomalies(transactions);

        expect(anomalies.some((anomaly) => anomaly.type === "high_amount")).toBe(
            true
        );
    });

    it("detects possible duplicate transactions", () => {
        const transactions = [
            {
                id: "tx-1",
                title: "Market alışverişi",
                category: "Market",
                amount: 2500,
                type: "expense",
                date: "2026-05-01",
            },
            {
                id: "tx-2",
                title: "Market alışverişi",
                category: "Market",
                amount: 2500,
                type: "expense",
                date: "2026-05-01",
            },
        ];

        const anomalies = detectTransactionAnomalies(transactions);

        expect(
            anomalies.some((anomaly) => anomaly.type === "possible_duplicate")
        ).toBe(true);
    });

    it("returns empty array when there is no anomaly", () => {
        const transactions = [
            {
                id: "tx-1",
                title: "Market",
                category: "Market",
                amount: 1000,
                type: "expense",
                date: "2026-05-01",
            },
            {
                id: "tx-2",
                title: "Ulaşım",
                category: "Ulaşım",
                amount: 800,
                type: "expense",
                date: "2026-05-02",
            },
        ];

        const anomalies = detectTransactionAnomalies(transactions);

        expect(anomalies).toHaveLength(0);
    });
});