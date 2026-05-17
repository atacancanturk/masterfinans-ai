import MonthlyReportPanel from "../components/MonthlyReportPanel";
import { useFinancialStore } from "../store/useFinancialStore";

function ReportsPage() {
    const financialData = useFinancialStore((state) => state.financialData);

    return (
        <section>
            <div className="mb-8">
                <p className="text-sm font-semibold text-finwise-green">
                    Aylık Finans Raporu
                </p>

                <h2 className="mt-2 text-3xl font-bold text-white">
                    AI destekli aylık finans raporu oluştur
                </h2>

                <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-400">
                    Finansal sağlık skoru, harcama analizi, borç durumu ve birikim
                    hedefi üzerinden aylık rapor oluşturur.
                </p>
            </div>

            <MonthlyReportPanel financialData={financialData} />
        </section>
    );
}

export default ReportsPage;