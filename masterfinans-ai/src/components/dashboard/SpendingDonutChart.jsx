import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Tooltip,
} from "recharts";
import {
    getExpenseChartData,
    findTopExpenseCategory,
    calculateTotalExpenses,
    formatCategoryName,
    formatCurrency,
} from "../../utils/financeCalculations";

const chartColors = [
    "#22c55e",
    "#38bdf8",
    "#f97316",
    "#f43f5e",
    "#a855f7",
    "#eab308",
    "#14b8a6",
    "#ec4899",
    "#64748b",
];

function SpendingDonutChart({ financialData }) {
    const chartData = getExpenseChartData(financialData);
    const topExpense = findTopExpenseCategory(financialData);
    const totalExpenses = calculateTotalExpenses(financialData);

    const topPercentage =
        totalExpenses === 0 ? 0 : (topExpense.amount / totalExpenses) * 100;

    return (
        <div className="rounded-3xl border border-white/5 bg-[#161B26] p-6 shadow-2xl">
            <div className="mb-6">
                <p className="text-sm font-semibold text-finwise-blue">
                    Harcama Analizi
                </p>

                <h3 className="mt-2 text-2xl font-bold text-white">
                    Kategori dağılımı
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                    Harcamaların kategori bazlı dağılımı ve en büyük gider alanı.
                </p>
            </div>

            <div className="relative h-80">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={chartData}
                            dataKey="amount"
                            nameKey="name"
                            innerRadius={85}
                            outerRadius={120}
                            paddingAngle={3}
                        >
                            {chartData.map((entry, index) => (
                                <Cell
                                    key={entry.category}
                                    fill={chartColors[index % chartColors.length]}
                                />
                            ))}
                        </Pie>

                        <Tooltip
                            formatter={(value) => formatCurrency(value)}
                            contentStyle={{
                                backgroundColor: "#f8fafc",
                                border: "none",
                                borderRadius: "12px",
                            }}
                            labelStyle={{ color: "#020617" }}
                        />
                    </PieChart>
                </ResponsiveContainer>

                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                        <p className="text-xs uppercase tracking-wide text-slate-500">
                            En yüksek
                        </p>
                        <p className="mt-1 text-xl font-bold text-white">
                            {formatCategoryName(topExpense.category)}
                        </p>
                        <p className="mt-1 text-sm font-semibold text-finwise-green">
                            %{topPercentage.toFixed(1)}
                        </p>
                    </div>
                </div>
            </div>

            <div className="mt-4 grid gap-2 md:grid-cols-2">
                {chartData.map((item, index) => (
                    <div
                        key={item.category}
                        className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/50 px-3 py-2"
                    >
                        <div className="flex items-center gap-2">
                            <span
                                className="h-3 w-3 rounded-full"
                                style={{
                                    backgroundColor:
                                        chartColors[index % chartColors.length],
                                }}
                            />
                            <span className="text-xs text-slate-300">{item.name}</span>
                        </div>

                        <span className="text-xs font-semibold text-white">
                            {formatCurrency(item.amount)}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default SpendingDonutChart;