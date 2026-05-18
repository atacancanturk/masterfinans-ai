function AgentDecisionCard({ agentDecision }) {
    if (!agentDecision) {
        return null;
    }

    const agentName = agentDecision.agentName || "Bütçe Analiz Ajanı";
    const contextItems = Array.isArray(agentDecision.contextItems)
        ? agentDecision.contextItems
        : [];
    const riskFocus =
        agentDecision.riskFocus || "Genel finansal durum analizi";

    return (
        <div className="rounded-2xl border border-finwise-blue/20 bg-finwise-blue/5 p-4">
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-finwise-blue">
                        AI Agent Routing
                    </p>

                    <h4 className="mt-1 text-base font-bold text-white">
                        {agentName}
                    </h4>
                </div>

                <span className="w-fit rounded-full border border-finwise-green/30 bg-finwise-green/10 px-3 py-1 text-xs font-semibold text-finwise-green">
                    Backend seçimi
                </span>
            </div>

            <div className="mt-4 grid gap-3 lg:grid-cols-[2fr_1fr]">
                <div>
                    <p className="text-xs font-semibold text-slate-400">
                        Kullanılan context
                    </p>

                    <div className="mt-2 flex flex-wrap gap-2">
                        {contextItems.length > 0 ? (
                            contextItems.map((item) => (
                                <span
                                    key={item}
                                    className="rounded-full border border-slate-700 bg-slate-950/70 px-3 py-1 text-xs text-slate-300"
                                >
                                    {item}
                                </span>
                            ))
                        ) : (
                            <span className="text-xs text-slate-500">
                                Genel finansal context kullanıldı.
                            </span>
                        )}
                    </div>
                </div>

                <div>
                    <p className="text-xs font-semibold text-slate-400">
                        Risk odağı
                    </p>

                    <p className="mt-2 text-xs leading-5 text-slate-300">
                        {riskFocus}
                    </p>
                </div>
            </div>
        </div>
    );
}

export default AgentDecisionCard;