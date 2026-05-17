import FinancialDataForm from "../components/FinancialDataForm";

function DataFormPage() {
    return (
        <section>
            <div className="mb-8">
                <p className="text-sm font-semibold text-finwise-green">
                    Finansal Veri Girişi
                </p>

                <h2 className="mt-2 text-3xl font-bold text-white">
                    Gelir, gider, borç ve hedef bilgilerini güncelle
                </h2>

                <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-400">
                    Girdiğin değerler dashboard, grafikler, hedef analizi, borç
                    asistanı ve AI context üzerinde anında etkili olur.
                </p>
            </div>

            <FinancialDataForm />
        </section>
    );
}

export default DataFormPage;