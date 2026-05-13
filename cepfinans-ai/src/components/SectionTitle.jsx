function SectionTitle({ label, title, description }) {
  return (
    <div className="mb-6">
      {label && (
        <p className="text-sm font-semibold text-finwise-green">{label}</p>
      )}

      <h2 className="mt-2 text-2xl font-bold text-white md:text-3xl">
        {title}
      </h2>

      {description && (
        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionTitle;