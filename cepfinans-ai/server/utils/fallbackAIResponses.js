function normalizeKey(key) {
  return String(key || "")
    .toLocaleLowerCase("tr-TR")
    .replace(/\s+/g, "")
    .replace(/_/g, "")
    .replace(/-/g, "");
}

function parseNumber(value, fallback = 0) {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }

  if (typeof value === "string") {
    const cleanedValue = value
      .replace(/TL/gi, "")
      .replace(/%/g, "")
      .replace(/\s/g, "")
      .trim();

    if (!cleanedValue) {
      return fallback;
    }

    let normalizedValue = cleanedValue;

    if (cleanedValue.includes(".") && cleanedValue.includes(",")) {
      normalizedValue = cleanedValue.replace(/\./g, "").replace(",", ".");
    } else if (cleanedValue.includes(",") && !cleanedValue.includes(".")) {
      normalizedValue = cleanedValue.replace(",", ".");
    } else if (
      cleanedValue.includes(".") &&
      cleanedValue.split(".").at(-1)?.length === 3
    ) {
      normalizedValue = cleanedValue.replace(/\./g, "");
    }

    const parsedValue = Number(normalizedValue);

    return Number.isFinite(parsedValue) ? parsedValue : fallback;
  }

  if (value && typeof value === "object") {
    const possibleValue =
      value.value ??
      value.amount ??
      value.total ??
      value.score ??
      value.ratio ??
      value.percentage;

    return parseNumber(possibleValue, fallback);
  }

  return fallback;
}

function getByPath(object, path) {
  return path.split(".").reduce((currentValue, key) => {
    if (!currentValue || typeof currentValue !== "object") {
      return undefined;
    }

    return currentValue[key];
  }, object);
}

function deepFindValue(object, candidateKeys) {
  if (!object || typeof object !== "object") {
    return undefined;
  }

  const normalizedCandidates = candidateKeys.map(normalizeKey);

  for (const [key, value] of Object.entries(object)) {
    if (normalizedCandidates.includes(normalizeKey(key))) {
      return value;
    }
  }

  for (const value of Object.values(object)) {
    if (value && typeof value === "object") {
      const foundValue = deepFindValue(value, candidateKeys);

      if (foundValue !== undefined) {
        return foundValue;
      }
    }
  }

  return undefined;
}

function getValue(context, candidates, fallback = 0) {
  for (const candidate of candidates) {
    if (candidate.includes(".")) {
      const valueByPath = getByPath(context, candidate);

      if (valueByPath !== undefined && valueByPath !== null) {
        return parseNumber(valueByPath, fallback);
      }
    }
  }

  const value = deepFindValue(context, candidates);

  return parseNumber(value, fallback);
}

function formatCurrency(value) {
  const numberValue = Number(value || 0);

  return `${numberValue.toLocaleString("tr-TR")} TL`;
}

function formatPercentage(value) {
  const numberValue = Number(value || 0);

  return `%${numberValue.toFixed(1)}`;
}

function detectFallbackAgent(question = "", selectedAgent) {
  if (selectedAgent) {
    return selectedAgent;
  }

  const normalizedQuestion = question.toLocaleLowerCase("tr-TR");

  if (
    normalizedQuestion.includes("borç") ||
    normalizedQuestion.includes("kredi") ||
    normalizedQuestion.includes("taksit") ||
    normalizedQuestion.includes("kart")
  ) {
    return "Borç Danışmanı Ajanı";
  }

  if (
    normalizedQuestion.includes("birikim") ||
    normalizedQuestion.includes("hedef") ||
    normalizedQuestion.includes("acil durum fonu")
  ) {
    return "Birikim Hedefi Ajanı";
  }

  if (
    normalizedQuestion.includes("harcama") ||
    normalizedQuestion.includes("gider") ||
    normalizedQuestion.includes("kategori") ||
    normalizedQuestion.includes("azalt")
  ) {
    return "Harcama İçgörüsü Ajanı";
  }

  if (
    normalizedQuestion.includes("alışkanlık") ||
    normalizedQuestion.includes("görev") ||
    normalizedQuestion.includes("haftalık")
  ) {
    return "Davranışsal Finans Koçu";
  }

  return "Bütçe Analiz Ajanı";
}

