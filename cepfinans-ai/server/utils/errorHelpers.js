export function isAIServiceUnavailable(error) {
  const errorMessage = String(error?.message || "");

  return (
    errorMessage.includes("503") ||
    errorMessage.includes("UNAVAILABLE") ||
    errorMessage.includes("high demand") ||
    errorMessage.includes("temporarily unavailable")
  );
}

export function isAIQuotaExceeded(error) {
  const errorMessage = String(error?.message || "");

  return (
    errorMessage.includes("429") ||
    errorMessage.includes("RESOURCE_EXHAUSTED") ||
    errorMessage.includes("Quota exceeded") ||
    errorMessage.includes("quota")
  );
}

export function createAIErrorResponse(error, fallbackMessage) {
  const unavailable = isAIServiceUnavailable(error);
  const quotaExceeded = isAIQuotaExceeded(error);

  if (quotaExceeded) {
    return {
      statusCode: 429,
      body: {
        error:
          "AI kullanım kotası doldu. Demo modunda hesaplama motoru üzerinden yedek cevap gösteriliyor.",
        reason: "AI_QUOTA_EXCEEDED",
        details:
          process.env.NODE_ENV === "production" ? undefined : error?.message,
      },
    };
  }

  return {
    statusCode: unavailable ? 503 : 500,
    body: {
      error: unavailable
        ? "AI servisi şu anda yoğun. Kısa süre içinde tekrar deneyebilirsiniz."
        : fallbackMessage,
      reason: unavailable ? "AI_SERVICE_UNAVAILABLE" : "AI_UNKNOWN_ERROR",
      details:
        process.env.NODE_ENV === "production" ? undefined : error?.message,
    },
  };
}