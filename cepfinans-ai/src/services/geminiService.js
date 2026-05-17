const API_BASE_URL = "http://localhost:5000/api";

export async function generateFinancialAdvice(userQuestion, financialContext) {
  const response = await fetch(`${API_BASE_URL}/financial-advice`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      question: userQuestion,
      financialContext,
    }),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.details || result.error || "AI service request failed."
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

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.details || result.error || "Monthly report request failed."
    );
  }

  return result.report;
}