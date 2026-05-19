import { NavLink, Outlet } from "react-router-dom";

const navItems = [
    {
        label: "Dashboard",
        path: "/dashboard",
    },
    {
        label: "Ai Analiz",
        path: "/ai-analyst",
    },
    {
        label: "Veri Yönetimi",
        path: "/manage-data",
    },
];

function getNavClass(isActive) {
    return `block rounded-2xl px-4 py-3 text-sm font-semibold transition-all duration-300 ease-in-out ${
        isActive
            ? "bg-finwise-green text-slate-950 shadow-lg shadow-green-500/20"
            : "text-slate-300 hover:bg-white/5 hover:text-white"
    }`;
}

function SaasLayout() {
    return (
        <div className="min-h-screen bg-[#0B0F19] text-white">
            <div className="mx-auto flex min-h-screen max-w-7xl flex-col gap-6 px-4 py-4 sm:px-6 lg:flex-row lg:py-6">
                <aside className="h-fit rounded-3xl border border-white/5 bg-[#161B26] p-5 shadow-2xl lg:sticky lg:top-6 lg:flex lg:min-h-[calc(100vh-3rem)] lg:w-72 lg:flex-col">
                    <NavLink to="/" className="flex items-center gap-3">
                        <img
                            src="/masterfinans-logo-192.png"
                            alt="MasterFinans AI Logo"
                            className="h-11 w-11 rounded-2xl object-cover shadow-lg shadow-cyan-500/10"
                        />

                        <div>
                            <h1 className="text-2xl font-bold tracking-tight text-finwise-green">
                                MasterFinans AI
                            </h1>

                            <p className="mt-1 text-xs leading-5 text-slate-400">
                                Yapay zeka destekli kişisel finans paneli
                            </p>
                        </div>
                    </NavLink>

                    <nav className="mt-6 grid gap-2 sm:grid-cols-3 lg:mt-8 lg:block lg:space-y-2">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={({ isActive }) =>
                                    getNavClass(isActive)
                                }
                            >
                                {item.label}
                            </NavLink>
                        ))}
                    </nav>

                    <div className="mt-6 space-y-3 lg:mt-auto">
                        <div className="rounded-2xl border border-finwise-green/30 bg-finwise-green/10 p-4">
                            <div className="flex items-center justify-between gap-3">
                                <p className="text-sm font-semibold text-finwise-green">
                                    Demo Modu Aktif
                                </p>

                                <span className="rounded-full bg-finwise-green/20 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-finwise-green">
                                    MVP
                                </span>
                            </div>

                            <p className="mt-2 text-xs leading-5 text-slate-400">
                                Veriler bu sürümde tarayıcı localStorage üzerinde
                                saklanır. Gerçek kullanımda kullanıcı hesabı ve
                                veritabanı entegrasyonu planlanmıştır.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-finwise-blue/30 bg-finwise-blue/10 p-4">
                            <p className="text-sm font-semibold text-finwise-blue">
                                Güvenli AI Proxy
                            </p>

                            <p className="mt-2 text-xs leading-5 text-slate-400">
                                Gemini API key frontend’de tutulmaz. AI istekleri
                                Express backend proxy üzerinden gönderilir.
                            </p>
                        </div>
                    </div>
                </aside>

                <main className="min-w-0 flex-1">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default SaasLayout;