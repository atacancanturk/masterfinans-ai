import { useState } from "react";

const categories = [
    "Maaş",
    "Ek Gelir",
    "Kira",
    "Market",
    "Ulaşım",
    "Faturalar",
    "Eğlence",
    "Eğitim",
    "Sağlık",
    "Alışveriş",
    "Borç Ödemesi",
    "Diğer",
];

function TransactionModal({ isOpen, onClose, onSave }) {
    const [formData, setFormData] = useState({
        title: "",
        category: "Market",
        amount: "",
        type: "expense",
        date: new Date().toISOString().slice(0, 10),
    });

    if (!isOpen) {
        return null;
    }

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value,
        }));
    }

    function handleSubmit(event) {
        event.preventDefault();

        if (!formData.title.trim()) {
            return;
        }

        if (!formData.amount || Number(formData.amount) <= 0) {
            return;
        }

        onSave({
            ...formData,
            amount: Number(formData.amount),
            id: crypto.randomUUID(),
        });

        setFormData({
            title: "",
            category: "Market",
            amount: "",
            type: "expense",
            date: new Date().toISOString().slice(0, 10),
        });

        onClose();
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm">
            <div className="w-full max-w-xl animate-modal-in rounded-3xl border border-white/10 bg-[#161B26] p-6 shadow-2xl">
                <div className="mb-6 flex items-start justify-between gap-4">
                    <div>
                        <p className="text-sm font-semibold text-finwise-green">
                            Yeni İşlem
                        </p>

                        <h3 className="mt-2 text-2xl font-bold text-white">
                            Finansal işlem ekle
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-slate-400">
                            Bu modal şu an demo transaction kaydı oluşturur. Bir sonraki
                            adımda bu kayıtlar store ve tablo yapısına bağlanacak.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-xl px-3 py-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
                    >
                        ×
                    </button>
                </div>

                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <label className="block">
                        <span className="text-sm font-medium text-slate-300">
                            İşlem adı
                        </span>

                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="Örn: Market alışverişi"
                            className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-finwise-blue"
                        />
                    </label>

                    <div className="grid gap-4 md:grid-cols-2">
                        <label className="block">
                            <span className="text-sm font-medium text-slate-300">
                                Kategori
                            </span>

                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-finwise-blue"
                            >
                                {categories.map((category) => (
                                    <option key={category} value={category}>
                                        {category}
                                    </option>
                                ))}
                            </select>
                        </label>

                        <label className="block">
                            <span className="text-sm font-medium text-slate-300">
                                Tutar
                            </span>

                            <input
                                type="number"
                                min="1"
                                name="amount"
                                value={formData.amount}
                                onChange={handleChange}
                                placeholder="Örn: 2500"
                                className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-finwise-blue"
                            />
                        </label>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                        <label className="block">
                            <span className="text-sm font-medium text-slate-300">
                                İşlem tipi
                            </span>

                            <select
                                name="type"
                                value={formData.type}
                                onChange={handleChange}
                                className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-finwise-blue"
                            >
                                <option value="income">Gelir</option>
                                <option value="expense">Gider</option>
                                <option value="debt">Borç</option>
                            </select>
                        </label>

                        <label className="block">
                            <span className="text-sm font-medium text-slate-300">
                                Tarih
                            </span>

                            <input
                                type="date"
                                name="date"
                                value={formData.date}
                                onChange={handleChange}
                                className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-finwise-blue"
                            />
                        </label>
                    </div>

                    <div className="flex flex-wrap justify-end gap-3 border-t border-slate-800 pt-5">
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500"
                        >
                            Vazgeç
                        </button>

                        <button
                            type="submit"
                            className="rounded-xl bg-finwise-green px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-green-500/20 transition hover:bg-green-400"
                        >
                            İşlemi Ekle
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default TransactionModal;