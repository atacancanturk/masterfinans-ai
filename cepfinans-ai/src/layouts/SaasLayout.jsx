import { NavLink, Outlet } from "react-router-dom";

const navItems = [
    {
        label: "Dashboard",
        path: "/dashboard",
    },
    {
        label: "AI Analyst",
        path: "/ai-analyst",
    },
    {
        label: "Manage Data",
        path: "/manage-data",
    },
];

function SaasLayout() {
    return (
        <div className="min-h-screen bg-[#0B0F19] text-white">
            <div className="mx-auto flex min-h-screen max-w-7xl flex-col gap-6 px-6 py-6 lg:flex-row">
                <aside className="h-fit rounded-3xl border border-white/5 bg-[#161B26] p-5 shadow-2xl lg:sticky lg:top-6 lg:w-72">
                    <NavLink to="/" className="block">
                        <h1 className="text-2xl font-bold tracking-tight text-finwise-green">
                            CepFinans AI
                        </h1>
                    </NavLink>

                    <p className="mt-2 text-sm leading-6 text-slate-400">
                        Yapay zeka destekli kişisel finans paneli
                    </p>

                    <nav className="mt-8 space-y-2">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={({ isActive }) =>
                                    `block rounded-2xl px-4 py-3 text-sm font-semibold transition-all duration-300 ease-in-out ${
                                        isActive
                                            ? "bg-finwise-green text-slate-950 shadow-lg shadow-green-500/20"
                                            : "text-slate-300 hover:bg-white/5 hover:text-white"
                                    }`
                                }
                            >
                                {item.label}
                            </NavLink>
                        ))}
                    </nav>

                    <div className="mt-8 rounded-2xl border border-finwise-blue/30 bg-finwise-blue/10 p-4">
                        <p className="text-sm font-semibold text-finwise-blue">
                            Backend Proxy Aktif
                        </p>

                        <p className="mt-2 text-xs leading-5 text-slate-400">
                            Gemini API istekleri güvenli Express backend üzerinden
                            gönderilir.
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

export default SaasLayout;