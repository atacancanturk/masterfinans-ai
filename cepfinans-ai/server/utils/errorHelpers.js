export function isAIServiceUnavailable(error) {
  const errorMessage = String(error?.message || "");

  return (
    errorMessage.includes("503") ||
    errorMessage.includes("UNAVAILABLE") ||
    errorMessage.includes("high demand") ||
    errorMessage.includes("temporarily unavailable")
  );
}

export function createAIErrorResponse(error, fallbackMessage) {
  const unavailable = isAIServiceUnavailable(error);

  return {
    statusCode: unavailable ? 503 : 500,
    body: {
      error: unavailable
        ? "AI servisi şu anda yoğun. Lütfen birkaç saniye sonra tekrar deneyin."
        : fallbackMessage,
      details:
        process.env.NODE_ENV === "production"
          ? undefined
          : error?.message,
    },
  };
}