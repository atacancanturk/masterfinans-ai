import {
  calculateSavingRate,
  calculateDebtRatio,
  calculateEssentialExpenseRatio,
  calculateRemainingMoney,
} from "./financeCalculations";

export function calculateFinancialHealthScore(financialData) {
  const savingRate = calculateSavingRate(financialData);
  const debtRatio = calculateDebtRatio(financialData);
  const essentialExpenseRatio = calculateEssentialExpenseRatio(financialData);
  const remainingMoney = calculateRemainingMoney(financialData);

  let score = 100;

  if (savingRate < 0) {
    score -= 30;
  } else if (savingRate < 10) {
    score -= 20;
  } else if (savingRate < 20) {
    score -= 10;
  }

  if (debtRatio > 50) {
    score -= 25;
  } else if (debtRatio > 35) {
    score -= 15;
  } else if (debtRatio > 20) {
    score -= 8;
  }

  if (essentialExpenseRatio > 80) {
    score -= 20;
  } else if (essentialExpenseRatio > 65) {
    score -= 10;
  }

  if (remainingMoney < 0) {
    score -= 20;
  } else if (remainingMoney === 0) {
    score -= 10;
  }

  return Math.max(0, Math.min(100, Math.round(score)));
}

export function getScoreLabel(score) {
  if (score >= 80) {
    return "Healthy";
  }

  if (score >= 60) {
    return "Stable";
  }

  if (score >= 40) {
    return "Risky";
  }

  return "Critical";
}

export function getScoreDescription(score) {
  if (score >= 80) {
    return "Your financial situation looks healthy. You have a strong balance between income, expenses, and savings.";
  }

  if (score >= 60) {
    return "Your financial situation is stable, but there are areas that can be improved to increase your financial flexibility.";
  }

  if (score >= 40) {
    return "Your financial situation has some risks. Spending, debt payments, or essential expenses should be reviewed carefully.";
  }

  return "Your financial situation is critical. A clear budget plan and urgent expense control are recommended.";
}

export function getScoreBadgeClass(score) {
  if (score >= 80) {
    return "bg-green-500/10 text-green-400";
  }

  if (score >= 60) {
    return "bg-emerald-500/10 text-emerald-400";
  }

  if (score >= 40) {
    return "bg-yellow-500/10 text-yellow-400";
  }

  return "bg-red-500/10 text-red-400";
}

export function getScoreTextClass(score) {
  if (score >= 80) {
    return "text-green-400";
  }

  if (score >= 60) {
    return "text-white";
  }

  if (score >= 40) {
    return "text-yellow-400";
  }

  return "text-red-400";
}