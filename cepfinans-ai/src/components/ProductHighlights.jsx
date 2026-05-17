const highlights = [
  {
    title: "Finansal Sağlık Skoru",
    description:
      "Birikim oranı, borç oranı, temel giderler ve aylık kalan para üzerinden 0-100 arası finansal skor hesaplar.",
  },
  {
    title: "Birikim Hedefi Planlayıcı",
    description:
      "Kullanıcının birikim hedefinin ulaşılabilir, zorlayıcı veya gerçekçi olmadığını analiz eder.",
  },
  {
    title: "Borç Asistanı",
    description:
      "Toplam borç, aylık ödeme oranı ve en büyük borç kaynağı üzerinden borç yükünü değerlendirir.",
  },
  {
    title: "Gemini AI Ajanları",
    description:
      "Kullanıcı sorularını bütçe, hedef, borç, harcama veya rapor ajanlarına yönlendirir.",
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