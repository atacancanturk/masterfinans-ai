import GoalPlannerCard from "../components/GoalPlannerCard";
import { useFinancialStore } from "../store/useFinancialStore";

function GoalsPage() {
    const financialData = useFinancialStore((state) => state.financialData);

    return (
        <section>
            <div className="mb-8">
                <p className="text-sm font-semibold text-finwise-green">
                    Birikim Hedefleri
                </p>

                <h2 className="mt-2 text-3xl font-bold text-white">
                    Birikim hedefi analizi
                </h2>

                <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-400">
                    Hedef tutar, mevcut birikim ve hedef süresine göre birikim
                    hedefinizin ne kadar ulaşılabilir olduğunu analiz eder.
                </p>
            </div>

            <GoalPlannerCard financialData={financialData} />
        </section>
    );
}

export default GoalsPage;