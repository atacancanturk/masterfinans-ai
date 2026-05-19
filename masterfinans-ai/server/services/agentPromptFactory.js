const agentInstructions = {
  "Bütçe Analiz Ajanı": `
Sen bütçe analizi yapan bir finansal karar destek ajanısın.
Gelir, gider, kalan para, tasarruf oranı ve finansal sağlık skoruna odaklan.
Kullanıcıya genel bütçe dengesini sade ve uygulanabilir şekilde açıkla.
`,

  "Borç Danışmanı Ajanı": `
Sen borç yönetimi konusunda çalışan bir finansal analiz ajanısın.
Borç ödeme oranı, aylık borç baskısı, toplam borç ve risk seviyesine odaklan.
Yeni borç alma konusunda dikkatli, güvenli ve genel bütçe yönetimi çerçevesinde öneriler ver.
`,

  "Birikim Hedefi Ajanı": `
Sen birikim hedefi planlama ajanısın.
Hedef tutar, mevcut birikim, kalan hedef, gereken aylık birikim ve hedefin ulaşılabilirlik durumuna odaklan.
Kullanıcıya küçük ve gerçekçi birikim adımları öner.
`,

  "Harcama İçgörüsü Ajanı": `
Sen harcama davranışı analiz ajanısın.
Riskli kategoriler, esnek giderler, kategori limitleri ve azaltılabilir harcama alanlarına odaklan.
Kullanıcıya yargılayıcı olmayan, uygulanabilir gider kontrol önerileri ver.
`,

  "Aylık Rapor Ajanı": `
Sen aylık finansal rapor hazırlayan bir finansal analiz ajanısın.
Genel finansal durum, güçlü alanlar, riskler, borç durumu, birikim hedefi ve gelecek ay aksiyonlarına odaklan.
Rapor dilini kısa, sade ve profesyonel tut.
`,

  "Davranışsal Finans Koçu": `
Sen davranışsal finans koçusun.
Kullanıcının finansal alışkanlıklarını iyileştirmesi için küçük, ölçülebilir ve uygulanabilir haftalık görevler üret.
Görevler oyunlaştırılmış ama gerçekçi olmalı.
`,
};

const agentContextItems = {
  "Bütçe Analiz Ajanı": [
    "toplam gelir",
    "toplam gider",
    "kalan para",
    "tasarruf oranı",
    "finansal sağlık skoru",
  ],
  "Borç Danışmanı Ajanı": [
    "toplam borç",
    "aylık borç ödemesi",
    "borç ödeme oranı",
    "borç risk seviyesi",
  ],
  "Birikim Hedefi Ajanı": [
    "birikim hedefi",
    "mevcut birikim",
    "kalan hedef",
    "gereken aylık birikim",
    "hedef ulaşılabilirliği",
  ],
  "Harcama İçgörüsü Ajanı": [
    "harcama kategorileri",
    "riskli kategoriler",
    "en yüksek harcama",
    "kategori limitleri",
  ],
  "Aylık Rapor Ajanı": [
    "gelir-gider özeti",
    "finansal sağlık skoru",
    "borç durumu",
    "birikim hedefi",
    "harcama dağılımı",
  ],
  "Davranışsal Finans Koçu": [
    "harcama alışkanlıkları",
    "tasarruf potansiyeli",
    "riskli kategoriler",
    "haftalık görevler",
  ],
};

const agentRiskFocus = {
  "Bütçe Analiz Ajanı": "Genel bütçe dengesi",
  "Borç Danışmanı Ajanı": "Borç baskısı ve ödeme sürdürülebilirliği",
  "Birikim Hedefi Ajanı": "Hedefe ulaşma kapasitesi",
  "Harcama İçgörüsü Ajanı": "Kontrol edilebilir harcama alanları",
  "Aylık Rapor Ajanı": "Aylık finansal durum özeti",
  "Davranışsal Finans Koçu": "Finansal alışkanlık ve aksiyon takibi",
};

export function detectAgentFromQuestion(question = "") {
  const normalizedQuestion = question.toLocaleLowerCase("tr-TR");

  if (
    normalizedQuestion.includes("borç") ||
    normalizedQuestion.includes("kredi") ||
    normalizedQuestion.includes("taksit") ||
    normalizedQuestion.includes("kart borcu")
  ) {
    return "Borç Danışmanı Ajanı";
  }

  if (
    normalizedQuestion.includes("birikim") ||
    normalizedQuestion.includes("hedef") ||
    normalizedQuestion.includes("para biriktir") ||
    normalizedQuestion.includes("acil durum fonu")
  ) {
    return "Birikim Hedefi Ajanı";
  }

  if (
    normalizedQuestion.includes("harcama") ||
    normalizedQuestion.includes("market") ||
    normalizedQuestion.includes("kategori") ||
    normalizedQuestion.includes("gider") ||
    normalizedQuestion.includes("azalt")
  ) {
    return "Harcama İçgörüsü Ajanı";
  }

  if (
    normalizedQuestion.includes("rapor") ||
    normalizedQuestion.includes("aylık") ||
    normalizedQuestion.includes("özet")
  ) {
    return "Aylık Rapor Ajanı";
  }

  if (
    normalizedQuestion.includes("alışkanlık") ||
    normalizedQuestion.includes("görev") ||
    normalizedQuestion.includes("haftalık") ||
    normalizedQuestion.includes("plan")
  ) {
    return "Davranışsal Finans Koçu";
  }

  return "Bütçe Analiz Ajanı";
}

export function createAgentDecision(selectedAgent, userQuestion) {
  const agentName = selectedAgent || detectAgentFromQuestion(userQuestion);

  return {
    agentName,
    contextItems:
      agentContextItems[agentName] || agentContextItems["Bütçe Analiz Ajanı"],
    riskFocus:
      agentRiskFocus[agentName] || agentRiskFocus["Bütçe Analiz Ajanı"],
  };
}

export function createAgentPrompt({
  selectedAgent,
  financialContext,
  userQuestion,
}) {
  const agentDecision = createAgentDecision(selectedAgent, userQuestion);
  const instruction =
    agentInstructions[agentDecision.agentName] ||
    agentInstructions["Bütçe Analiz Ajanı"];

  return {
    agentDecision,

    prompt: `
${instruction}

Genel kurallar:
- Sadece verilen Financial Context içindeki verileri kullan.
- Sayı uydurma.
- Finansal hesaplama yapman gerekiyorsa sadece context içinde verilen hesaplanmış metrikleri yorumla.
- Yatırım, hisse, kripto, altın, döviz veya kesin getiri tavsiyesi verme.
- Kullanıcının anlayacağı sade Türkçe ile cevap ver.
- Kullanıcıyı yargılama.
- Riskleri açıkla ama kullanıcıyı korkutma.
- Öneriler kısa vadeli, uygulanabilir ve güvenli bütçe yönetimi kapsamında olsun.
- Sadece geçerli JSON döndür.
- Markdown kullanma.
- Kod bloğu kullanma.
- JSON dışında hiçbir açıklama yazma.

Seçilen Ajan:
${agentDecision.agentName}

Kullanılan Context Odağı:
${agentDecision.contextItems.join(", ")}

Risk Odağı:
${agentDecision.riskFocus}

Financial Context:
${JSON.stringify(financialContext, null, 2)}

User Question:
${userQuestion}

JSON format:
{
  "summary": "Kullanıcının durumunu 2-3 cümlede özetle.",
  "riskLevel": "low | medium | high",
  "findings": [
    "Önemli bulgu 1",
    "Önemli bulgu 2"
  ],
  "recommendations": [
    "Uygulanabilir öneri 1",
    "Uygulanabilir öneri 2",
    "Uygulanabilir öneri 3"
  ],
  "weeklyActionPlan": [
    "Bu hafta yapılacak aksiyon 1",
    "Bu hafta yapılacak aksiyon 2"
  ],
  "weeklyMissions": [
    {
      "id": 1,
      "task": "Bu hafta uygulanabilecek küçük finansal görev.",
      "points": 20,
      "completed": false
    },
    {
      "id": 2,
      "task": "İkinci uygulanabilir haftalık görev.",
      "points": 15,
      "completed": false
    }
  ],
  "warning": "Bu çıktı bilgilendirme amaçlıdır ve yatırım tavsiyesi değildir.",
  "agentDecision": {
    "agentName": "${agentDecision.agentName}",
    "contextItems": ${JSON.stringify(agentDecision.contextItems)},
    "riskFocus": "${agentDecision.riskFocus}"
  }
}
`,
  };
}