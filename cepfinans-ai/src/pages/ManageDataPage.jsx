import FinancialDataForm from "../components/FinancialDataForm";

function ManageDataPage() {
    return (
        <section className="space-y-8">
            <div className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl lg:flex-row lg:items-center">
                <div>
                    <p className="text-sm font-semibold text-finwise-green">
                        Budget & Data Management
                    </p>

                    <h2 className="mt-2 text-3xl font-bold text-white">
                        Finansal verilerini yönet
                    </h2>

                    <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-400">
                        Gelir, gider, borç ve birikim hedefi bilgilerini buradan
                        güncelleyebilirsin. Güncellenen veriler dashboard, grafikler,
                        AI asistan ve rapor context’i üzerinde anında etkili olur.
                    </p>
                </div>

                <button
                    type="button"
                    className="w-fit rounded-xl bg-finwise-green px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-green-500/20 transition hover:bg-green-400"
                >
                    + Add Transaction
                </button>
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
                <ManagementPreviewCard
                    title="Gelir Yönetimi"
                    description="Maaş ve ek gelir kalemleri buradan izlenebilir. Transaction modeline geçildiğinde gelir kayıtları tablo halinde yönetilecek."
                />

                <ManagementPreviewCard
                    title="Gider Yönetimi"
                    description="Kira, market, ulaşım, faturalar ve diğer harcama kalemleri kategori bazlı olarak takip edilir."
                />
            </div>

            <FinancialDataForm />
        </section>
    );
}

function ManagementPreviewCard({ title, description }) {
    return (
        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl">
            <h3 className="text-xl font-bold text-white">{title}</h3>

            <p className="mt-3 text-sm leading-6 text-slate-400">
                {description}
            </p>

            <div className="mt-5 rounded-2xl border border-dashed border-slate-700 p-4 text-sm text-slate-500">
                Transaction table yapısı bir sonraki geliştirme adımında eklenecek.
            </div>
        </div>
    );
}

export default ManageDataPage;