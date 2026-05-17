import { NavLink, Outlet } from "react-router-dom";

const menuItems = [
    {
        label: "Genel Özet",
        path: "/app/ozet",
    },
    {
        label: "Hedefler",
        path: "/app/hedefler",
    },
    {
        label: "Borçlar",
        path: "/app/borclar",
    },
    {
        label: "AI Asistan",
        path: "/app/ai",
    },
    {
        label: "Raporlar",
        path: "/app/raporlar",
    },
    {
        label: "Veri Girişi",
        path: "/app/veri",
    },
];

function AppLayout() {
    return (
        <div className="min-h-screen bg-finwise-dark text-white">
            <div className="mx-auto flex min-h-screen max-w-7xl flex-col gap-6 px-6 py-6 lg:flex-row">
                <aside className="h-fit rounded-3xl border border-slate-800 bg-slate-900/80 p-5 shadow-xl lg:sticky lg:top-6 lg:w-72">
                    <div className="mb-8">
                        <NavLink to="/" className="block">
                            <h1 className="text-2xl font-bold text-finwise-green">
                                CepFinans AI
                            </h1>
                        </NavLink>

                        <p className="mt-2 text-sm leading-6 text-slate-400">
                            Yapay zeka destekli kişisel finans paneli
                        </p>
                    </div>

                    <nav className="space-y-2">
                        {menuItems.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={({ isActive }) =>
                                    `block rounded-2xl px-4 py-3 text-sm font-medium transition ${
                                        isActive
                                            ? "bg-finwise-green text-slate-950"
                                            : "text-slate-300 hover:bg-slate-800 hover:text-white"
                                    }`
                                }
                            >
                                {item.label}
                            </NavLink>
                        ))}
                    </nav>

                    <div className="mt-8 rounded-2xl border border-finwise-blue/30 bg-finwise-blue/10 p-4">
                        <p className="text-sm font-semibold text-finwise-blue">
                            Demo Modu
                        </p>
                        <p className="mt-2 text-xs leading-5 text-slate-400">
                            Veriler LocalStorage’da saklanır. Backend proxy Gemini
                            isteklerini güvenli şekilde yönetir.
                        </p>
                    </div>
                </aside>

                <main className="flex-1">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default AppLayout;