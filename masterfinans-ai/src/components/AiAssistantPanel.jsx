import { useState } from "react";
import { buildFinancialAIContext } from "../utils/aiContextBuilder";
import { generateFinancialAdvice } from "../services/geminiService";
import AgentDecisionCard from "./ai-analyst/AgentDecisionCard";
import WeeklyMissionsCard from "./ai-analyst/WeeklyMissionsCard";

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

function detectAgent(userQuestion) {
    const lowerQuestion = userQuestion.toLocaleLowerCase("tr-TR");

    if (
        lowerQuestion.includes("hedef") ||
        lowerQuestion.includes("biriktir") ||
        lowerQuestion.includes("birikim") ||
        lowerQuestion.includes("ulaşabilir") ||
        lowerQuestion.includes("acil durum fonu")
    ) {
        return "Birikim Hedefi Ajanı";
    }

    if (
        lowerQuestion.includes("borç") ||
        lowerQuestion.includes("kredi") ||
        lowerQuestion.includes("kart") ||
        lowerQuestion.includes("taksit")
    ) {
        return "Borç Danışmanı Ajanı";
    }

    if (
        lowerQuestion.includes("harcama") ||
        lowerQuestion.includes("azalt") ||
        lowerQuestion.includes("gider") ||
        lowerQuestion.includes("market") ||
        lowerQuestion.includes("kategori")
    ) {
        return "Harcama İçgörüsü Ajanı";
    }

    if (
        lowerQuestion.includes("rapor") ||
        lowerQuestion.includes("aylık") ||
        lowerQuestion.includes("özet")
    ) {
        return "Aylık Rapor Ajanı";
    }

    if (
        lowerQuestion.includes("alışkanlık") ||
        lowerQuestion.includes("görev") ||
        lowerQuestion.includes("haftalık") ||
        lowerQuestion.includes("plan")
    ) {
        return "Davranışsal Finans Koçu";
    }

    return "Bütçe Analiz Ajanı";
}

function AiAssistantPanel({ financialData }) {
    const [question, setQuestion] = useState(exampleQuestions[0]);
    const [answer, setAnswer] = useState(null);
    const [selectedAgent, setSelectedAgent] = useState("Bütçe Analiz Ajanı");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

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

            const aiAnswer = await generateFinancialAdvice({
                question,
                selectedAgent: agentName,
                financialContext,
            });

            setAnswer(aiAnswer);
        } catch (error) {
            console.error("Gemini error:", error);

            setError(
                error.message ||
                    "AI cevabı şu anda üretilemedi. Lütfen backend servisinin çalıştığından emin olup tekrar deneyin."
            );
        } finally {
            setIsLoading(false);
        }
    }

    function handleExampleClick(exampleQuestion) {
        const agentName = detectAgent(exampleQuestion);

        setQuestion(exampleQuestion);
        setSelectedAgent(agentName);
        setError("");
    }

    return (
        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl">
            <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                <div>
                    <p className="text-sm font-semibold text-finwise-green">
                        Gemini Destekli AI Asistan
                    </p>

                    <h3 className="mt-2 text-2xl font-bold text-white">
                        MasterFinans AI’ye Sor
                    </h3>

                    <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">
                        Bütçeniz, birikim hedefiniz, borç yükünüz veya harcama
                        davranışınız hakkında soru sorabilirsiniz. MasterFinans AI cevap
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
                        className={`rounded-full border px-4 py-2 text-xs font-medium transition ${
                            question === exampleQuestion
                                ? "border-finwise-green bg-finwise-green/10 text-finwise-green"
                                : "border-slate-700 text-slate-300 hover:border-finwise-blue hover:text-finwise-blue"
                        }`}
                    >
                        {exampleQuestion}
                    </button>
                ))}
            </div>

            <form onSubmit={handleAskAI} className="space-y-4">
                <textarea
                    value={question}
                    onChange={(event) => {
                        const nextQuestion = event.target.value;
                        setQuestion(nextQuestion);
                        setSelectedAgent(detectAgent(nextQuestion));
                    }}
                    rows="4"
                    className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm leading-6 text-white outline-none transition placeholder:text-slate-500 focus:border-finwise-blue"
                    placeholder="Finansal durumunuz hakkında MasterFinans AI’ye soru sorun..."
                />

                <button
                    type="submit"
                    disabled={isLoading}
                    className="rounded-xl bg-finwise-green px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-green-500/20 transition hover:bg-green-400 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {isLoading ? "Yanıt hazırlanıyor..." : "MasterFinans AI’ye Sor"}
                </button>
            </form>

            {!answer && !error && !isLoading && (
                <div className="mt-5 rounded-2xl border border-slate-800 bg-slate-950/50 p-4">
                    <p className="text-sm font-semibold text-finwise-blue">
                        Başlamak için bir soru seçin
                    </p>

                    <p className="mt-2 text-sm leading-6 text-slate-400">
                        MasterFinans AI, seçilen soruya göre ilgili finans ajanını belirler
                        ve mevcut finansal context üzerinden yapılandırılmış cevap üretir.
                    </p>
                </div>
            )}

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
            <AgentDecisionCard agentDecision={answer.agentDecision} />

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
                    emptyText="Önemli bulgu bulunamadı."
                />

                <AIListCard
                    title="Uygulanabilir Öneriler"
                    items={answer.recommendations}
                    accent="green"
                    emptyText="Öneri bulunamadı."
                />
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
                <AIListCard
                    title="Bu Hafta Yapılacaklar"
                    items={answer.weeklyActionPlan}
                    accent="yellow"
                    emptyText="Haftalık aksiyon bulunamadı."
                />

                <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-5">
                    <p className="text-sm font-semibold text-red-300">
                        Dikkat Notu
                    </p>

                    <p className="mt-3 text-sm leading-7 text-slate-300">
                        {answer.warning ||
                            "Bu çıktı bilgilendirme amaçlıdır ve yatırım tavsiyesi değildir."}
                    </p>
                </div>
            </div>

            <WeeklyMissionsCard missions={answer.weeklyMissions || []} />
        </div>
    );
}

function AIListCard({ title, items = [], accent, emptyText }) {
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

            {items.length > 0 ? (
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
            ) : (
                <p className="mt-4 rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3 text-sm leading-6 text-slate-400">
                    {emptyText || "Veri bulunamadı."}
                </p>
            )}
        </div>
    );
}

export default AiAssistantPanel;