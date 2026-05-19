import {
  calculateRemainingMoney,
  formatCurrency,
} from "./financeCalculations";

export function calculateGoalAnalysis(financialData) {
  const { targetAmount, currentSaving, targetMonth } =
    financialData.savingGoal;

  const remainingTargetAmount = Math.max(targetAmount - currentSaving, 0);
  const requiredMonthlySaving =
    targetMonth > 0 ? remainingTargetAmount / targetMonth : remainingTargetAmount;

  const availableMonthlySaving = calculateRemainingMoney(financialData);
  const monthlyGap = availableMonthlySaving - requiredMonthlySaving;

  let status = "Achievable";
  let statusDescription =
    "Your current monthly saving capacity is enough to reach this goal.";

  if (remainingTargetAmount === 0) {
    status = "Completed";
    statusDescription = "You have already reached this saving goal.";
  } else if (availableMonthlySaving >= requiredMonthlySaving) {
    status = "Achievable";
    statusDescription =
      "Your current monthly remaining money is enough to reach this goal on time.";
  } else if (availableMonthlySaving >= requiredMonthlySaving * 0.75) {
    status = "Challenging";
    statusDescription =
      "This goal is possible, but you may need to reduce flexible expenses to stay on track.";
  } else {
    status = "Not Realistic";
    statusDescription =
      "This goal may be difficult with your current budget. Consider extending the timeline or reducing expenses.";
  }

  const progressPercentage =
    targetAmount > 0 ? Math.min((currentSaving / targetAmount) * 100, 100) : 0;

  return {
    targetAmount,
    currentSaving,
    targetMonth,
    remainingTargetAmount,
    requiredMonthlySaving,
    availableMonthlySaving,
    monthlyGap,
    status,
    statusDescription,
    progressPercentage,
  };
}

export function getGoalStatusBadgeClass(status) {
  if (status === "Completed") {
    return "bg-green-500/10 text-green-400";
  }

  if (status === "Achievable") {
    return "bg-emerald-500/10 text-emerald-400";
  }

  if (status === "Challenging") {
    return "bg-yellow-500/10 text-yellow-400";
  }

  return "bg-red-500/10 text-red-400";
}

export function getGoalRecommendation(goalAnalysis) {
  if (goalAnalysis.status === "Completed") {
    return "You can now create a new saving goal or keep this amount as an emergency fund.";
  }

  if (goalAnalysis.status === "Achievable") {
    return `Keep saving at least ${formatCurrency(
      goalAnalysis.requiredMonthlySaving
    )} per month to reach your goal on time.`;
  }

  if (goalAnalysis.status === "Challenging") {
    return `You need around ${formatCurrency(
      Math.abs(goalAnalysis.monthlyGap)
    )} more per month. Review entertainment, shopping, or other flexible expenses.`;
  }

  return `You need around ${formatCurrency(
    Math.abs(goalAnalysis.monthlyGap)
  )} more per month. Consider increasing the target month or lowering the target amount.`;
}