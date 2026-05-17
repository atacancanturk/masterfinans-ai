export function calculateTotalIncome(financialData) {
  return (
    financialData.income.monthlySalary +
    financialData.income.additionalIncome
  );
}

export function calculateTotalExpenses(financialData) {
  return Object.values(financialData.expenses).reduce(
    (total, expense) => total + expense,
    0
  );
}

export function calculateRemainingMoney(financialData) {
  const totalIncome = calculateTotalIncome(financialData);
  const totalExpenses = calculateTotalExpenses(financialData);

  return totalIncome - totalExpenses;
}

export function calculateSavingRate(financialData) {
  const totalIncome = calculateTotalIncome(financialData);
  const remainingMoney = calculateRemainingMoney(financialData);

  if (totalIncome === 0) {
    return 0;
  }

  return (remainingMoney / totalIncome) * 100;
}

export function calculateTotalDebt(financialData) {
  return (
    financialData.debt.creditCardDebt +
    financialData.debt.loanDebt +
    financialData.debt.otherDebt
  );
}

export function calculateDebtRatio(financialData) {
  const totalIncome = calculateTotalIncome(financialData);
  const monthlyDebtPayment = financialData.debt.monthlyDebtPayment;

  if (totalIncome === 0) {
    return 0;
  }

  return (monthlyDebtPayment / totalIncome) * 100;
}

export function calculateEssentialExpenses(financialData) {
  const { rent, groceries, transportation, bills, health } =
    financialData.expenses;

  const monthlyDebtPayment = financialData.debt.monthlyDebtPayment;

  return (
    rent +
    groceries +
    transportation +
    bills +
    health +
    monthlyDebtPayment
  );
}

export function calculateEssentialExpenseRatio(financialData) {
  const totalIncome = calculateTotalIncome(financialData);
  const essentialExpenses = calculateEssentialExpenses(financialData);

  if (totalIncome === 0) {
    return 0;
  }

  return (essentialExpenses / totalIncome) * 100;
}

export function findTopExpenseCategory(financialData) {
  const expenseEntries = Object.entries(financialData.expenses);

  const topCategory = expenseEntries.reduce(
    (highest, current) => {
      return current[1] > highest[1] ? current : highest;
    },
    ["", 0]
  );

  return {
    category: topCategory[0],
    amount: topCategory[1],
  };
}

export function findRiskyExpenseCategories(financialData) {
  const totalIncome = calculateTotalIncome(financialData);

  if (totalIncome === 0) {
    return [];
  }

  const riskRules = {
    entertainment: 10,
    shopping: 10,
    other: 8,
  };

  return Object.entries(riskRules)
    .map(([category, limitPercentage]) => {
      const amount = financialData.expenses[category] || 0;
      const percentage = (amount / totalIncome) * 100;

      return {
        category,
        amount,
        percentage,
        limitPercentage,
        isRisky: percentage > limitPercentage,
      };
    })
    .filter((item) => item.isRisky);
}

export function formatCurrency(amount, currency = "TL") {
  return `${amount.toLocaleString("tr-TR")} ${currency}`;
}

export function formatPercentage(value) {
  return `${value.toFixed(1)}%`;
}

export function formatCategoryName(category) {
    const categoryNames = {
        rent: "Kira",
        groceries: "Market",
        transportation: "Ulaşım",
        bills: "Faturalar",
        entertainment: "Eğlence",
        education: "Eğitim",
        health: "Sağlık",
        shopping: "Alışveriş",
        other: "Diğer",
    };

    return categoryNames[category] || category;
}

export function getExpenseChartData(financialData) {
  return Object.entries(financialData.expenses).map(([category, amount]) => ({
    name: formatCategoryName(category),
    category,
    amount,
  }));
}