const highlights = [
  {
    title: "Financial Health Score",
    description:
      "Calculates a 0-100 score using saving rate, debt ratio, essential expenses, and remaining monthly balance.",
  },
  {
    title: "Goal Planning",
    description:
      "Evaluates whether the user's saving goal is achievable, challenging, or not realistic.",
  },
  {
    title: "Debt Assistant",
    description:
      "Analyzes debt burden, monthly payment ratio, and the largest debt source.",
  },
  {
    title: "Gemini AI Agents",
    description:
      "Routes user questions to budget, saving goal, debt, spending, or monthly report agents.",
  },
];

function ProductHighlights() {
  return (
    <div className="grid gap-4 pb-12 md:grid-cols-2 xl:grid-cols-4">
      {highlights.map((highlight) => (
        <div
          key={highlight.title}
          className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5"
        >
          <h3 className="text-base font-semibold text-white">
            {highlight.title}
          </h3>

          <p className="mt-3 text-sm leading-6 text-slate-400">
            {highlight.description}
          </p>
        </div>
      ))}
    </div>
  );
}

export default ProductHighlights;