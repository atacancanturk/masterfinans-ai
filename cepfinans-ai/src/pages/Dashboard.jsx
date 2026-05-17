import MonthlyReportPanel from "../components/MonthlyReportPanel";
import AiAssistantPanel from "../components/AiAssistantPanel";
import DebtAssistantCard from "../components/DebtAssistantCard";
import GoalPlannerCard from "../components/GoalPlannerCard";
import FinancialDataForm from "../components/FinancialDataForm";
import ExpenseChart from "../components/ExpenseChart";
import TopSpendingCard from "../components/TopSpendingCard";
import RiskyCategoriesPanel from "../components/RiskyCategoriesPanel";
import DashboardHeader from "../components/DashboardHeader";
import FinancialSummaryGrid from "../components/FinancialSummaryGrid";
import {
    calculateFinancialHealthScore,
    getScoreLabel,
    getScoreDescription,
    getScoreBadgeClass,
    getScoreTextClass,
} from "../utils/scoreCalculator";

function Dashboard({
    financialData,
    onUpdateFinancialData,
    onResetFinancialData,
}) {
    const financialHealthScore = calculateFinancialHealthScore(financialData);
    const scoreLabel = getScoreLabel(financialHealthScore);
    const scoreDescription = getScoreDescription(financialHealthScore);
    const scoreBadgeClass = getScoreBadgeClass(financialHealthScore);
    const scoreTextClass = getScoreTextClass(financialHealthScore);

    return (
        <section
            id="dashboard"
            className="border-t border-slate-900 bg-finwise-dark px-6 py-16 text-white"
        >
            <div className="mx-auto max-w-7xl">
                <DashboardHeader />

                <div className="mb-8 grid gap-5 lg:grid-cols-[1fr_2fr]">
                    <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl">
                        <p className="text-sm text-finwise-muted">
                            Financial Health Score
                        </p>

                        <div className="mt-4 flex items-center justify-between gap-4">
                            <p className={`text-5xl font-bold ${scoreTextClass}`}>
                                {financialHealthScore}
                                <span className="text-2xl text-slate-500"> / 100</span>
                            </p>

                            <span
                                className={`rounded-full px-4 py-2 text-sm font-semibold ${scoreBadgeClass}`}
                            >
                                {scoreLabel}
                            </span>
                        </div>

                        <p className="mt-5 text-sm leading-6 text-slate-300">
                            {scoreDescription}
                        </p>
                    </div>

                    <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl">
                        <p className="text-sm font-semibold text-finwise-blue">
                            AI-Ready Financial Context
                        </p>

                        <h3 className="mt-3 text-2xl font-bold text-white">
                            Structured metrics for personalized recommendations
                        </h3>

                        <p className="mt-4 text-sm leading-7 text-slate-300">
                            CepFinans AI first calculates reliable financial metrics such
                            as saving rate, debt payment ratio, and essential expense
                            ratio. These structured results will be sent to
                            Gemini-powered agents to generate more accurate and
                            personalized financial guidance.
                        </p>
                    </div>
                </div>

                <FinancialSummaryGrid financialData={financialData} />

                <div className="mt-8 grid gap-5 xl:grid-cols-[2fr_1fr]">
                    <ExpenseChart financialData={financialData} />

                    <div className="space-y-5">
                        <TopSpendingCard financialData={financialData} />
                        <RiskyCategoriesPanel financialData={financialData} />
                    </div>
                </div>

                <div className="mt-8">
                    <GoalPlannerCard financialData={financialData} />
                </div>

                <div className="mt-8">
                    <DebtAssistantCard financialData={financialData} />
                </div>

                <div id="ai-assistant" className="mt-8 scroll-mt-8">
                    <AiAssistantPanel financialData={financialData} />
                </div>

                <div className="mt-8">
                    <MonthlyReportPanel financialData={financialData} />
                </div>

                <div id="financial-form" className="mt-8 scroll-mt-8">
                    <FinancialDataForm
                        financialData={financialData}
                        onUpdate={onUpdateFinancialData}
                        onReset={onResetFinancialData}
                    />
                </div>
            </div>
        </section>
    );
}

export default Dashboard;