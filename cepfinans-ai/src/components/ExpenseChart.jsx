import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
} from "recharts";
import {
    getExpenseChartData,
    formatCurrency,
} from "../utils/financeCalculations";

function ExpenseChart({ financialData }) {
    const chartData = getExpenseChartData(financialData);

    return (
        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl">
            <div className="mb-6">
                <p className="text-sm font-semibold text-finwise-blue">
                    Harcama Kategorileri
                </p>
                <h3 className="mt-2 text-2xl font-bold text-white">
                    Paran nereye gidiyor?
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                    Seçilen ay için kategori bazlı harcama dağılımı.
                </p>
            </div>

            <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                        <XAxis
                            dataKey="name"
                            stroke="#94a3b8"
                            tick={{ fontSize: 12 }}
                            interval={0}
                            angle={-20}
                            textAnchor="end"
                            height={70}
                        />
                        <YAxis
                            stroke="#94a3b8"
                            tick={{ fontSize: 12 }}
                            tickFormatter={(value) => `${value / 1000}K`}
                        />
                        <Tooltip
                            formatter={(value) => formatCurrency(value)}
                            labelStyle={{ color: "#020617" }}
                            contentStyle={{
                                backgroundColor: "#f8fafc",
                                border: "none",
                                borderRadius: "12px",
                            }}
                        />
                        <Bar dataKey="amount" fill="#22c55e" radius={[8, 8, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}

export default ExpenseChart;