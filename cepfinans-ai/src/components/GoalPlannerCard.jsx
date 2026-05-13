import {
  calculateGoalAnalysis,
  getGoalStatusBadgeClass,
  getGoalRecommendation,
} from "../utils/goalPlanner";
import {
  formatCurrency,
  formatPercentage,
} from "../utils/financeCalculations";

function GoalPlannerCard({ financialData }) {
  const goalAnalysis = calculateGoalAnalysis(financialData);
  const badgeClass = getGoalStatusBadgeClass(goalAnalysis.status);
  const recommendation = getGoalRecommendation(goalAnalysis);

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl">
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-start">
        <div>
          <p className="text-sm font-semibold text-finwise-green">
            Saving Goal Planner
          </p>

          <h3 className="mt-2 text-2xl font-bold text-white">
            {financialData.savingGoal.title}
          </h3>

          <p className="mt-2 text-sm leading-6 text-slate-400">
            CepFinans AI evaluates whether your saving goal is realistic based
            on your current monthly budget.
          </p>
        </div>

        <span
          className={`w-fit rounded-full px-4 py-2 text-sm font-semibold ${badgeClass}`}
        >
          {goalAnalysis.status}
        </span>
      </div>

      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="text-slate-400">Goal Progress</span>
          <span className="font-semibold text-white">
            {formatPercentage(goalAnalysis.progressPercentage)}
          </span>
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-finwise-green transition-all"
            style={{ width: `${goalAnalysis.progressPercentage}%` }}
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <GoalMetric
          label="Target Amount"
          value={formatCurrency(goalAnalysis.targetAmount)}
        />

        <GoalMetric
          label="Current Saving"
          value={formatCurrency(goalAnalysis.currentSaving)}
        />

        <GoalMetric
          label="Remaining Target"
          value={formatCurrency(goalAnalysis.remainingTargetAmount)}
        />

        <GoalMetric
          label="Required Monthly Saving"
          value={formatCurrency(goalAnalysis.requiredMonthlySaving)}
        />

        <GoalMetric
          label="Available Monthly Saving"
          value={formatCurrency(goalAnalysis.availableMonthlySaving)}
        />

        <GoalMetric
          label="Target Timeline"
          value={`${goalAnalysis.targetMonth} month(s)`}
        />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
          <p className="text-sm font-semibold text-finwise-blue">
            Goal Analysis
          </p>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            {goalAnalysis.statusDescription}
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
  );
}

function GoalMetric({ label, value }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
      <p className="text-sm text-finwise-muted">{label}</p>
      <p className="mt-2 text-xl font-bold text-white">{value}</p>
    </div>
  );
}

export default GoalPlannerCard;