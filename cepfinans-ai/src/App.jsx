function App() {
  return (
    <main className="min-h-screen bg-finwise-dark text-white">
      <section className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-8">
        <header className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/70 px-6 py-4 shadow-lg">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-finwise-green">
              FinWise AI
            </h1>
            <p className="text-sm text-finwise-muted">
              AI Powered Personal Finance Assistant
            </p>
          </div>

          <span className="rounded-full border border-finwise-green/40 bg-finwise-green/10 px-4 py-2 text-sm font-medium text-finwise-green">
            Hackathon MVP
          </span>
        </header>

        <div className="grid flex-1 items-center gap-10 py-16 lg:grid-cols-2">
          <div>
            <p className="mb-4 inline-flex rounded-full border border-finwise-blue/40 bg-finwise-blue/10 px-4 py-2 text-sm font-medium text-finwise-blue">
              Gemini Powered Finance Intelligence
            </p>

            <h2 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              Understand your money, plan smarter, and improve your financial
              health.
            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              FinWise AI analyzes income, expenses, debts, and saving goals to
              calculate a financial health score and generate personalized
              recommendations with AI-powered agents.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button className="rounded-xl bg-finwise-green px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-green-500/20 transition hover:bg-green-400">
                Start Analysis
              </button>

              <button className="rounded-xl border border-slate-700 px-6 py-3 font-semibold text-slate-200 transition hover:border-finwise-blue hover:text-finwise-blue">
                View Demo Flow
              </button>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm text-finwise-muted">Financial Health</p>
                <h3 className="text-3xl font-bold text-white">72 / 100</h3>
              </div>

              <span className="rounded-full bg-finwise-green/10 px-4 py-2 text-sm font-semibold text-finwise-green">
                Stable
              </span>
            </div>

            <div className="space-y-4">
              <DashboardPreviewCard
                title="Monthly Income"
                value="40,000 TL"
                description="Total income entered by the user"
              />

              <DashboardPreviewCard
                title="Total Expenses"
                value="31,500 TL"
                description="Category-based monthly spending"
              />

              <DashboardPreviewCard
                title="Remaining Money"
                value="8,500 TL"
                description="Potential monthly saving amount"
              />
            </div>

            <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
              <p className="text-sm font-semibold text-finwise-blue">
                AI Insight
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Your saving rate is positive, but entertainment and debt
                payments should be monitored to improve your financial score.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function DashboardPreviewCard({ title, value, description }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
      <p className="text-sm text-finwise-muted">{title}</p>
      <p className="mt-2 text-2xl font-bold text-white">{value}</p>
      <p className="mt-1 text-sm text-slate-400">{description}</p>
    </div>
  );
}

export default App;