import { GoogleGenAI } from "@google/genai";

const GEMINI_MODEL = "gemini-2.5-flash";

function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is missing in server .env file.");
  }

  return new GoogleGenAI({
    apiKey,
  });
}

function cleanJsonResponse(responseText) {
  return responseText
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();
}

function createFallbackAIResponse(rawText) {
  return {
    summary:
      "AI cevabı yapılandırılmış formatta alınamadı, ancak aşağıdaki metin Gemini tarafından üretildi.",
    riskLevel: "medium",
    findings: [rawText],
    recommendations: [
      "Finansal sağlık skorunuzu, borç ödeme oranınızı ve birikim hedefinizi birlikte değerlendirin.",
    ],
    weeklyActionPlan: [
      "Bu hafta gider kategorilerinizi gözden geçirin.",
      "Esnek harcamalarınızı azaltabileceğiniz bir alan belirleyin.",
    ],
    warning:
      "Bu çıktı bilgilendirme amaçlıdır ve yatırım tavsiyesi değildir.",
  };
}

export async function generateFinancialAdvice(userQuestion, financialContext) {
  const ai = getGeminiClient();

  const prompt = `
Sen CepFinans AI adlı sorumlu bir kişisel finans asistanısın.

Görevin:
- Kullanıcının finansal metriklerini analiz etmek.
- Sadece verilen finansal context içindeki sayıları kullanmak.
- Sayı uydurmamak.
- Yatırım, hisse, kripto veya kesin getiri tavsiyesi vermemek.
- Kullanıcıyı yargılamadan, sade ve uygulanabilir öneriler sunmak.
- Türkçe cevap vermek.

ÇOK ÖNEMLİ:
Sadece geçerli JSON döndür.
Markdown kullanma.
Kod bloğu kullanma.
JSON dışında hiçbir açıklama yazma.

Financial Context:
${JSON.stringify(financialContext, null, 2)}

User Question:
${userQuestion}

Cevabı kesinlikle şu JSON formatında döndür:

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
  "warning": "Kısa dikkat notu. Yatırım tavsiyesi olmadığını belirt."
}
`;

  const response = await ai.models.generateContent({
    model: GEMINI_MODEL,
    contents: prompt,
  });

  const responseText = response.text;
  const cleanedText = cleanJsonResponse(responseText);

  try {
    return JSON.parse(cleanedText);
  } catch (error) {
    console.error("AI JSON parse error:", error);
    return createFallbackAIResponse(responseText);
  }
}

export async function generateMonthlyFinancialReport(financialContext) {
  const ai = getGeminiClient();

  const prompt = `
Sen CepFinans AI adlı sorumlu bir kişisel finans rapor asistanısın.

Aşağıdaki finansal context'i kullanarak net ve anlaşılır bir aylık finans raporu oluştur.

Kurallar:
- Sadece verilen finansal context içindeki bilgileri kullan.
- Sayı uydurma.
- Yatırım, hisse, kripto veya kesin getiri tavsiyesi verme.
- Raporu pratik ve kolay anlaşılır tut.
- Türkçe cevap ver.
- Profesyonel ama samimi bir ton kullan.

Financial Context:
${JSON.stringify(financialContext, null, 2)}

Rapor formatı:
1. Genel Finansal Özet
2. Güçlü Yönler
3. Dikkat Edilmesi Gereken Alanlar
4. Birikim Hedefi Değerlendirmesi
5. Borç Durumu Değerlendirmesi
6. Bu Ay İçin 3 Net Aksiyon
7. Kısa Sonuç
`;

  const response = await ai.models.generateContent({
    model: GEMINI_MODEL,
    contents: prompt,
  });

  return response.text;
}