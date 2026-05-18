const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

async function parseJsonResponse(response) {
    try {
        return await response.json();
    } catch (error) {
        console.error("Response JSON parse error:", error);
        return {};
    }
}

export async function generateFinancialAdvice(payload) {
    const { question, selectedAgent, financialContext } = payload;

    const response = await fetch(`${API_BASE_URL}/financial-advice`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            question,
            selectedAgent,
            financialContext,
        }),
    });

    const result = await parseJsonResponse(response);

    if (!response.ok) {
        throw new Error(
            result.error ||
                "AI servisine şu anda ulaşılamıyor. Lütfen biraz sonra tekrar deneyin."
        );
    }

    return result.data;
}

export async function generateMonthlyFinancialReport(financialContext) {
    const response = await fetch(`${API_BASE_URL}/monthly-report`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            financialContext,
        }),
    });

    const result = await parseJsonResponse(response);

    if (!response.ok) {
        throw new Error(
            result.error ||
                "Aylık rapor şu anda oluşturulamadı. Lütfen biraz sonra tekrar deneyin."
        );
    }

    return result.report;
}