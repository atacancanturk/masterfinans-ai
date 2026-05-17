import AiAssistantPanel from "../AiAssistantPanel";

function GeminiChatInterface({ financialData }) {
    return (
        <div className="rounded-3xl border border-white/5 bg-[#161B26] p-4 shadow-2xl">
            <div className="mb-4 flex flex-col justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-950/60 p-5 md:flex-row md:items-center">
                <div>
                    <p className="text-sm font-semibold text-finwise-green">
                        Gemini Chat Interface
                    </p>

                    <h3 className="mt-2 text-2xl font-bold text-white">
                        Context-aware finans koçu
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-400">
                        Her soru, mevcut finansal durumun görünmeyen sistem context’i
                        ile birlikte backend proxy üzerinden Gemini’ye gönderilir.
                    </p>
                </div>

                <span className="w-fit rounded-full border border-finwise-blue/30 bg-finwise-blue/10 px-4 py-2 text-sm font-semibold text-finwise-blue">
                    Backend Proxy
                </span>
            </div>

            <AiAssistantPanel financialData={financialData} />
        </div>
    );
}

export default GeminiChatInterface;