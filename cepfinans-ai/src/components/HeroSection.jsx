function HeroSection() {
    return (
        <div>
            <p className="mb-4 inline-flex rounded-full border border-finwise-blue/40 bg-finwise-blue/10 px-4 py-2 text-sm font-medium text-finwise-blue">
                Gemini Powered Finance Intelligence
            </p>

            <h2 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
                Turn your financial data into clear, AI-powered decisions.
            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                CepFinans AI analyzes income, expenses, debts, and saving goals to calculate
                a financial health score, detect risky spending patterns, and generate
                personalized recommendations with Gemini-powered agents.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
                <a
                    href="#dashboard"
                    className="rounded-xl bg-finwise-green px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-green-500/20 transition hover:bg-green-400"
                >
                    Open Dashboard
                </a>

                <a
                    href="#ai-assistant"
                    className="rounded-xl border border-slate-700 px-6 py-3 font-semibold text-slate-200 transition hover:border-finwise-blue hover:text-finwise-blue"
                >
                    Ask AI Assistant
                </a>
            </div>
        </div>
    );
}

export default HeroSection;