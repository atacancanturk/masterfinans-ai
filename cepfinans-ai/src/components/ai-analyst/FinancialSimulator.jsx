import { useState } from "react";
import {
    calculateRemainingMoney,
    calculateTotalExpenses,
    calculateTotalIncome,
    formatCurrency,
    formatPercentage,
} from "../../utils/financeCalculations";
import { calculateFinancialHealthScore } from "../../utils/scoreCalculator";

function FinancialSimulator({ financialData }) {
    const [scenarioAmount, setScenarioAmount] = useState(30000);
    const [scenarioTitle, setScenarioTitle] = useState("Laptop satın alma");

    const currentScore = calculateFinancialHealthScore(financialData);
    const totalIncome = calculateTotalIncome(financialData);
    const totalExpenses = calculateTotalExpenses(financialData);
    const currentRemainingMoney = calculateRemainingMoney(financialData);

    const simulatedExpenses = totalExpenses + Number(scenarioAmount || 0);
    const simulatedRemainingMoney = totalIncome - simulatedExpenses;
    const simulatedSavingRate =
        totalIncome === 0 ? 0 : (simulatedRemainingMoney / totalIncome) * 100;

    const simulatedData = {
        ...financialData,
        expenses: {
            ...financialData.expenses,
            other:
                financialData.expenses.other + Number(scenarioAmount || 0),
        },
    };

    const simulatedScore = calculateFinancialHealthScore(simulatedData);
    const scoreChange = simulatedScore - currentScore;

    return (
        <div className="rounded-3xl border border-white/5 bg-[#161B26] p-6 shadow-2xl">
            <div className="mb-6">
                <p className="text-sm font-semibold text-finwise-blue">
                    Financial Simulator
                </p>

                <h3 className="mt-2 text-2xl font-bold text-white">
                    Finansal senaryo simülasyonu
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                    Olası büyük bir harcamanın finansal sağlık skoruna, kalan
                    paraya ve birikim oranına etkisini hızlıca gör.
                </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                <label className="block">
                    <span className="text-sm font-medium text-slate-300">
                        Senaryo adı
                    </span>

                    <input
                        type="text"
                        value={scenarioTitle}
                        onChange={(event) => setScenarioTitle(event.target.value)}
                        className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-finwise-blue"
                    />
                </label>

                <label className="block">
                    <span className="text-sm font-medium text-slate-300">
                        Ek harcama tutarı
                    </span>

                    <input
                        type="number"
                        min="0"
                        value={scenarioAmount}
                        onChange={(event) => setScenarioAmount(event.target.value)}
                        className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-finwise-blue"
                    />
                </label>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
                <SimulationMetric
                    label="Mevcut Skor"
                    value={`${currentScore}/100`}
                    description="Şu anki finansal sağlık skoru"
                />

                <SimulationMetric
                    label="Simüle Skor"
                    value={`${simulatedScore}/100`}
                    description={
                        scoreChange >= 0
                            ? `Skor değişimi +${scoreChange}`
                            : `Skor değişimi ${scoreChange}`
                    }
                />

                <SimulationMetric
                    label="Kalan Para"
                    value={formatCurrency(simulatedRemainingMoney)}
                    description={`Simüle birikim oranı ${formatPercentage(
                        simulatedSavingRate
                    )}`}
                />
            </div>

            <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
                <div className="mb-3 flex items-center justify-between text-sm">
                    <span className="font-semibold text-white">
                        {scenarioTitle || "Senaryo"}
                    </span>

                    <span
                        className={
                            simulatedRemainingMoney >= 0
                                ? "text-finwise-green"
                                : "text-red-300"
                        }
                    >
                        {simulatedRemainingMoney >= 0
                            ? "Bütçe pozitif"
                            : "Bütçe negatif"}
                    </span>
                </div>

                <div className="h-3 overflow-hidden rounded-full bg-slate-800">
                    <div
                        className={`h-full rounded-full transition-all duration-500 ${
                            simulatedRemainingMoney >= 0
                                ? "bg-finwise-green"
                                : "bg-red-400"
                        }`}
                        style={{
                            width: `${Math.min(
                                Math.abs(
                                    totalIncome === 0
                                        ? 0
                                        : (simulatedExpenses / totalIncome) * 100
                                ),
                                100
                            )}%`,
                        }}
                    />
                </div>

                <p className="mt-3 text-sm leading-6 text-slate-400">
                    Bu senaryo toplam giderleri {formatCurrency(simulatedExpenses)}
                    seviyesine çıkarır. Mevcut gelir {formatCurrency(totalIncome)}.
                </p>
            </div>
        </div>
    );
}

function SimulationMetric({ label, value, description }) {
    return (
        <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
            <p className="text-sm text-slate-400">{label}</p>
            <p className="mt-2 text-2xl font-bold text-white">{value}</p>
            <p className="mt-2 text-xs leading-5 text-slate-500">
                {description}
            </p>
        </div>
    );
}

export default FinancialSimulator;