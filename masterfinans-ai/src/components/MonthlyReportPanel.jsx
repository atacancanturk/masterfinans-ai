import { useState } from "react";
import { buildFinancialAIContext } from "../utils/aiContextBuilder";
import { generateMonthlyFinancialReport } from "../services/geminiService";

function translateRiskLevel(riskLevel) {
    const levels = {
        low: "Düşük Risk",
        medium: "Orta Risk",
        high: "Yüksek Risk",
    };

    return levels[riskLevel] || "Belirsiz Risk";
}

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

function cleanReportLine(line) {
    return line
        .replace(/^#+\s*/g, "")
        .replace(/^[-*]\s*/g, "")
        .replace(/^\d+\.\s*/g, "")
        .trim();
}

function parseMonthlyReport(reportText) {
    if (!reportText || typeof reportText !== "string") {
        return [];
    }

    return reportText
        .split(/###\s*/)
        .map((section) => section.trim())
        .filter(Boolean)
        .map((section) => {
            const lines = section
                .split("\n")
                .map((line) => line.trim())
                .filter(Boolean);

            const rawTitle = lines[0] || "Rapor Bölümü";
            const title = cleanReportLine(rawTitle);

            const paragraphs = [];
            const items = [];

            lines.slice(1).forEach((line) => {
                if (/^[-*]\s+/.test(line) || /^\d+\.\s+/.test(line)) {
                    items.push(cleanReportLine(line));
                } else {
                    paragraphs.push(cleanReportLine(line));
                }
            });

            return {
                title,
                paragraphs,
                items,
            };
        });
}

function getSectionStyle(title) {
    const lowerTitle = title.toLowerCase();

    if (lowerTitle.includes("özet")) {
        return {
            border: "border-finwise-blue/30",
            bg: "bg-finwise-blue/5",
            badge: "border-finwise-blue/30 bg-finwise-blue/10 text-finwise-blue",
            label: "Özet",
        };
    }

    if (lowerTitle.includes("güçlü")) {
        return {
            border: "border-green-500/30",
            bg: "bg-green-500/5",
            badge: "border-green-500/30 bg-green-500/10 text-green-300",
            label: "Güçlü Alan",
        };
    }

    if (lowerTitle.includes("dikkat")) {
        return {
            border: "border-amber-500/30",
            bg: "bg-amber-500/5",
            badge: "border-amber-500/30 bg-amber-500/10 text-amber-300",
            label: "Dikkat",
        };
    }

    if (lowerTitle.includes("birikim")) {
        return {
            border: "border-cyan-500/30",
            bg: "bg-cyan-500/5",
            badge: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
            label: "Hedef",
        };
    }

    if (lowerTitle.includes("borç")) {
        return {
            border: "border-violet-500/30",
            bg: "bg-violet-500/5",
            badge: "border-violet-500/30 bg-violet-500/10 text-violet-300",
            label: "Borç",
        };
    }

    if (lowerTitle.includes("aksiyon")) {
        return {
            border: "border-finwise-green/30",
            bg: "bg-finwise-green/5",
            badge: "border-finwise-green/30 bg-finwise-green/10 text-finwise-green",
            label: "Aksiyon",
        };
    }

    if (lowerTitle.includes("sonuç")) {
        return {
            border: "border-slate-600",
            bg: "bg-slate-900/70",
            badge: "border-slate-600 bg-slate-800/80 text-slate-300",
            label: "Sonuç",
        };
    }

    return {
        border: "border-slate-700",
        bg: "bg-slate-900/60",
        badge: "border-slate-700 bg-slate-800/70 text-slate-300",
        label: "AI Rapor",
    };
}

function MonthlyReportResult({ report }) {
    const sections = parseMonthlyReport(report);

    if (sections.length === 0) {
        return null;
    }

    return (
        <div className="rounded-3xl border border-slate-800 bg-slate-950/70 p-5">
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <p className="text-sm font-semibold text-finwise-blue">
                        Oluşturulan Rapor
                    </p>

                    <h4 className="mt-1 text-xl font-bold text-white">
                        AI destekli finansal değerlendirme
                    </h4>
                </div>

                <span className="w-fit rounded-full border border-finwise-green/30 bg-finwise-green/10 px-3 py-1 text-xs font-semibold text-finwise-green">
                    AI Report
                </span>
            </div>

            <div className="space-y-4">
                {sections.map((section, index) => {
                    const style = getSectionStyle(section.title);

                    return (
                        <div
                            key={`${section.title}-${index}`}
                            className={`rounded-2xl border ${style.border} ${style.bg} p-5`}
                        >
                            <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                                <h5 className="text-lg font-bold text-white">
                                    {section.title}
                                </h5>

                                <span
                                    className={`w-fit rounded-full border px-3 py-1 text-[11px] font-semibold ${style.badge}`}
                                >
                                    {style.label}
                                </span>
                            </div>

                            {section.paragraphs.length > 0 && (
                                <div className="space-y-3">
                                    {section.paragraphs.map(
                                        (paragraph, paragraphIndex) => (
                                            <p
                                                key={paragraphIndex}
                                                className="text-sm leading-7 text-slate-300"
                                            >
                                                {paragraph}
                                            </p>
                                        )
                                    )}
                                </div>
                            )}

                            {section.items.length > 0 && (
                                <div className="mt-4 grid gap-3 md:grid-cols-2">
                                    {section.items.map((item, itemIndex) => (
                                        <div
                                            key={itemIndex}
                                            className="rounded-xl border border-slate-700 bg-slate-950/60 p-4 text-sm leading-6 text-slate-200"
                                        >
                                            <span className="mr-2 font-bold text-finwise-green">
                                                {itemIndex + 1}.
                                            </span>
                                            {item}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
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

            {isLoading && (
                <div className="rounded-2xl border border-finwise-blue/30 bg-finwise-blue/10 p-4">
                    <p className="text-sm font-semibold text-finwise-blue">
                        Rapor hazırlanıyor
                    </p>

                    <p className="mt-2 text-sm leading-6 text-slate-300">
                        MasterFinans AI mevcut finansal context’i analiz ediyor ve
                        raporu bölümlere ayırıyor.
                    </p>
                </div>
            )}

            {error && (
                <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm leading-6 text-red-300">
                    {error}
                </div>
            )}

            {report && <MonthlyReportResult report={report} />}
        </div>
    );
}

export default MonthlyReportPanel;