import { useState } from "react";
import { buildFinancialAIContext } from "../utils/aiContextBuilder";
import { generateFinancialAdvice } from "../services/geminiService";

const exampleQuestions = [
    "Bu ay finansal durumum nasıl?",
    "3 ayda hedefime ulaşabilir miyim?",
    "Borç durumum riskli mi?",
    "Hangi harcamalarımı azaltmalıyım?",
];

function getRiskBadgeClass(riskLevel) {
    if (riskLevel === "low") {
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/30";
    }

    if (riskLevel === "medium") {
        return "bg-yellow-500/10 text-yellow-400 border-yellow-500/30";
    }

    if (riskLevel === "high") {
        return "bg-red-500/10 text-red-400 border-red-500/30";
    }

    return "bg-slate-500/10 text-slate-300 border-slate-500/30";
}

function translateRiskLevel(riskLevel) {
    const levels = {
        low: "Düşük Risk",
        medium: "Orta Risk",
        high: "Yüksek Risk",
    };

    return levels[riskLevel] || "Belirsiz Risk";
}

function AiAssistantPanel({ financialData }) {
    const [question, setQuestion] = useState(exampleQuestions[0]);
    const [answer, setAnswer] = useState(null);
    const [selectedAgent, setSelectedAgent] = useState("Bütçe Analiz Ajanı");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    function detectAgent(userQuestion) {
        const lowerQuestion = userQuestion.toLowerCase();

        if (
            lowerQuestion.includes("hedef") ||
            lowerQuestion.includes("biriktir") ||
            lowerQuestion.includes("ulaşabilir")
        ) {
            return "Birikim Hedefi Ajanı";
        }

        if (
            lowerQuestion.includes("borç") ||
            lowerQuestion.includes("kredi") ||
            lowerQuestion.includes("kart")
        ) {
            return "Borç Danışmanı Ajanı";
        }

        if (
            lowerQuestion.includes("harcama") ||
            lowerQuestion.includes("azalt") ||
            lowerQuestion.includes("gider")
        ) {
            return "Harcama İçgörüsü Ajanı";
        }

        return "Bütçe Analiz Ajanı";
    }

    async function handleAskAI(event) {
        event.preventDefault();

        if (!question.trim()) {
            setError("Lütfen bir soru girin.");
            return;
        }

        setIsLoading(true);
        setError("");
        setAnswer(null);

        try {
            const agentName = detectAgent(question);
            setSelectedAgent(agentName);

            const financialContext = buildFinancialAIContext(financialData);
            const aiAnswer = await generateFinancialAdvice(question, {
                selectedAgent: agentName,
                ...financialContext,
            });

            setAnswer(aiAnswer);
        } catch (error) {
            console.error("Gemini error:", error);
            setError(
                error.message ||
                    "AI cevabı üretilemedi. Lütfen Gemini API anahtarınızı kontrol edip tekrar deneyin."
            );
        } finally {
            setIsLoading(false);
        }
    }

    function handleExampleClick(exampleQuestion) {
        setQuestion(exampleQuestion);
    }

    return (
        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl">
            <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                <div>
                    <p className="text-sm font-semibold text-finwise-green">
                        Gemini Destekli AI Asistan
                    </p>

                    <h3 className="mt-2 text-2xl font-bold text-white">
                        CepFinans AI’ye Sor
                    </h3>

                    <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">
                        Bütçeniz, birikim hedefiniz, borç yükünüz veya harcama
                        davranışınız hakkında soru sorabilirsiniz. CepFinans AI cevap
                        üretmeden önce hesaplanmış finansal metriklerinizi kullanır.
                    </p>
                </div>

                <span className="w-fit rounded-full border border-finwise-blue/30 bg-finwise-blue/10 px-4 py-2 text-sm font-semibold text-finwise-blue">
                    {selectedAgent}
                </span>
            </div>

            <div className="mb-5 flex flex-wrap gap-3">
                {exampleQuestions.map((exampleQuestion) => (
                    <button
                        key={exampleQuestion}
                        type="button"
                        onClick={() => handleExampleClick(exampleQuestion)}
                        className="rounded-full border border-slate-700 px-4 py-2 text-xs font-medium text-slate-300 transition hover:border-finwise-blue hover:text-finwise-blue"
                    >
                        {exampleQuestion}
                    </button>
                ))}
            </div>

            <form onSubmit={handleAskAI} className="space-y-4">
                <textarea
                    value={question}
                    onChange={(event) => setQuestion(event.target.value)}
                    rows="4"
                    className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm leading-6 text-white outline-none transition placeholder:text-slate-500 focus:border-finwise-blue"
                    placeholder="Finansal durumunuz hakkında CepFinans AI’ye soru sorun..."
                />

                <button
                    type="submit"
                    disabled={isLoading}
                    className="rounded-xl bg-finwise-green px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-green-500/20 transition hover:bg-green-400 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {isLoading ? "Analiz ediliyor..." : "CepFinans AI’ye Sor"}
                </button>
            </form>

            {error && (
                <div className="mt-5 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm leading-6 text-red-300">
                    {error}
                </div>
            )}

            {answer && <StructuredAIAnswer answer={answer} />}
        </div>
    );
}

function StructuredAIAnswer({ answer }) {
    return (
        <div className="mt-6 space-y-5">
            <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
                <div className="flex flex-col justify-between gap-3 md:flex-row md:items-start">
                    <div>
                        <p className="text-sm font-semibold text-finwise-blue">
                            Genel Özet
                        </p>

                        <p className="mt-3 text-sm leading-7 text-slate-300">
                            {answer.summary}
                        </p>
                    </div>

                    <span
                        className={`w-fit rounded-full border px-4 py-2 text-sm font-semibold ${getRiskBadgeClass(
                            answer.riskLevel
                        )}`}
                    >
                        {translateRiskLevel(answer.riskLevel)}
                    </span>
                </div>
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
                <AIListCard
                    title="Önemli Bulgular"
                    items={answer.findings}
                    accent="blue"
                />

                <AIListCard
                    title="Uygulanabilir Öneriler"
                    items={answer.recommendations}
                    accent="green"
                />
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
                <AIListCard
                    title="Bu Hafta Yapılacaklar"
                    items={answer.weeklyActionPlan}
                    accent="yellow"
                />

                <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-5">
                    <p className="text-sm font-semibold text-red-300">
                        Dikkat Notu
                    </p>

                    <p className="mt-3 text-sm leading-7 text-slate-300">
                        {answer.warning}
                    </p>
                </div>
            </div>
        </div>
    );
}

function AIListCard({ title, items = [], accent }) {
    const accentClasses = {
        blue: "text-finwise-blue",
        green: "text-finwise-green",
        yellow: "text-yellow-400",
    };

    return (
        <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
            <p className={`text-sm font-semibold ${accentClasses[accent]}`}>
                {title}
            </p>

            <ul className="mt-4 space-y-3">
                {items.map((item, index) => (
                    <li
                        key={`${title}-${index}`}
                        className="rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3 text-sm leading-6 text-slate-300"
                    >
                        {item}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default AiAssistantPanel;