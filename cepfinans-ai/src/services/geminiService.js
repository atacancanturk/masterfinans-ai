import { GoogleGenAI } from "@google/genai";

export async function generateFinancialAdvice(userQuestion, financialContext) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("Gemini API key is missing. Please check your .env file.");
  }

  const ai = new GoogleGenAI({
    apiKey,
  });

  const prompt = `
You are CepFinans AI, a responsible personal finance assistant.

Your role:
- Analyze the user's financial metrics.
- Give practical and simple recommendations.
- Use only the provided financial context.
- Do not invent numbers.
- Do not provide investment, stock, crypto, or guaranteed return advice.
- Do not encourage risky financial decisions.
- Keep the answer clear, friendly, and actionable.
- Answer in Turkish.

Financial Context:
${JSON.stringify(financialContext, null, 2)}

User Question:
${userQuestion}

Response format:
1. Kısa genel değerlendirme
2. En önemli 2-3 bulgu
3. Uygulanabilir 3 öneri
4. Kısa uyarı veya dikkat noktası
`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

  return response.text;
}

export async function generateMonthlyFinancialReport(financialContext) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("Gemini API key is missing. Please check your .env file.");
  }

  const ai = new GoogleGenAI({
    apiKey,
  });

  const prompt = `
You are CepFinans AI, a responsible personal finance report assistant.

Create a clear monthly financial report using only the financial context below.

Important rules:
- Use only the provided financial context.
- Do not invent numbers.
- Do not provide investment, stock, crypto, or guaranteed return advice.
- Keep the report practical and easy to understand.
- Answer in Turkish.
- Use a professional but friendly tone.

Financial Context:
${JSON.stringify(financialContext, null, 2)}

Report format:
1. Genel Finansal Özet
2. Güçlü Yönler
3. Dikkat Edilmesi Gereken Alanlar
4. Birikim Hedefi Değerlendirmesi
5. Borç Durumu Değerlendirmesi
6. Bu Ay İçin 3 Net Aksiyon
7. Kısa Sonuç
`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

  return response.text;
}