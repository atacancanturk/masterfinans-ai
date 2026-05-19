function HeroSection() {
  return (
    <div>
      <p className="mb-4 inline-flex rounded-full border border-finwise-blue/40 bg-finwise-blue/10 px-4 py-2 text-sm font-medium text-finwise-blue">
        Gemini Destekli Finansal Zeka
      </p>

      <h2 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
        Finansal verilerini anlaşılır, aksiyon alınabilir kararlara dönüştür.
      </h2>

      <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
        MasterFinans AI gelir, gider, borç ve birikim hedeflerini analiz ederek
        finansal sağlık skorunu hesaplar, riskli harcama alanlarını tespit eder
        ve Gemini destekli ajanlarla kişiselleştirilmiş öneriler üretir.
      </p>

      <div className="mt-8 flex flex-wrap gap-4">
        <a
          href="/dashboard"
          className="rounded-xl bg-finwise-green px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-green-500/20 transition hover:bg-green-400"
        >
          Dashboard’u Aç
        </a>

        <a
          href="/ai-analyst"
          className="rounded-xl border border-slate-700 px-6 py-3 font-semibold text-slate-200 transition hover:border-finwise-blue hover:text-finwise-blue"
        >
          AI Asistan’a Sor
        </a>
      </div>
    </div>
  );
}

export default HeroSection;