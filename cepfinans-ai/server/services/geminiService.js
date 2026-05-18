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

export async function generateFinancialAdvice(
  userQuestion,
  financialContext,
  selectedAgent
) {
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

Görevin:
Kullanıcının finansal context verisini kullanarak kısa, net, profesyonel ve sade bir aylık finans raporu oluşturmak.

Kesin kurallar:
- Sadece verilen Financial Context içindeki verileri kullan.
- Sayı uydurma.
- Verilen metrikleri değiştirme.
- Aşırı övgülü, abartılı veya duygusal ifadeler kullanma.
- "Mükemmel", "harika", "çok parlak", "takdire şayan", "zirvede", "olağanüstü" gibi abartılı ifadeler kullanma.
- Yatırım, hisse, kripto, altın, döviz veya kesin getiri tavsiyesi verme.
- "Paranı şuna yatır", "şunu al", "yatırım yap" gibi yönlendirici ifadeler kullanma.
- Finansal tavsiye verirken güvenli ve genel bütçe yönetimi çerçevesinde kal.
- Kullanıcıyı yargılayan ifadeler kullanma.
- Türkçe yaz.
- Yazım dili sade ve profesyonel olsun.
- Cümleler kısa olsun.
- Her bölüm en fazla 2-3 cümle olsun.
- Madde listeleri kısa olsun.
- Gereksiz giriş ve kapanış cümlesi yazma.
- "Merhaba", "hazırım", "başarılar dilerim" gibi sohbet cümleleri kullanma.

Financial Context:
${JSON.stringify(financialContext, null, 2)}

Rapor formatı:

### 1. Genel Finansal Özet
Toplam gelir, toplam gider, kalan para, tasarruf oranı ve finansal sağlık skorunu kısa şekilde yorumla.

### 2. Güçlü Yönler
En fazla 3 madde yaz. Kullanıcının iyi durumda olduğu alanları belirt.

### 3. Dikkat Edilmesi Gereken Alanlar
En fazla 3 madde yaz. Risk varsa belirt. Risk yoksa mevcut durumun korunması gerektiğini söyle.

### 4. Birikim Hedefi Değerlendirmesi
Birikim hedefinin mevcut bütçeye göre durumunu açıkla. Hedefe ulaşmak için gereken aylık birikim ve mevcut kapasiteyi karşılaştır.

### 5. Borç Durumu Değerlendirmesi
Borç ödeme oranı ve risk seviyesini yorumla. Yeni borç alma konusunda temkinli bir not ekle.

### 6. Bu Ay İçin 3 Net Aksiyon
Tam olarak 3 madde yaz. Her madde uygulanabilir ve sade olsun.

### 7. Kısa Sonuç
En fazla 2 cümle yaz. Genel durumu özetle. Yatırım tavsiyesi olmadığını kısa şekilde belirt.
`;

  const response = await ai.models.generateContent({
    model: GEMINI_MODEL,
    contents: prompt,
  });

  return response.text;
}