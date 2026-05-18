const allowedRiskLevels = ["low", "medium", "high"];

function normalizeText(value, fallback) {
  if (typeof value === "string" && value.trim().length > 0) {
    return value.trim();
  }

  return fallback;
}

function normalizeArray(value, fallback = []) {
  if (!Array.isArray(value)) {
    return fallback;
  }

  return value
    .filter((item) => typeof item === "string" && item.trim().length > 0)
    .map((item) => item.trim());
}

function normalizeWeeklyMissions(value) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((mission, index) => ({
      id: mission?.id || index + 1,
      task:
        typeof mission?.task === "string" && mission.task.trim().length > 0
          ? mission.task.trim()
          : "Bu hafta bir finansal alışkanlığını gözden geçir.",
      points: Number.isFinite(Number(mission?.points))
        ? Number(mission.points)
        : 10,
      completed: Boolean(mission?.completed),
    }))
    .filter((mission) => mission.task.length > 0);
}

export function normalizeAIResponse(parsedResponse) {
  const riskLevel = allowedRiskLevels.includes(parsedResponse?.riskLevel)
    ? parsedResponse.riskLevel
    : "medium";

  return {
    summary: normalizeText(
      parsedResponse?.summary,
      "Finansal durum özeti şu anda oluşturulamadı."
    ),

    riskLevel,

    findings: normalizeArray(parsedResponse?.findings, [
      "Finansal metrikler dashboard üzerinde hesaplanmıştır.",
    ]),

    recommendations: normalizeArray(parsedResponse?.recommendations, [
      "Gelir, gider, borç ödeme oranı ve birikim hedefinizi birlikte değerlendirin.",
    ]),

    weeklyActionPlan: normalizeArray(parsedResponse?.weeklyActionPlan, [
      "Bu hafta harcama kategorilerinizi gözden geçirin.",
    ]),

    weeklyMissions: normalizeWeeklyMissions(parsedResponse?.weeklyMissions),

    warning: normalizeText(
      parsedResponse?.warning,
      "Bu çıktı bilgilendirme amaçlıdır ve yatırım tavsiyesi değildir."
    ),

    agentDecision: parsedResponse?.agentDecision || null,
  };
}

export function createFallbackAIResponse(rawText) {
  return normalizeAIResponse({
    summary:
      "AI cevabı beklenen formatta alınamadı. Sistem güvenli bir yedek cevap oluşturdu.",
    riskLevel: "medium",
    findings: [
      rawText ||
        "AI cevabı beklenen formatta alınamadı. Finansal metrikler dashboard üzerinden incelenebilir.",
    ],
    recommendations: [
      "Gelir, gider, borç ödeme oranı ve birikim hedefinizi birlikte değerlendirin.",
      "Bu ayki en yüksek harcama kategorinizi kontrol edin.",
      "Büyük harcama kararlarından önce finansal simülatörü kullanın.",
    ],
    weeklyActionPlan: [
      "Bu hafta harcama kategorilerinizi gözden geçirin.",
      "Esnek harcamalarınızdan azaltılabilecek bir alan belirleyin.",
    ],
    weeklyMissions: [
      {
        id: 1,
        task: "Bu hafta bir harcama kategorisini detaylıca kontrol et.",
        points: 10,
        completed: false,
      },
    ],
    warning:
      "Bu çıktı bilgilendirme amaçlıdır ve yatırım tavsiyesi değildir.",
  });
}