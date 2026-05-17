import {
    calculateRemainingMoney,
    calculateSavingRate,
    formatCurrency,
    formatPercentage,
} from "../../utils/financeCalculations";

function SavingsCard({ financialData }) {
    const remainingMoney = calculateRemainingMoney(financialData);
    const savingRate = calculateSavingRate(financialData);

    return (
        <div className="rounded-3xl border border-white/5 bg-[#161B26] p-6 shadow-2xl transition-all duration-300 ease-in-out hover:-translate-y-1 hover:border-finwise-blue/40">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <p className="text-sm font-medium text-slate-400">Kalan Para</p>

                    <h3 className="mt-3 text-3xl font-bold tracking-tight text-white">
                        {formatCurrency(remainingMoney)}
                    </h3>
                </div>

                <span className="rounded-full border border-finwise-blue/30 bg-finwise-blue/10 px-3 py-1 text-xs font-semibold text-finwise-blue">
                    {formatPercentage(savingRate)}
                </span>
            </div>

            <p className="mt-5 text-sm leading-6 text-slate-400">
                Aylık potansiyel birikim tutarı ve gelirden kalan oran.
            </p>
        </div>
    );
}

export default SavingsCard;