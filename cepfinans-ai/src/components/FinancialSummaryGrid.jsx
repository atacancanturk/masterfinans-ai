import MetricCard from "./MetricCard";
import {
  calculateTotalIncome,
  calculateTotalExpenses,
  calculateRemainingMoney,
  calculateSavingRate,
  calculateDebtRatio,
  calculateEssentialExpenseRatio,
  calculateTotalDebt,
  formatCurrency,
  formatPercentage,
} from "../utils/financeCalculations";

function FinancialSummaryGrid({ financialData }) {
  const totalIncome = calculateTotalIncome(financialData);
  const totalExpenses = calculateTotalExpenses(financialData);
  const remainingMoney = calculateRemainingMoney(financialData);
  const savingRate = calculateSavingRate(financialData);
  const debtRatio = calculateDebtRatio(financialData);
  const essentialExpenseRatio = calculateEssentialExpenseRatio(financialData);
  const totalDebt = calculateTotalDebt(financialData);

  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      <MetricCard
        title="Total Income"
        value={formatCurrency(totalIncome)}
        description="Total monthly income including salary and additional income."
        tag="Income"
      />

      <MetricCard
        title="Total Expenses"
        value={formatCurrency(totalExpenses)}
        description="Total monthly spending calculated from all expense categories."
        tag="Spending"
      />

      <MetricCard
        title="Remaining Money"
        value={formatCurrency(remainingMoney)}
        description="Money left after monthly expenses. This amount shows saving potential."
        tag="Saving"
      />

      <MetricCard
        title="Saving Rate"
        value={formatPercentage(savingRate)}
        description="Percentage of monthly income remaining after expenses."
        tag="Ratio"
      />

      <MetricCard
        title="Debt Payment Ratio"
        value={formatPercentage(debtRatio)}
        description="Monthly debt payment compared to total monthly income."
        tag="Debt"
      />

      <MetricCard
        title="Essential Expense Ratio"
        value={formatPercentage(essentialExpenseRatio)}
        description="Share of income spent on rent, groceries, bills, transportation, health, and debt payments."
        tag="Risk"
      />

      <MetricCard
        title="Total Debt"
        value={formatCurrency(totalDebt)}
        description="Total outstanding debt including credit card, loan, and other debts."
        tag="Debt"
      />
    </div>
  );
}

export default FinancialSummaryGrid;