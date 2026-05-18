import { GoogleGenAI } from "@google/genai";
import {
  normalizeAIResponse,
  createFallbackAIResponse,
} from "../utils/aiResponseNormalizer.js";
import { createAgentPrompt } from "./agentPromptFactory.js";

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
  let timeoutId;

  const timeoutPromise = new Promise((_, reject) => {
    timeoutId = setTimeout(() => {
      reject(new Error(`AI request timed out after ${timeoutMs}ms`));
    }, timeoutMs);
  });

  return Promise.race([promise, timeoutPromise]).finally(() => {
    clearTimeout(timeoutId);
  });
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

function getGeminiResponseText(response) {
  if (!response) {
    return "";
  }

  if (typeof response.text === "function") {
    return response.text();
  }

  if (typeof response.text === "string") {
    return response.text;
  }

  return "";
}

function cleanJsonResponse(responseText = "") {
  const text = String(responseText)
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  const firstCurlyIndex = text.indexOf("{");
  const lastCurlyIndex = text.lastIndexOf("}");

  if (firstCurlyIndex !== -1 && lastCurlyIndex !== -1) {
    return text.slice(firstCurlyIndex, lastCurlyIndex + 1);
  }

  return text;
}

export async function generateFinancialAdvice(
  userQuestion,
  financialContext,
  selectedAgent
) {
  const ai = getGeminiClient();

  const { prompt, agentDecision } = createAgentPrompt({
    selectedAgent,
    financialContext,
    userQuestion,
  });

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

  const responseText = getGeminiResponseText(response);
  const cleanedText = cleanJsonResponse(responseText);

  if (!cleanedText) {
    const fallbackResponse = createFallbackAIResponse(
      "AI cevabı boş döndü. Lütfen birkaç saniye sonra tekrar deneyin."
    );

    return {
      ...fallbackResponse,
      agentDecision,
    };
  }

  try {
    const parsedResponse = JSON.parse(cleanedText);
    const normalizedResponse = normalizeAIResponse(parsedResponse);

    return {
      ...normalizedResponse,
      agentDecision: normalizedResponse.agentDecision || agentDecision,
    };
  } catch (error) {
    console.error("AI JSON parse error:", error.message);

    const fallbackResponse = createFallbackAIResponse(responseText);

    return {
      ...fallbackResponse,
      agentDecision,
    };
  }
}

export async function generateMonthlyFinancialReport(financialContext) {
  const ai = getGeminiClient();

  const prompt = `
Sen MasterFinans AI adlı sorumlu bir kişisel finans rapor asistanısın.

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
- Sadece düz metin/Markdown rapor döndür.
- JSON döndürme.
- Kod bloğu kullanma.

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

  const responseText = getGeminiResponseText(response);

  if (!responseText) {
    throw new Error("AI monthly report response is empty.");
  }

  return responseText.trim();
}