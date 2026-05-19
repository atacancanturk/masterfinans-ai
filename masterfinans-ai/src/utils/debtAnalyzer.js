import {
  calculateTotalDebt,
  calculateDebtRatio,
  calculateTotalIncome,
  formatCurrency,
  formatPercentage,
} from "./financeCalculations";

export function analyzeDebt(financialData) {
  const totalDebt = calculateTotalDebt(financialData);
  const debtRatio = calculateDebtRatio(financialData);
  const totalIncome = calculateTotalIncome(financialData);
  const monthlyDebtPayment = financialData.debt.monthlyDebtPayment;

  const debtBreakdown = [
    {
      label: "Credit Card Debt",
      amount: financialData.debt.creditCardDebt,
      type: "credit-card",
    },
    {
      label: "Loan Debt",
      amount: financialData.debt.loanDebt,
      type: "loan",
    },
    {
      label: "Other Debt",
      amount: financialData.debt.otherDebt,
      type: "other",
    },
  ];

  let riskLevel = "Low";
  let riskDescription =
    "Your monthly debt payment is at a manageable level compared to your income.";

  if (debtRatio > 50) {
    riskLevel = "Critical";
    riskDescription =
      "Your monthly debt payment takes a very large portion of your income. Reducing debt pressure should be a priority.";
  } else if (debtRatio > 35) {
    riskLevel = "High";
    riskDescription =
      "Your debt burden is high. You should carefully review repayment priorities and avoid taking new debt.";
  } else if (debtRatio > 20) {
    riskLevel = "Moderate";
    riskDescription =
      "Your debt payment ratio is moderate. It is manageable, but you should monitor it closely.";
  }

  return {
    totalDebt,
    debtRatio,
    totalIncome,
    monthlyDebtPayment,
    debtBreakdown,
    riskLevel,
    riskDescription,
  };
}

export function getDebtRiskBadgeClass(riskLevel) {
  if (riskLevel === "Low") {
    return "bg-emerald-500/10 text-emerald-400";
  }

  if (riskLevel === "Moderate") {
    return "bg-yellow-500/10 text-yellow-400";
  }

  if (riskLevel === "High") {
    return "bg-orange-500/10 text-orange-400";
  }

  return "bg-red-500/10 text-red-400";
}

export function getDebtRecommendation(debtAnalysis) {
  if (debtAnalysis.totalDebt === 0) {
    return "You currently have no recorded debt. This gives you more flexibility for saving and future planning.";
  }

  if (debtAnalysis.riskLevel === "Low") {
    return `Your debt payment ratio is ${formatPercentage(
      debtAnalysis.debtRatio
    )}, which looks manageable. Continue making regular payments and avoid unnecessary new debt.`;
  }

  if (debtAnalysis.riskLevel === "Moderate") {
    return `Your debt payment ratio is ${formatPercentage(
      debtAnalysis.debtRatio
    )}. Try to keep monthly debt payments under control and prioritize high-interest debts such as credit card debt.`;
  }

  if (debtAnalysis.riskLevel === "High") {
    return `Your monthly debt payment is ${formatCurrency(
      debtAnalysis.monthlyDebtPayment
    )}. Consider reducing flexible expenses and focusing on high-priority debts first.`;
  }

  return `Your debt burden is critical. Monthly debt payments are taking ${formatPercentage(
    debtAnalysis.debtRatio
  )} of your income. A strict repayment plan is strongly recommended.`;
}

export function findLargestDebtSource(debtAnalysis) {
  return debtAnalysis.debtBreakdown.reduce(
    (largest, current) => {
      return current.amount > largest.amount ? current : largest;
    },
    { label: "No Debt", amount: 0, type: "none" }
  );
}