function getAgentDecision(agentName) {
  const decisions = {
    "Borç Danışmanı Ajanı": {
      contextItems: [
        "toplam borç",
        "aylık borç ödemesi",
        "borç ödeme oranı",
        "borç risk seviyesi",
      ],
      riskFocus: "Borç baskısı ve ödeme sürdürülebilirliği",
    },

    "Birikim Hedefi Ajanı": {
      contextItems: [
        "birikim hedefi",
        "mevcut birikim",
        "gereken aylık birikim",
        "hedef ulaşılabilirliği",
      ],
      riskFocus: "Hedefe ulaşma kapasitesi",
    },

    "Harcama İçgörüsü Ajanı": {
      contextItems: [
        "harcama kategorileri",
        "en yüksek harcama",
        "riskli kategoriler",
        "kategori limitleri",
      ],
      riskFocus: "Kontrol edilebilir harcama alanları",
    },

    "Davranışsal Finans Koçu": {
      contextItems: [
        "haftalık görevler",
        "harcama alışkanlıkları",
        "tasarruf potansiyeli",
      ],
      riskFocus: "Finansal alışkanlık ve aksiyon takibi",
    },

    "Bütçe Analiz Ajanı": {
      contextItems: [
        "toplam gelir",
        "toplam gider",
        "kalan para",
        "tasarruf oranı",
        "finansal sağlık skoru",
      ],
      riskFocus: "Genel bütçe dengesi",
    },
  };

  const selectedDecision =
    decisions[agentName] || decisions["Bütçe Analiz Ajanı"];

  return {
    agentName,
    ...selectedDecision,
  };
}

function extractFinancialMetrics(financialContext) {
  return {
    totalIncome: getValue(financialContext, [
      "totalIncome",
      "monthlyIncome",
      "income",
      "incomeTotal",
      "toplamGelir",
      "totalGelir",
      "summary.totalIncome",
      "metrics.totalIncome",
      "financialSummary.totalIncome",
    ]),

    totalExpenses: getValue(financialContext, [
      "totalExpenses",
      "monthlyExpenses",
      "expenses",
      "expenseTotal",
      "toplamGider",
      "totalGider",
      "summary.totalExpenses",
      "metrics.totalExpenses",
      "financialSummary.totalExpenses",
    ]),

    remainingMoney: getValue(financialContext, [
      "remainingMoney",
      "remainingBalance",
      "monthlyBalance",
      "cashFlow",
      "disposableIncome",
      "kalanPara",
      "summary.remainingMoney",
      "metrics.remainingMoney",
      "financialSummary.remainingMoney",
    ]),

    savingRate: getValue(financialContext, [
      "savingRate",
      "savingsRate",
      "savingPercentage",
      "tasarrufOrani",
      "birikimOrani",
      "summary.savingRate",
      "metrics.savingRate",
      "financialSummary.savingRate",
    ]),

    debtRatio: getValue(financialContext, [
      "debtRatio",
      "debtPaymentRatio",
      "monthlyDebtPaymentRatio",
      "borcOdemeOrani",
      "summary.debtRatio",
      "metrics.debtRatio",
      "financialSummary.debtRatio",
    ]),

    financialHealthScore: getValue(financialContext, [
      "financialHealthScore",
      "healthScore",
      "score",
      "financialScore",
      "finansalSaglikSkoru",
      "summary.financialHealthScore",
      "metrics.financialHealthScore",
      "financialSummary.financialHealthScore",
    ]),
  };
}

function getFallbackRiskLevel(metrics) {
  if (metrics.remainingMoney < 0 || metrics.debtRatio >= 40) {
    return "high";
  }

  if (metrics.debtRatio >= 25 || metrics.savingRate < 5) {
    return "medium";
  }

  return "low";
}

