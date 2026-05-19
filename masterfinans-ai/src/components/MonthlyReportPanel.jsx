import { useState } from "react";
import { buildFinancialAIContext } from "../utils/aiContextBuilder";
import { generateMonthlyFinancialReport } from "../services/geminiService";

function formatStructuredReport(report) {
    if (!report || typeof report !== "object") {
        return "";
    }

    const findings = Array.isArray(report.findings) ? report.findings : [];
    const recommendations = Array.isArray(report.recommendations)
        ? report.recommendations
        : [];
    const weeklyActionPlan = Array.isArray(report.weeklyActionPlan)
        ? report.weeklyActionPlan
        : [];
    const weeklyMissions = Array.isArray(report.weeklyMissions)
        ? report.weeklyMissions
        : [];

    return `
### 1. Genel Finansal Özet

${report.summary || "Genel finansal özet oluşturulamadı."}

### 2. Risk Seviyesi

${translateRiskLevel(report.riskLevel)}

### 3. Önemli Bulgular

${
    findings.length > 0
        ? findings.map((item) => `- ${item}`).join("\n")
        : "- Önemli bulgu bulunamadı."
}

### 4. Uygulanabilir Öneriler

${
    recommendations.length > 0
        ? recommendations.map((item) => `- ${item}`).join("\n")
        : "- Öneri bulunamadı."
}

### 5. Bu Hafta Yapılacaklar

${
    weeklyActionPlan.length > 0
        ? weeklyActionPlan.map((item) => `- ${item}`).join("\n")
        : "- Haftalık aksiyon bulunamadı."
}

### 6. Haftalık Görevler

${
    weeklyMissions.length > 0
        ? weeklyMissions
              .map(
                  (mission) =>
                      `- ${mission.task || "Finansal görev"} (+${
                          mission.points || 0
                      } puan)`
              )
              .join("\n")
        : "- Haftalık görev bulunamadı."
}

### 7. Dikkat Notu

${
    report.warning ||
    "Bu çıktı bilgilendirme amaçlıdır ve yatırım tavsiyesi değildir."
}
`.trim();
}

function normalizeMonthlyReport(report) {
    if (typeof report === "string") {
        return report;
    }

    if (report && typeof report === "object") {
        return formatStructuredReport(report);
    }

    return "Aylık rapor şu anda görüntülenemiyor. Lütfen tekrar deneyin.";
}

function translateRiskLevel(riskLevel) {
    const levels = {
        low: "Düşük Risk",
        medium: "Orta Risk",
        high: "Yüksek Risk",
    };

    return levels[riskLevel] || "Belirsiz Risk";
}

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
            const monthlyReport = await generateMonthlyFinancialReport(
                financialContext
            );

            setReport(normalizeMonthlyReport(monthlyReport));
        } catch (error) {
            console.error("Monthly report error:", error);

            setError(
                error.message ||
                    "Aylık rapor şu anda oluşturulamadı. Lütfen biraz sonra tekrar deneyin."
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
                        Aylık Finans Raporu
                    </p>

                    <h3 className="mt-2 text-2xl font-bold text-white">
                        AI destekli aylık finans raporu
                    </h3>

                    <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">
                        MasterFinans AI; gelir, gider, borç, birikim hedefi ve
                        finansal sağlık skorunuzu kullanarak sade ve profesyonel bir
                        aylık rapor oluşturur.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={handleGenerateReport}
                    disabled={isLoading}
                    className="w-fit rounded-xl bg-finwise-green px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-green-500/20 transition hover:bg-green-400 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {isLoading ? "Rapor hazırlanıyor..." : "Aylık Rapor Oluştur"}
                </button>
            </div>

            {!report && !error && !isLoading && (
                <div className="rounded-2xl border border-slate-800 bg-slate-950/50 p-4">
                    <p className="text-sm font-semibold text-finwise-blue">
                        Rapor oluşturmak için hazır
                    </p>

                    <p className="mt-2 text-sm leading-6 text-slate-400">
                        Aylık rapor, mevcut finansal context üzerinden oluşturulur.
                        AI servisi yoğun olursa sistem kullanıcıya anlaşılır bir hata
                        mesajı gösterir.
                    </p>
                </div>
            )}

            {error && (
                <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm leading-6 text-red-300">
                    {error}
                </div>
            )}

            {report && (
                <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
                    <div className="mb-4 flex items-center justify-between gap-3">
                        <p className="text-sm font-semibold text-finwise-blue">
                            Oluşturulan Rapor
                        </p>

                        <span className="rounded-full border border-finwise-green/30 bg-finwise-green/10 px-3 py-1 text-xs font-semibold text-finwise-green">
                            AI Report
                        </span>
                    </div>

                    <div className="whitespace-pre-wrap text-sm leading-7 text-slate-300">
                        {report}
                    </div>
                </div>
            )}
        </div>
    );
}

export default MonthlyReportPanel;