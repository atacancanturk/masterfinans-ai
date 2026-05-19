function MetricCard({ title, value, description, tag }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-lg transition hover:border-finwise-blue/50">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-finwise-muted">{title}</p>
          <p className="mt-3 text-2xl font-bold text-white">{value}</p>
        </div>

        {tag && (
          <span className="rounded-full border border-finwise-blue/30 bg-finwise-blue/10 px-3 py-1 text-xs font-semibold text-finwise-blue">
            {tag}
          </span>
        )}
      </div>

      <p className="mt-3 text-sm leading-6 text-slate-400">{description}</p>
    </div>
  );
}

export default MetricCard;