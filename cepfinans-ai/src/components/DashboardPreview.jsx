import DashboardPreviewCard from "./DashboardPreviewCard";
import {
  calculateTotalIncome,
  calculateTotalExpenses,
  calculateRemainingMoney,
  calculateSavingRate,
  calculateDebtRatio,
  formatCurrency,
  formatPercentage,
} from "../utils/financeCalculations";
import {
  calculateFinancialHealthScore,
  getScoreLabel,
  getScoreDescription,
  getScoreBadgeClass,
  getScoreTextClass,
} from "../utils/scoreCalculator";

function DashboardPreview({ financialData }) {
  const totalIncome = calculateTotalIncome(financialData);
  const totalExpenses = calculateTotalExpenses(financialData);
  const remainingMoney = calculateRemainingMoney(financialData);
  const savingRate = calculateSavingRate(financialData);
  const debtRatio = calculateDebtRatio(financialData);

  const financialHealthScore = calculateFinancialHealthScore(financialData);
  const scoreLabel = getScoreLabel(financialHealthScore);
  const scoreDescription = getScoreDescription(financialHealthScore);
  const scoreBadgeClass = getScoreBadgeClass(financialHealthScore);
  const scoreTextClass = getScoreTextClass(financialHealthScore);

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-sm text-finwise-muted">Financial Health</p>
          <h3 className={`text-3xl font-bold ${scoreTextClass}`}>
            {financialHealthScore} / 100
          </h3>
        </div>

        <span
          className={`rounded-full px-4 py-2 text-sm font-semibold ${scoreBadgeClass}`}
        >
          {scoreLabel}
        </span>
      </div>

      <div className="mb-6 rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
        <p className="text-sm leading-6 text-slate-300">{scoreDescription}</p>
      </div>

      <div className="space-y-4">
        <DashboardPreviewCard
          title="Monthly Income"
          value={formatCurrency(totalIncome)}
          description="Total income entered by the user"
        />

        <DashboardPreviewCard
          title="Total Expenses"
          value={formatCurrency(totalExpenses)}
          description="Category-based monthly spending"
        />

        <DashboardPreviewCard
          title="Remaining Money"
          value={formatCurrency(remainingMoney)}
          description="Potential monthly saving amount"
        />

        <DashboardPreviewCard
          title="Saving Rate"
          value={formatPercentage(savingRate)}
          description="Percentage of income left after expenses"
        />

        <DashboardPreviewCard
          title="Debt Payment Ratio"
          value={formatPercentage(debtRatio)}
          description="Monthly debt payment compared to income"
        />
      </div>

      <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
        <p className="text-sm font-semibold text-finwise-blue">AI Insight</p>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          Your financial health score is {financialHealthScore}/100 (
          {scoreLabel}). Your current saving rate is{" "}
          {formatPercentage(savingRate)} and your debt payment ratio is{" "}
          {formatPercentage(debtRatio)}. CepFinans AI will use these metrics to
          generate personalized financial recommendations.
        </p>
      </div>
    </div>
  );
}

export default DashboardPreview;