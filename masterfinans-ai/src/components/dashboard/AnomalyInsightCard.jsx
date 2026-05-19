import { formatCurrency } from "../../utils/financeCalculations";
import { getAnomalyStats } from "../../utils/anomalyDetector";

function getSeverityClass(severity) {
    if (severity === "high") {
        return "border-red-500/30 bg-red-500/10 text-red-300";
    }

    return "border-yellow-500/30 bg-yellow-500/10 text-yellow-300";
}

function translateSeverity(severity) {
    if (severity === "high") {
        return "Yüksek";
    }

    return "Orta";
}

function AnomalyInsightCard({ transactions = [] }) {
    const { totalAnomalies, highSeverityCount, anomalies } =
        getAnomalyStats(transactions);

    return (
        <div className="rounded-3xl border border-white/5 bg-[#161B26] p-6 shadow-2xl">
            <div className="mb-5 flex flex-col justify-between gap-3 md:flex-row md:items-start">
                <div>
                    <p className="text-sm font-semibold text-yellow-300">
                        Anomaly Detection
                    </p>

                    <h3 className="mt-2 text-2xl font-bold text-white">
                        Olağandışı işlem kontrolü
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-400">
                        Transaction kayıtları yüksek tutarlı veya olası mükerrer
                        işlemler açısından kontrol edilir.
                    </p>
                </div>

                <div className="rounded-2xl border border-yellow-500/30 bg-yellow-500/10 px-4 py-3 text-right">
                    <p className="text-xs text-slate-400">Tespit</p>
                    <p className="mt-1 text-2xl font-bold text-yellow-300">
                        {totalAnomalies}
                    </p>
                </div>
            </div>

            {totalAnomalies === 0 ? (
                <div className="rounded-2xl border border-finwise-green/30 bg-finwise-green/10 p-4">
                    <p className="text-sm font-semibold text-finwise-green">
                        Olağandışı işlem tespit edilmedi
                    </p>

                    <p className="mt-2 text-sm leading-6 text-slate-400">
                        Mevcut transaction kayıtlarında yüksek tutarlı veya olası
                        mükerrer işlem görünmüyor.
                    </p>
                </div>
            ) : (
                <div className="space-y-3">
                    {highSeverityCount > 0 && (
                        <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4">
                            <p className="text-sm font-semibold text-red-300">
                                {highSeverityCount} adet yüksek öncelikli işlem
                                kontrol edilmeli.
                            </p>
                        </div>
                    )}

                    {anomalies.slice(0, 4).map((anomaly) => (
                        <div
                            key={anomaly.id}
                            className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4"
                        >
                            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-start">
                                <div>
                                    <p className="text-sm font-semibold text-white">
                                        {anomaly.title}
                                    </p>

                                    <p className="mt-2 text-sm leading-6 text-slate-400">
                                        {anomaly.description}
                                    </p>

                                    <p className="mt-2 text-xs text-slate-500">
                                        {anomaly.transaction?.category} ·{" "}
                                        {anomaly.transaction?.date}
                                    </p>
                                </div>

                                <div className="flex flex-wrap items-center gap-2 md:justify-end">
                                    <span
                                        className={`rounded-full border px-3 py-1 text-xs font-semibold ${getSeverityClass(
                                            anomaly.severity
                                        )}`}
                                    >
                                        {translateSeverity(anomaly.severity)}
                                    </span>

                                    <span className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300">
                                        {formatCurrency(
                                            anomaly.transaction?.amount || 0
                                        )}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {totalAnomalies > 4 && (
                <p className="mt-4 text-xs text-slate-500">
                    İlk 4 anomali gösteriliyor. Tüm kayıtları Veri Yönetimi
                    sayfasından kontrol edebilirsin.
                </p>
            )}
        </div>
    );
}

export default AnomalyInsightCard;