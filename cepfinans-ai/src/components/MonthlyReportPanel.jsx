import { useState } from "react";
import { buildFinancialAIContext } from "../utils/aiContextBuilder";
import { generateMonthlyFinancialReport } from "../services/geminiService";

function MonthlyReportPanel({ financialData }) {
    const [report, setReport] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleGenerateReport() {
        setIsLoading(true);
        setError("");
        setReport("");

        try {
            const financialContext = buildFinancialAIContext(financialData);
            const generatedReport = await generateMonthlyFinancialReport({
                reportType: "Aylık Finansal Rapor",
                ...financialContext,
            });

            setReport(generatedReport);
        } catch (error) {
            console.error("Monthly report error:", error);
            setError(
                error.message ||
                    "Aylık rapor üretilemedi. Lütfen tekrar deneyin."
            );
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl">
            <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                <div>
                    <p className="text-sm font-semibold text-finwise-green">
                        AI Aylık Finans Raporu
                    </p>

                    <h3 className="mt-2 text-2xl font-bold text-white">
                        Finansal özet raporu oluştur
                    </h3>

                    <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">
                        CepFinans AI finansal sağlık skoru, birikim hedefi analizi,
                        harcama içgörüleri ve borç risk seviyesine göre aylık rapor
                        oluşturur.
                    </p>
                </div>

                <span className="w-fit rounded-full border border-finwise-blue/30 bg-finwise-blue/10 px-4 py-2 text-sm font-semibold text-finwise-blue">
                    Aylık Rapor Ajanı
                </span>
            </div>

            <button
                type="button"
                onClick={handleGenerateReport}
                disabled={isLoading}
                className="rounded-xl bg-finwise-green px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-green-500/20 transition hover:bg-green-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
                {isLoading ? "Rapor oluşturuluyor..." : "Aylık Rapor Oluştur"}
            </button>

            {error && (
                <div className="mt-5 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm leading-6 text-red-300">
                    {error}
                </div>
            )}

            {report && (
                <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
                    <p className="text-sm font-semibold text-finwise-blue">
                        Oluşturulan Rapor
                    </p>

                    <div className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-300">
                        {report}
                    </div>
                </div>
            )}
        </div>
    );
}

export default MonthlyReportPanel;