export function createFallbackFinancialAdvice({
  question,
  selectedAgent,
  financialContext,
}) {
  const agentName = detectFallbackAgent(question, selectedAgent);
  const metrics = extractFinancialMetrics(financialContext);

  return {
    summary:
      "AI servisi kullanım kotasına takıldığı için bu cevap demo fallback modu ile oluşturuldu. Değerlendirme, hesaplama motorunda üretilen finansal metriklere göre hazırlanmıştır.",

    riskLevel: getFallbackRiskLevel(metrics),

    findings: [
      `Toplam gelir: ${formatCurrency(metrics.totalIncome)}.`,
      `Toplam gider: ${formatCurrency(metrics.totalExpenses)}.`,
      `Kalan para: ${formatCurrency(metrics.remainingMoney)}.`,
      `Tasarruf oranı: ${formatPercentage(metrics.savingRate)}.`,
      `Borç ödeme oranı: ${formatPercentage(metrics.debtRatio)}.`,
      `Finansal sağlık skoru: ${metrics.financialHealthScore}/100.`,
    ],

    recommendations: [
      "En yüksek harcama kategorinizi düzenli olarak takip edin.",
      "Kalan paranın bir kısmını birikim hedefi veya borç azaltma planı için ayırın.",
      "Büyük harcama kararlarından önce finansal simülatörü kullanın.",
    ],

    weeklyActionPlan: [
      "Bu hafta tüm esnek harcamaları gözden geçirin.",
      "En yüksek gider kategorisi için küçük bir azaltma hedefi belirleyin.",
      "Birikim hedefiniz için sabit bir haftalık aktarım tutarı belirleyin.",
    ],

    weeklyMissions: [
      {
        id: 1,
        task: "Bu hafta en yüksek harcama kategorini kontrol et.",
        points: 20,
        completed: false,
      },
      {
        id: 2,
        task: "Bir gereksiz harcamayı azalt veya ertele.",
        points: 15,
        completed: false,
      },
      {
        id: 3,
        task: "Birikim hedefin için küçük bir tutar ayır.",
        points: 25,
        completed: false,
      },
    ],

    warning:
      "Bu çıktı bilgilendirme amaçlıdır. Yatırım, hisse, kripto veya kesin getiri tavsiyesi değildir.",

    agentDecision: getAgentDecision(agentName),

    fallbackMode: true,
  };
}

export function createFallbackMonthlyReport(financialContext) {
  const metrics = extractFinancialMetrics(financialContext);

  return `
### 1. Genel Finansal Özet

AI servisi kullanım kotasına takıldığı için bu rapor demo fallback modu ile oluşturuldu. Mevcut hesaplama motoruna göre toplam gelir ${formatCurrency(
    metrics.totalIncome
  )}, toplam gider ${formatCurrency(
    metrics.totalExpenses
  )} ve kalan para ${formatCurrency(metrics.remainingMoney)} seviyesindedir.

Tasarruf oranı ${formatPercentage(
    metrics.savingRate
  )}, borç ödeme oranı ${formatPercentage(
    metrics.debtRatio
  )} ve finansal sağlık skoru ${
    metrics.financialHealthScore
  }/100 olarak görünmektedir.

### 2. Güçlü Yönler

- Pozitif kalan para finansal esneklik sağlar.
- Borç ödeme oranı kontrol altında tutulmalıdır.
- Finansal sağlık skoru genel bütçe dengesini takip etmek için kullanılabilir.

### 3. Dikkat Edilmesi Gereken Alanlar

- En yüksek harcama kategorisi düzenli olarak kontrol edilmelidir.
- Büyük harcamalar öncesinde finansal simülatör kullanılmalıdır.
- AI servisi kotası dolduğunda fallback rapor kullanılır.

### 4. Birikim Hedefi Değerlendirmesi

Birikim hedefi için kalan para ve tasarruf oranı birlikte değerlendirilmelidir. Pozitif nakit akışı varsa hedefe düzenli aktarım yapılabilir.

### 5. Borç Durumu Değerlendirmesi

Borç ödeme oranı ${formatPercentage(
    metrics.debtRatio
  )} seviyesindedir. Yeni borç almadan önce aylık ödeme yükünün bütçeye etkisi kontrol edilmelidir.

### 6. Bu Ay İçin 3 Net Aksiyon

1. En yüksek harcama kategorisini kontrol et.
2. Bir gereksiz harcamayı azalt veya ertele.
3. Birikim hedefi için küçük ve düzenli bir aktarım planı belirle.

### 7. Kısa Sonuç

Bu rapor hesaplama motoru tarafından güvenli fallback olarak oluşturulmuştur. Bilgilendirme amaçlıdır ve yatırım tavsiyesi değildir.
`.trim();
}