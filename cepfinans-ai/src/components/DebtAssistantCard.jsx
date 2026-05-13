import {
  analyzeDebt,
  getDebtRiskBadgeClass,
  getDebtRecommendation,
  findLargestDebtSource,
} from "../utils/debtAnalyzer";
import {
  formatCurrency,
  formatPercentage,
} from "../utils/financeCalculations";

function DebtAssistantCard({ financialData }) {
  const debtAnalysis = analyzeDebt(financialData);
  const badgeClass = getDebtRiskBadgeClass(debtAnalysis.riskLevel);
  const recommendation = getDebtRecommendation(debtAnalysis);
  const largestDebtSource = findLargestDebtSource(debtAnalysis);

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl">
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-start">
        <div>
          <p className="text-sm font-semibold text-finwise-blue">
            Debt Assistant
          </p>

          <h3 className="mt-2 text-2xl font-bold text-white">
            Debt burden and repayment overview
          </h3>

          <p className="mt-2 text-sm leading-6 text-slate-400">
            CepFinans AI analyzes your debt payments compared to your income and
            highlights repayment risk level.
          </p>
        </div>

        <span
          className={`w-fit rounded-full px-4 py-2 text-sm font-semibold ${badgeClass}`}
        >
          {debtAnalysis.riskLevel} Risk
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <DebtMetric
          label="Total Debt"
          value={formatCurrency(debtAnalysis.totalDebt)}
        />

        <DebtMetric
          label="Monthly Debt Payment"
          value={formatCurrency(debtAnalysis.monthlyDebtPayment)}
        />

        <DebtMetric
          label="Debt Payment Ratio"
          value={formatPercentage(debtAnalysis.debtRatio)}
        />

        <DebtMetric
          label="Largest Debt Source"
          value={largestDebtSource.label}
        />
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_1fr]">
        <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
          <p className="text-sm font-semibold text-white">Debt Breakdown</p>

          <div className="mt-4 space-y-3">
            {debtAnalysis.debtBreakdown.map((debtItem) => (
              <div
                key={debtItem.type}
                className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3"
              >
                <span className="text-sm text-slate-300">
                  {debtItem.label}
                </span>

                <span className="text-sm font-semibold text-white">
                  {formatCurrency(debtItem.amount)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
            <p className="text-sm font-semibold text-finwise-blue">
              Risk Analysis
            </p>

            <p className="mt-2 text-sm leading-6 text-slate-300">
              {debtAnalysis.riskDescription}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
            <p className="text-sm font-semibold text-finwise-green">
              Recommendation
            </p>

            <p className="mt-2 text-sm leading-6 text-slate-300">
              {recommendation}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function DebtMetric({ label, value }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
      <p className="text-sm text-finwise-muted">{label}</p>
      <p className="mt-2 text-xl font-bold text-white">{value}</p>
    </div>
  );
}

export default DebtAssistantCard;