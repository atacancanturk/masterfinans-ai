import {
    calculateGoalAnalysis,
    getGoalStatusBadgeClass,
    getGoalRecommendation,
} from "../utils/goalPlanner";
import {
    formatCurrency,
    formatPercentage,
} from "../utils/financeCalculations";

function translateGoalStatus(status) {
    const statuses = {
        Completed: "Tamamlandı",
        Achievable: "Ulaşılabilir",
        Challenging: "Zorlayıcı",
        "Not Realistic": "Gerçekçi Değil",
    };

    return statuses[status] || status;
}

function translateGoalDescription(description) {
    const descriptions = {
        "You have already reached this saving goal.":
            "Bu birikim hedefine zaten ulaşmışsınız.",
        "Your current monthly saving capacity is enough to reach this goal.":
            "Mevcut aylık birikim kapasiteniz bu hedefe ulaşmak için yeterli.",
        "Your current monthly remaining money is enough to reach this goal on time.":
            "Mevcut aylık kalan paranız bu hedefe zamanında ulaşmak için yeterli.",
        "This goal is possible, but you may need to reduce flexible expenses to stay on track.":
            "Bu hedef mümkün görünüyor, ancak plana sadık kalmak için esnek harcamaları azaltmanız gerekebilir.",
        "This goal may be difficult with your current budget. Consider extending the timeline or reducing expenses.":
            "Bu hedef mevcut bütçenizle zor görünüyor. Süreyi uzatmayı veya bazı giderleri azaltmayı düşünebilirsiniz.",
    };

    return descriptions[description] || description;
}

function translateRecommendation(recommendation) {
    return recommendation
        .replace("You can now create a new saving goal or keep this amount as an emergency fund.", "Yeni bir birikim hedefi oluşturabilir veya bu tutarı acil durum fonu olarak koruyabilirsiniz.")
        .replace("Keep saving at least", "Hedefe zamanında ulaşmak için ayda en az")
        .replace("per month to reach your goal on time.", "biriktirmeye devam edin.")
        .replace("You need around", "Bu hedef için aylık yaklaşık")
        .replace("more per month. Review entertainment, shopping, or other flexible expenses.", "daha fazla ayırmanız gerekiyor. Eğlence, alışveriş veya diğer esnek giderleri gözden geçirin.")
        .replace("more per month. Consider increasing the target month or lowering the target amount.", "daha fazla ayırmanız gerekiyor. Hedef süresini uzatmayı veya hedef tutarını azaltmayı düşünebilirsiniz.");
}

function GoalPlannerCard({ financialData }) {
    const goalAnalysis = calculateGoalAnalysis(financialData);
    const badgeClass = getGoalStatusBadgeClass(goalAnalysis.status);
    const recommendation = getGoalRecommendation(goalAnalysis);

    return (
        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl">
            <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-start">
                <div>
                    <p className="text-sm font-semibold text-finwise-green">
                        Birikim Hedefi Planlayıcı
                    </p>

                    <h3 className="mt-2 text-2xl font-bold text-white">
                        {financialData.savingGoal.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-400">
                        MasterFinans AI mevcut aylık bütçenize göre birikim hedefinizin
                        ne kadar gerçekçi olduğunu değerlendirir.
                    </p>
                </div>

                <span
                    className={`w-fit rounded-full px-4 py-2 text-sm font-semibold ${badgeClass}`}
                >
                    {translateGoalStatus(goalAnalysis.status)}
                </span>
            </div>

            <div className="mb-6">
                <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-slate-400">Hedef İlerlemesi</span>
                    <span className="font-semibold text-white">
                        {formatPercentage(goalAnalysis.progressPercentage)}
                    </span>
                </div>

                <div className="h-3 overflow-hidden rounded-full bg-slate-800">
                    <div
                        className="h-full rounded-full bg-finwise-green transition-all"
                        style={{ width: `${goalAnalysis.progressPercentage}%` }}
                    />
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                <GoalMetric
                    label="Hedef Tutar"
                    value={formatCurrency(goalAnalysis.targetAmount)}
                />

                <GoalMetric
                    label="Mevcut Birikim"
                    value={formatCurrency(goalAnalysis.currentSaving)}
                />

                <GoalMetric
                    label="Kalan Hedef"
                    value={formatCurrency(goalAnalysis.remainingTargetAmount)}
                />

                <GoalMetric
                    label="Gerekli Aylık Birikim"
                    value={formatCurrency(goalAnalysis.requiredMonthlySaving)}
                />

                <GoalMetric
                    label="Mevcut Aylık Birikim Kapasitesi"
                    value={formatCurrency(goalAnalysis.availableMonthlySaving)}
                />

                <GoalMetric
                    label="Hedef Süresi"
                    value={`${goalAnalysis.targetMonth} ay`}
                />
            </div>

            <div className="mt-6 grid gap-4 lg:grid-cols-2">
                <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
                    <p className="text-sm font-semibold text-finwise-blue">
                        Hedef Analizi
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-300">
                        {translateGoalDescription(goalAnalysis.statusDescription)}
                    </p>
                </div>

                <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
                    <p className="text-sm font-semibold text-finwise-green">
                        Öneri
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-300">
                        {translateRecommendation(recommendation)}
                    </p>
                </div>
            </div>
        </div>
    );
}

function GoalMetric({ label, value }) {
    return (
        <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
            <p className="text-sm text-finwise-muted">{label}</p>
            <p className="mt-2 text-xl font-bold text-white">{value}</p>
        </div>
    );
}

export default GoalPlannerCard;