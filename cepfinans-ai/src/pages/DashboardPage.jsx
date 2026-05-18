import {
    translateScoreLabel,
    translateScoreDescription,
} from "../utils/scoreTranslations";
import IncomeCard from "../components/dashboard/IncomeCard";
import ExpenseCard from "../components/dashboard/ExpenseCard";
import SavingsCard from "../components/dashboard/SavingsCard";
import SpendingDonutChart from "../components/dashboard/SpendingDonutChart";
import CategoryLimitTracker from "../components/dashboard/CategoryLimitTracker";
import FinancialHealthGauge from "../components/dashboard/FinancialHealthGauge";
import MiniAIFeed from "../components/dashboard/MiniAIFeed";
import GoalPlannerCard from "../components/GoalPlannerCard";
import DebtAssistantCard from "../components/DebtAssistantCard";
import { useFinancialStore } from "../store/useFinancialStore";
import AnomalyInsightCard from "../components/dashboard/AnomalyInsightCard";
import { useTransactionStore } from "../store/useTransactionStore";

function DashboardPage() {
    const financialData = useFinancialStore((state) => state.financialData);
    const transactions = useTransactionStore((state) => state.transactions);

    return (
        <section className="space-y-8">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                <div>
                    <p className="inline-flex rounded-full border border-finwise-green/40 bg-finwise-green/10 px-4 py-2 text-sm font-medium text-finwise-green">
                        Premium Finansal Dashboard
                    </p>

                    <h2 className="mt-4 text-4xl font-bold tracking-tight text-white">
                        Aylık finansal görünümün
                    </h2>

                    <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-400">
                        Gelir, gider, birikim, borç ve hedef metriklerini tek
                        ekranda analiz ederek hızlı karar almanı sağlar.
                    </p>
                </div>

                <div className="rounded-2xl border border-white/5 bg-[#161B26] px-5 py-4">
                    <p className="text-xs uppercase tracking-wide text-slate-500">
                        Veri Kaynağı
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                        LocalStorage + Finansal Hesaplama Motoru
                    </p>
                </div>
            </div>

            <div className="grid gap-5 lg:grid-cols-3">
                <IncomeCard financialData={financialData} />
                <ExpenseCard financialData={financialData} />
                <SavingsCard financialData={financialData} />
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
                <div className="space-y-6 lg:col-span-2">
                    <SpendingDonutChart financialData={financialData} />
                    <CategoryLimitTracker financialData={financialData} />
                </div>

                <div className="space-y-6">
                    <FinancialHealthGauge financialData={financialData} />
                    <MiniAIFeed financialData={financialData} />
                </div>
            </div>

            <AnomalyInsightCard transactions={transactions} />

            <div className="grid gap-6 xl:grid-cols-2">
                <GoalPlannerCard financialData={financialData} />
                <DebtAssistantCard financialData={financialData} />
            </div>
        </section>
    );
}

export default DashboardPage;