import { Link } from "react-router-dom";
import {
    translateScoreLabel,
    translateScoreDescription,
} from "../utils/scoreTranslations";
import DashboardPreviewCard from "./DashboardPreviewCard";
import {
    calculateTotalIncome,
    calculateTotalExpenses,
    calculateRemainingMoney,
    calculateSavingRate,
    calculateDebtRatio,
    formatCurrency,
    formatPercentage,
} from "../utils/financeCalculations";
import {
    calculateFinancialHealthScore,
    getScoreLabel,
    getScoreDescription,
    getScoreBadgeClass,
    getScoreTextClass,
} from "../utils/scoreCalculator";

function DashboardPreview({ financialData }) {
    const totalIncome = calculateTotalIncome(financialData);
    const totalExpenses = calculateTotalExpenses(financialData);
    const remainingMoney = calculateRemainingMoney(financialData);
    const savingRate = calculateSavingRate(financialData);
    const debtRatio = calculateDebtRatio(financialData);

    const financialHealthScore = calculateFinancialHealthScore(financialData);
    const scoreLabel = getScoreLabel(financialHealthScore);
    const scoreDescription = getScoreDescription(financialHealthScore);
    const scoreBadgeClass = getScoreBadgeClass(financialHealthScore);
    const scoreTextClass = getScoreTextClass(financialHealthScore);

    return (
        <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl">
            <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-finwise-green/10 blur-3xl" />

            <div className="relative z-10">
                <div className="mb-6 rounded-2xl border border-finwise-blue/20 bg-finwise-blue/5 p-4">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <p className="text-sm font-semibold text-finwise-blue">
                                Demo Finansal Profil
                            </p>

                            <p className="mt-1 text-xs leading-5 text-slate-400">
                                Bu kartlar örnek kullanıcı verileriyle oluşturulmuştur.
                                Kendi verilerini girerek dashboard’u anlık güncelleyebilirsin.
                            </p>
                        </div>

                        <Link
                            to="/manage-data"
                            className="w-fit rounded-xl border border-finwise-green/40 bg-finwise-green/10 px-4 py-2 text-xs font-semibold text-finwise-green transition hover:-translate-y-0.5 hover:bg-finwise-green hover:text-slate-950"
                        >
                            Kendi Verilerini Gir
                        </Link>
                    </div>
                </div>

                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <p className="text-sm text-finwise-muted">
                            Finansal Sağlık
                        </p>

                        <h3 className={`text-3xl font-bold ${scoreTextClass}`}>
                            {financialHealthScore} / 100
                        </h3>
                    </div>

                    <span
                        className={`rounded-full px-4 py-2 text-sm font-semibold ${scoreBadgeClass}`}
                    >
                        {translateScoreLabel(scoreLabel)}
                    </span>
                </div>

                <div className="mb-6 rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                    <p className="text-sm leading-6 text-slate-300">
                        {translateScoreDescription(scoreDescription)}
                    </p>
                </div>

                <div className="space-y-4">
                    <DashboardPreviewCard
                        title="Aylık Gelir"
                        value={formatCurrency(totalIncome)}
                        description="Kullanıcının toplam aylık geliri"
                    />

                    <DashboardPreviewCard
                        title="Toplam Gider"
                        value={formatCurrency(totalExpenses)}
                        description="Kategori bazlı aylık harcama toplamı"
                    />

                    <DashboardPreviewCard
                        title="Kalan Para"
                        value={formatCurrency(remainingMoney)}
                        description="Potansiyel aylık birikim tutarı"
                    />

                    <DashboardPreviewCard
                        title="Birikim Oranı"
                        value={formatPercentage(savingRate)}
                        description="Giderlerden sonra kalan gelirin yüzdesi"
                    />

                    <DashboardPreviewCard
                        title="Borç Ödeme Oranı"
                        value={formatPercentage(debtRatio)}
                        description="Aylık borç ödemesinin gelire oranı"
                    />
                </div>

                <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
                    <div className="flex items-center justify-between gap-3">
                        <p className="text-sm font-semibold text-finwise-blue">
                            AI İçgörüsü
                        </p>

                        <span className="rounded-full border border-finwise-blue/30 bg-finwise-blue/10 px-3 py-1 text-[11px] font-semibold text-finwise-blue">
                            Context Ready
                        </span>
                    </div>

                    <p className="mt-2 text-sm leading-6 text-slate-300">
                        Finansal sağlık skorunuz {financialHealthScore}/100 (
                        {translateScoreLabel(scoreLabel)}). Mevcut birikim oranınız{" "}
                        {formatPercentage(savingRate)} ve borç ödeme oranınız{" "}
                        {formatPercentage(debtRatio)}. MasterFinans AI bu metrikleri
                        kişiselleştirilmiş finansal öneriler üretmek için kullanır.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default DashboardPreview;