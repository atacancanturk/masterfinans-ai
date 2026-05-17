import {
    calculateSavingRate,
    calculateDebtRatio,
    calculateEssentialExpenseRatio,
    formatPercentage,
} from "../../utils/financeCalculations";
import { calculateGoalAnalysis } from "../../utils/goalPlanner";
import { analyzeDebt } from "../../utils/debtAnalyzer";

function MiniAIFeed({ financialData }) {
    const savingRate = calculateSavingRate(financialData);
    const debtRatio = calculateDebtRatio(financialData);
    const essentialExpenseRatio = calculateEssentialExpenseRatio(financialData);
    const goalAnalysis = calculateGoalAnalysis(financialData);
    const debtAnalysis = analyzeDebt(financialData);

    return (
        <div className="rounded-3xl border border-white/5 bg-[#161B26] p-6 shadow-2xl">
            <div className="mb-5">
                <p className="text-sm font-semibold text-finwise-blue">
                    Mini AI Feed
                </p>

                <h3 className="mt-2 text-xl font-bold text-white">
                    Hızlı finansal içgörü
                </h3>
            </div>

            <div className="space-y-4">
                <InsightLine
                    title="Birikim durumu"
                    text={`Birikim oranınız ${formatPercentage(
                        savingRate
                    )}. Hedef durumunuz: ${goalAnalysis.status}.`}
                />

                <InsightLine
                    title="Borç riski"
                    text={`Borç ödeme oranınız ${formatPercentage(
                        debtRatio
                    )}. Borç risk seviyesi: ${debtAnalysis.riskLevel}.`}
                />

                <InsightLine
                    title="Temel gider baskısı"
                    text={`Temel gider oranınız ${formatPercentage(
                        essentialExpenseRatio
                    )}. Bu oran düştükçe finansal esneklik artar.`}
                />
            </div>
        </div>
    );
}

function InsightLine({ title, text }) {
    return (
        <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
            <p className="text-sm font-semibold text-white">{title}</p>
            <p className="mt-2 text-sm leading-6 text-slate-400">{text}</p>
        </div>
    );
}

export default MiniAIFeed;