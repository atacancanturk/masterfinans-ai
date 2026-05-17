import {
    calculateFinancialHealthScore,
    getScoreLabel,
    getScoreBadgeClass,
} from "../../utils/scoreCalculator";

function translateScoreLabel(label) {
    const labels = {
        Healthy: "Sağlıklı",
        Stable: "Dengeli",
        Risky: "Riskli",
        Critical: "Kritik",
    };

    return labels[label] || label;
}

function FinancialHealthGauge({ financialData }) {
    const score = calculateFinancialHealthScore(financialData);
    const label = getScoreLabel(score);
    const badgeClass = getScoreBadgeClass(score);

    const radius = 58;
    const circumference = 2 * Math.PI * radius;
    const progress = (score / 100) * circumference;
    const strokeDashoffset = circumference - progress;

    return (
        <div className="rounded-3xl border border-white/5 bg-[#161B26] p-6 shadow-2xl">
            <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                    <p className="text-sm font-semibold text-finwise-green">
                        Finansal Sağlık
                    </p>

                    <h3 className="mt-2 text-xl font-bold text-white">
                        Skor görünümü
                    </h3>
                </div>

                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${badgeClass}`}>
                    {translateScoreLabel(label)}
                </span>
            </div>

            <div className="flex items-center justify-center">
                <div className="relative h-40 w-40">
                    <svg className="h-40 w-40 -rotate-90" viewBox="0 0 160 160">
                        <circle
                            cx="80"
                            cy="80"
                            r={radius}
                            fill="none"
                            stroke="#1e293b"
                            strokeWidth="14"
                        />

                        <circle
                            cx="80"
                            cy="80"
                            r={radius}
                            fill="none"
                            stroke="#22c55e"
                            strokeWidth="14"
                            strokeLinecap="round"
                            strokeDasharray={circumference}
                            strokeDashoffset={strokeDashoffset}
                            className="transition-all duration-700 ease-out"
                        />
                    </svg>

                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <p className="text-4xl font-bold tracking-tight text-white">
                            {score}
                        </p>
                        <p className="text-sm text-slate-400">/ 100</p>
                    </div>
                </div>
            </div>

            <p className="mt-5 text-center text-sm leading-6 text-slate-400">
                Skor; birikim oranı, borç oranı, temel gider oranı ve kalan para
                üzerinden hesaplanır.
            </p>
        </div>
    );
}

export default FinancialHealthGauge;