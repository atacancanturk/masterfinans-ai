import {
  calculateTotalIncome,
  calculateTotalExpenses,
  calculateRemainingMoney,
  calculateSavingRate,
  calculateDebtRatio,
  calculateEssentialExpenseRatio,
  calculateTotalDebt,
  findTopExpenseCategory,
  findRiskyExpenseCategories,
  formatCategoryName,
  formatCurrency,
  formatPercentage,
} from "./financeCalculations";
import {
  calculateFinancialHealthScore,
  getScoreLabel,
} from "./scoreCalculator";
import { calculateGoalAnalysis } from "./goalPlanner";
import { analyzeDebt, findLargestDebtSource } from "./debtAnalyzer";

export function buildFinancialAIContext(financialData) {
  const totalIncome = calculateTotalIncome(financialData);
  const totalExpenses = calculateTotalExpenses(financialData);
  const remainingMoney = calculateRemainingMoney(financialData);
  const savingRate = calculateSavingRate(financialData);
  const debtRatio = calculateDebtRatio(financialData);
  const essentialExpenseRatio = calculateEssentialExpenseRatio(financialData);
  const totalDebt = calculateTotalDebt(financialData);

  const financialHealthScore = calculateFinancialHealthScore(financialData);
  const scoreLabel = getScoreLabel(financialHealthScore);

  const topExpenseCategory = findTopExpenseCategory(financialData);
  const riskyCategories = findRiskyExpenseCategories(financialData);

  const goalAnalysis = calculateGoalAnalysis(financialData);
  const debtAnalysis = analyzeDebt(financialData);
  const largestDebtSource = findLargestDebtSource(debtAnalysis);

  return {
    userProfile: {
      profileType: financialData.user.profileType,
      currency: financialData.user.currency,
      financialPriority: financialData.preferences.financialPriority,
      riskTolerance: financialData.preferences.riskTolerance,
    },

    summary: {
      totalIncome: formatCurrency(totalIncome),
      totalExpenses: formatCurrency(totalExpenses),
      remainingMoney: formatCurrency(remainingMoney),
      savingRate: formatPercentage(savingRate),
      debtRatio: formatPercentage(debtRatio),
      essentialExpenseRatio: formatPercentage(essentialExpenseRatio),
      totalDebt: formatCurrency(totalDebt),
      financialHealthScore: `${financialHealthScore}/100`,
      scoreLabel,
    },

    spending: {
      topCategory: formatCategoryName(topExpenseCategory.category),
      topCategoryAmount: formatCurrency(topExpenseCategory.amount),
      riskyCategories:
        riskyCategories.length === 0
          ? "No risky discretionary category detected"
          : riskyCategories
              .map(
                (item) =>
                  `${formatCategoryName(item.category)}: ${formatCurrency(
                    item.amount
                  )} (${formatPercentage(item.percentage)})`
              )
              .join(", "),
    },

    savingGoal: {
      title: financialData.savingGoal.title,
      targetAmount: formatCurrency(goalAnalysis.targetAmount),
      currentSaving: formatCurrency(goalAnalysis.currentSaving),
      remainingTarget: formatCurrency(goalAnalysis.remainingTargetAmount),
      requiredMonthlySaving: formatCurrency(
        goalAnalysis.requiredMonthlySaving
      ),
      availableMonthlySaving: formatCurrency(
        goalAnalysis.availableMonthlySaving
      ),
      status: goalAnalysis.status,
      progress: formatPercentage(goalAnalysis.progressPercentage),
    },

    debt: {
      totalDebt: formatCurrency(debtAnalysis.totalDebt),
      monthlyDebtPayment: formatCurrency(debtAnalysis.monthlyDebtPayment),
      debtPaymentRatio: formatPercentage(debtAnalysis.debtRatio),
      riskLevel: debtAnalysis.riskLevel,
      largestDebtSource: largestDebtSource.label,
    },
  };
}