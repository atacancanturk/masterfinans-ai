function DashboardHeader() {
  return (
    <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
      <div>
        <p className="mb-3 inline-flex rounded-full border border-finwise-green/40 bg-finwise-green/10 px-4 py-2 text-sm font-medium text-finwise-green">
          Financial Dashboard
        </p>

        <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
          Your monthly financial overview
        </h2>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
          CepFinans AI summarizes income, expenses, debt payments, saving
          capacity, and financial health in one clean dashboard.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 px-5 py-4">
        <p className="text-xs uppercase tracking-wide text-finwise-muted">
          Demo Mode
        </p>
        <p className="mt-1 text-sm font-semibold text-white">
          Using sample financial data
        </p>
      </div>
    </div>
  );
}

export default DashboardHeader;