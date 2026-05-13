import DashboardPreviewCard from "./DashboardPreviewCard";

function DashboardPreview() {
  return (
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
        <p className="text-sm font-semibold text-finwise-blue">AI Insight</p>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          Your saving rate is positive, but entertainment and debt payments
          should be monitored to improve your financial score.
        </p>
      </div>
    </div>
  );
}

export default DashboardPreview;