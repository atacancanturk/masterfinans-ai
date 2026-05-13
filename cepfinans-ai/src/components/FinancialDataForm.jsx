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
          Financial Data Input
        </p>

        <h3 className="mt-2 text-2xl font-bold text-white">
          Update your monthly financial data
        </h3>

        <p className="mt-2 text-sm leading-6 text-slate-400">
          Enter your income, expenses, debts, and saving goal. CepFinans AI will
          instantly update the dashboard using these values.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <section>
          <h4 className="mb-4 text-lg font-semibold text-white">Income</h4>

          <div className="grid gap-4 md:grid-cols-2">
            <FormInput
              label="Monthly Salary"
              name="monthlySalary"
              value={formData.income.monthlySalary}
              onChange={handleIncomeChange}
            />

            <FormInput
              label="Additional Income"
              name="additionalIncome"
              value={formData.income.additionalIncome}
              onChange={handleIncomeChange}
            />
          </div>
        </section>

        <section>
          <h4 className="mb-4 text-lg font-semibold text-white">Expenses</h4>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            <FormInput
              label="Rent"
              name="rent"
              value={formData.expenses.rent}
              onChange={handleExpenseChange}
            />

            <FormInput
              label="Groceries"
              name="groceries"
              value={formData.expenses.groceries}
              onChange={handleExpenseChange}
            />

            <FormInput
              label="Transportation"
              name="transportation"
              value={formData.expenses.transportation}
              onChange={handleExpenseChange}
            />

            <FormInput
              label="Bills"
              name="bills"
              value={formData.expenses.bills}
              onChange={handleExpenseChange}
            />

            <FormInput
              label="Entertainment"
              name="entertainment"
              value={formData.expenses.entertainment}
              onChange={handleExpenseChange}
            />

            <FormInput
              label="Education"
              name="education"
              value={formData.expenses.education}
              onChange={handleExpenseChange}
            />

            <FormInput
              label="Health"
              name="health"
              value={formData.expenses.health}
              onChange={handleExpenseChange}
            />

            <FormInput
              label="Shopping"
              name="shopping"
              value={formData.expenses.shopping}
              onChange={handleExpenseChange}
            />

            <FormInput
              label="Other"
              name="other"
              value={formData.expenses.other}
              onChange={handleExpenseChange}
            />
          </div>
        </section>

        <section>
          <h4 className="mb-4 text-lg font-semibold text-white">Debt</h4>

          <div className="grid gap-4 md:grid-cols-2">
            <FormInput
              label="Credit Card Debt"
              name="creditCardDebt"
              value={formData.debt.creditCardDebt}
              onChange={handleDebtChange}
            />

            <FormInput
              label="Loan Debt"
              name="loanDebt"
              value={formData.debt.loanDebt}
              onChange={handleDebtChange}
            />

            <FormInput
              label="Other Debt"
              name="otherDebt"
              value={formData.debt.otherDebt}
              onChange={handleDebtChange}
            />

            <FormInput
              label="Monthly Debt Payment"
              name="monthlyDebtPayment"
              value={formData.debt.monthlyDebtPayment}
              onChange={handleDebtChange}
            />
          </div>
        </section>

        <section>
          <h4 className="mb-4 text-lg font-semibold text-white">Saving Goal</h4>

          <div className="grid gap-4 md:grid-cols-2">
            <FormInput
              label="Goal Title"
              name="title"
              type="text"
              min={undefined}
              value={formData.savingGoal.title}
              onChange={handleGoalChange}
            />

            <FormInput
              label="Target Amount"
              name="targetAmount"
              value={formData.savingGoal.targetAmount}
              onChange={handleGoalChange}
            />

            <FormInput
              label="Current Saving"
              name="currentSaving"
              value={formData.savingGoal.currentSaving}
              onChange={handleGoalChange}
            />

            <FormInput
              label="Target Month"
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
            Update Dashboard
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="rounded-xl border border-slate-700 px-6 py-3 font-semibold text-slate-200 transition hover:border-red-400 hover:text-red-400"
          >
            Reset Demo Data
          </button>
        </div>
      </form>
    </div>
  );
}

export default FinancialDataForm;