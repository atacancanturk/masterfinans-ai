import { calculateTotalIncome, formatCurrency } from "../../utils/financeCalculations";

function IncomeCard({ financialData }) {
    const totalIncome = calculateTotalIncome(financialData);

    return (
        <div className="rounded-3xl border border-white/5 bg-[#161B26] p-6 shadow-2xl transition-all duration-300 ease-in-out hover:-translate-y-1 hover:border-finwise-green/40">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <p className="text-sm font-medium text-slate-400">Toplam Gelir</p>

                    <h3 className="mt-3 text-3xl font-bold tracking-tight text-white">
                        {formatCurrency(totalIncome)}
                    </h3>
                </div>

                <span className="rounded-full border border-finwise-green/30 bg-finwise-green/10 px-3 py-1 text-xs font-semibold text-finwise-green">
                    Gelir
                </span>
            </div>

            <div className="mt-5 rounded-2xl bg-finwise-green/10 px-4 py-3">
                <p className="text-sm text-finwise-green">
                    +4% geçen aya göre artış varsayımı
                </p>
            </div>
        </div>
    );
}

export default IncomeCard;