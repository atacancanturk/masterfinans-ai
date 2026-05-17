import { useEffect, useState } from "react";
import FormInput from "./FormInput";

function FinancialDataForm({ financialData, onUpdate, onReset }) {
  const [formData, setFormData] = useState(financialData);
  useEffect(() => {
  setFormData(financialData);
}, [financialData]);

  function handleIncomeChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      income: {
        ...previousData.income,
        [name]: Number(value),
      },
    }));
  }

  function handleExpenseChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      expenses: {
        ...previousData.expenses,
        [name]: Number(value),
      },
    }));
  }

  function handleDebtChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      debt: {
        ...previousData.debt,
        [name]: Number(value),
      },
    }));
  }

  function handleGoalChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      savingGoal: {
        ...previousData.savingGoal,
        [name]: name === "title" ? value : Number(value),
      },
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onUpdate(formData);
  }

function handleReset() {
  onReset();
}

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl">
      <div className="mb-6">
        <p className="text-sm font-semibold text-finwise-green">
          Finansal Veri Girişi
        </p>

        <h3 className="mt-2 text-2xl font-bold text-white">
          Aylık finansal verilerinizi güncelleyin
        </h3>

        <p className="mt-2 text-sm leading-6 text-slate-400">
          Gelir, gider, borç ve birikim hedefinizi girin. CepFinans AI bu değerleri kullanarak panoyu anında güncelleyecektir.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <section>
          <h4 className="mb-4 text-lg font-semibold text-white">Gelir</h4>

          <div className="grid gap-4 md:grid-cols-2">
            <FormInput
              label="Aylık Maaş"
              name="monthlySalary"
              value={formData.income.monthlySalary}
              onChange={handleIncomeChange}
            />

            <FormInput
              label="Ek Gelir"
              name="additionalIncome"
              value={formData.income.additionalIncome}
              onChange={handleIncomeChange}
            />
          </div>
        </section>

        <section>
          <h4 className="mb-4 text-lg font-semibold text-white">Giderler</h4>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            <FormInput
              label="Kiracı"
              name="rent"
              value={formData.expenses.rent}
              onChange={handleExpenseChange}
            />

            <FormInput
              label="Market"
              name="groceries"
              value={formData.expenses.groceries}
              onChange={handleExpenseChange}
            />

            <FormInput
              label="Ulaşım"
              name="transportation"
              value={formData.expenses.transportation}
              onChange={handleExpenseChange}
            />

            <FormInput
              label="Faturalar"
              name="bills"
              value={formData.expenses.bills}
              onChange={handleExpenseChange}
            />

            <FormInput
              label="Eğlence"
              name="entertainment"
              value={formData.expenses.entertainment}
              onChange={handleExpenseChange}
            />

            <FormInput
              label="Eğitim"
              name="education"
              value={formData.expenses.education}
              onChange={handleExpenseChange}
            />

            <FormInput
              label="Sağlık"
              name="health"
              value={formData.expenses.health}
              onChange={handleExpenseChange}
            />

            <FormInput
              label="Alışveriş"
              name="shopping"
              value={formData.expenses.shopping}
              onChange={handleExpenseChange}
            />

            <FormInput
              label="Diğer"
              name="other"
              value={formData.expenses.other}
              onChange={handleExpenseChange}
            />
          </div>
        </section>

        <section>
          <h4 className="mb-4 text-lg font-semibold text-white">Borç</h4>

          <div className="grid gap-4 md:grid-cols-2">
            <FormInput
              label="Kredi Kartı Borcu"
              name="creditCardDebt"
              value={formData.debt.creditCardDebt}
              onChange={handleDebtChange}
            />

            <FormInput
              label="Kredi Borcu"
              name="loanDebt"
              value={formData.debt.loanDebt}
              onChange={handleDebtChange}
            />

            <FormInput
              label="Diğer Borçlar"
              name="otherDebt"
              value={formData.debt.otherDebt}
              onChange={handleDebtChange}
            />

            <FormInput
              label="Aylık Borç Ödemesi"
              name="monthlyDebtPayment"
              value={formData.debt.monthlyDebtPayment}
              onChange={handleDebtChange}
            />
          </div>
        </section>

        <section>
          <h4 className="mb-4 text-lg font-semibold text-white">Birikim Hedefi</h4>

          <div className="grid gap-4 md:grid-cols-2">
            <FormInput
              label="Hedef Başlığı"
              name="title"
              type="text"
              min={undefined}
              value={formData.savingGoal.title}
              onChange={handleGoalChange}
            />

            <FormInput
              label="Hedef Tutarı"
              name="targetAmount"
              value={formData.savingGoal.targetAmount}
              onChange={handleGoalChange}
            />

            <FormInput
              label="Mevcut Birikim"
              name="currentSaving"
              value={formData.savingGoal.currentSaving}
              onChange={handleGoalChange}
            />

            <FormInput
              label="Hedef Ay"
              name="targetMonth"
              value={formData.savingGoal.targetMonth}
              onChange={handleGoalChange}
            />
          </div>
        </section>

        <div className="flex flex-wrap gap-4 border-t border-slate-800 pt-6">
          <button
            type="submit"
            className="rounded-xl bg-finwise-green px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-green-500/20 transition hover:bg-green-400"
          >
            Panoyu Güncelle
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="rounded-xl border border-slate-700 px-6 py-3 font-semibold text-slate-200 transition hover:border-red-400 hover:text-red-400"
          >
            Demo Verilerini Sıfırla
          </button>
        </div>
      </form>
    </div>
  );
}

export default FinancialDataForm;