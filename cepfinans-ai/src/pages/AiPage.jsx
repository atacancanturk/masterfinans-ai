import AiAssistantPanel from "../components/AiAssistantPanel";
import { useFinancialStore } from "../store/useFinancialStore";

function AiPage() {
    const financialData = useFinancialStore((state) => state.financialData);

    return (
        <section>
            <div className="mb-8">
                <p className="text-sm font-semibold text-finwise-green">
                    AI Asistan
                </p>

                <h2 className="mt-2 text-3xl font-bold text-white">
                    CepFinans AI’ye finansal durumunu sor
                </h2>

                <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-400">
                    Bütçe, borç, harcama davranışı ve birikim hedefi hakkında
                    yapılandırılmış finansal context üzerinden cevap al.
                </p>
            </div>

            <AiAssistantPanel financialData={financialData} />
        </section>
    );
}

export default AiPage;