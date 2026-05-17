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
        title="Toplam Gelir"
        value={formatCurrency(totalIncome)}
        description="Maaş ve ek gelir dahil olmak üzere aylık toplam gelir."
        tag="Gelir"
      />

      <MetricCard
        title="Toplam Gider"
        value={formatCurrency(totalExpenses)}
        description="Tüm gider kategorilerinden hesaplanan aylık toplam harcama."
        tag="Gider"
      />

      <MetricCard
        title="Kalan Para"
        value={formatCurrency(remainingMoney)}
        description="Giderlerden sonra kalan tutar. Aylık birikim potansiyelini gösterir."
        tag="Birikim"
      />

      <MetricCard
        title="Birikim Oranı"
        value={formatPercentage(savingRate)}
        description="Giderlerden sonra gelirden kalan tutarın yüzdesi."
        tag="Oran"
      />

      <MetricCard
        title="Borç Ödeme Oranı"
        value={formatPercentage(debtRatio)}
        description="Aylık borç ödemesinin toplam aylık gelire oranı."
        tag="Borç"
      />

      <MetricCard
        title="Temel Gider Oranı"
        value={formatPercentage(essentialExpenseRatio)}
        description="Kira, market, fatura, ulaşım, sağlık ve borç ödemelerinin gelire oranı."
        tag="Risk"
      />

      <MetricCard
        title="Toplam Borç"
        value={formatCurrency(totalDebt)}
        description="Kredi kartı, kredi ve diğer borçların toplamı."
        tag="Borç"
      />
    </div>
  );
}

export default FinancialSummaryGrid;