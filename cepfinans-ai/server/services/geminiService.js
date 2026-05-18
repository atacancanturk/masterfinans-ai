import { GoogleGenAI } from "@google/genai";

const GEMINI_MODEL = "gemini-2.5-flash";
const AI_TIMEOUT_MS = Number(process.env.AI_TIMEOUT_MS || 25000);

function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is missing in server .env file.");
  }

  return new GoogleGenAI({
    apiKey,
  });
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function withTimeout(promise, timeoutMs = AI_TIMEOUT_MS) {
  return Promise.race([
    promise,
    new Promise((_, reject) => {
      setTimeout(() => {
        reject(new Error(`AI request timed out after ${timeoutMs}ms`));
      }, timeoutMs);
    }),
  ]);
}

function isRetryableAIError(error) {
  const message = String(error?.message || "");

  return (
    message.includes("503") ||
    message.includes("UNAVAILABLE") ||
    message.includes("high demand") ||
    message.includes("temporarily unavailable") ||
    message.includes("AI request timed out")
  );
}

async function generateContentWithRetry(ai, requestConfig, options = {}) {
  const maxRetries = options.maxRetries ?? 2;
  const retryDelayMs = options.retryDelayMs ?? 1500;

  let lastError;

  for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
    try {
      return await withTimeout(ai.models.generateContent(requestConfig));
    } catch (error) {
      lastError = error;

      if (!isRetryableAIError(error) || attempt === maxRetries) {
        throw error;
      }

      console.log(
        `AI request failed. Retrying ${attempt + 1}/${maxRetries} in ${retryDelayMs}ms...`
      );

      await sleep(retryDelayMs);
    }
  }

  throw lastError;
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
      "AI cevabı yapılandırılmış formatta alınamadı, ancak sistem güvenli bir yedek cevap oluşturdu.",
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
  const activeAgent = selectedAgent || "Bütçe Analiz Ajanı";

  const prompt = `
Sen CepFinans AI adlı sorumlu bir kişisel finans asistanısın.

Aktif Ajan:
${activeAgent}

Görevin:
- Kullanıcının finansal metriklerini analiz etmek.
- Sadece verilen finansal context içindeki sayıları kullanmak.
- Sayı uydurmamak.
- Yatırım, hisse, kripto veya kesin getiri tavsiyesi vermemek.
- Kullanıcıyı yargılamadan, sade ve uygulanabilir öneriler sunmak.
- Türkçe cevap vermek.

Ajan odakları:
- Bütçe Analiz Ajanı: gelir, gider, kalan para, tasarruf oranı.
- Borç Danışmanı Ajanı: borç ödeme oranı, aylık borç baskısı, risk seviyesi.
- Birikim Hedefi Ajanı: hedef tutar, mevcut birikim, kalan hedef, gereken aylık birikim.
- Harcama İçgörüsü Ajanı: riskli kategoriler, esnek giderler, kategori limitleri.
- Davranışsal Finans Koçu: küçük, uygulanabilir haftalık görevler.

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

  const response = await generateContentWithRetry(
    ai,
    {
      model: GEMINI_MODEL,
      contents: prompt,
    },
    {
      maxRetries: 1,
      retryDelayMs: 1200,
    }
  );

  const responseText = response.text;
  const cleanedText = cleanJsonResponse(responseText);

  try {
    return JSON.parse(cleanedText);
  } catch (error) {
    console.error("AI JSON parse error:", error.message);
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

  const response = await generateContentWithRetry(
    ai,
    {
      model: GEMINI_MODEL,
      contents: prompt,
    },
    {
      maxRetries: 2,
      retryDelayMs: 1500,
    }
  );

  return response.text;
}