function Navbar() {
    return (
        <header className="flex flex-col gap-4 rounded-2xl border border-slate-800 bg-slate-900/70 px-6 py-4 shadow-lg backdrop-blur md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
                <img
                    src="/masterfinans-logo-192.png"
                    alt="MasterFinans AI Logo"
                    className="h-10 w-10 rounded-xl object-cover"
                />

                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-finwise-green">
                        MasterFinans AI
                    </h1>
                    <p className="text-sm text-finwise-muted">
                        Yapay Zeka Destekli Kişisel Finans Asistanı
                    </p>
                </div>
            </div>

            <nav className="flex flex-wrap gap-3 text-sm">
                <a
                    href="/dashboard"
                    className="rounded-full border border-slate-700 px-4 py-2 font-medium text-slate-300 transition hover:border-finwise-blue hover:text-finwise-blue"
                >
                    Dashboard
                </a>

                <a
                    href="/ai-analyst"
                    className="rounded-full border border-slate-700 px-4 py-2 font-medium text-slate-300 transition hover:border-finwise-blue hover:text-finwise-blue"
                >
                    AI Asistan
                </a>

                <a
                    href="/manage-data"
                    className="rounded-full border border-slate-700 px-4 py-2 font-medium text-slate-300 transition hover:border-finwise-blue hover:text-finwise-blue"
                >
                    Verileri Düzenle
                </a>

                <span className="rounded-full border border-finwise-green/40 bg-finwise-green/10 px-4 py-2 font-medium text-finwise-green">
                    Hackathon MVP
                </span>
            </nav>
        </header>
    );
}

export default Navbar;