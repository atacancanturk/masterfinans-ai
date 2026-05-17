import DebtAssistantCard from "../components/DebtAssistantCard";
import { useFinancialStore } from "../store/useFinancialStore";

function DebtsPage() {
    const financialData = useFinancialStore((state) => state.financialData);

    return (
        <section>
            <div className="mb-8">
                <p className="text-sm font-semibold text-finwise-blue">
                    Borç Analizi
                </p>

                <h2 className="mt-2 text-3xl font-bold text-white">
                    Borç yükü ve ödeme riski
                </h2>

                <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-400">
                    Kredi kartı, kredi ve diğer borçlarınızı aylık gelirinizle
                    karşılaştırarak borç risk seviyenizi gösterir.
                </p>
            </div>

            <DebtAssistantCard financialData={financialData} />
        </section>
    );
}

export default DebtsPage;