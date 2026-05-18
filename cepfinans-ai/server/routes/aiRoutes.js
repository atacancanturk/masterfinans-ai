import express from "express";
import {
  generateFinancialAdvice,
  generateMonthlyFinancialReport,
} from "../services/geminiService.js";
import { aiLimiter } from "../middleware/rateLimiter.js";
import {
  validateFinancialAdviceRequest,
  validateMonthlyReportRequest,
} from "../middleware/validateRequest.js";
import {
  isAIQuotaExceeded,
  createAIErrorResponse,
} from "../utils/errorHelpers.js";
import { createFallbackMonthlyReport } from "../utils/fallbackAIResponses.js";

const router = express.Router();

router.post(
  "/financial-advice",
  aiLimiter,
  validateFinancialAdviceRequest,
  async (req, res) => {
    try {
      const { question, selectedAgent, financialContext } = req.validatedBody;

      const aiStartTime = Date.now();

      const advice = await generateFinancialAdvice(
        question,
        financialContext,
        selectedAgent
      );

      console.log(
        `AI financial advice generated in ${Date.now() - aiStartTime}ms`
      );

      return res.json({
        data: advice,
        meta: {
          fallbackMode: false,
          source: "gemini",
        },
      });
    } catch (error) {
      if (isAIQuotaExceeded(error)) {
        console.warn(
          "Financial advice could not be generated because Gemini quota was exceeded."
        );

        return res.status(429).json({
          error:
            "Gemini API kotası dolduğu için şu anda gerçek AI analizi üretilemiyor. Dashboard, finansal simülatör ve hesaplama motoru çalışmaya devam ediyor. Lütfen bir süre sonra tekrar deneyin.",
          reason: "AI_QUOTA_EXCEEDED",
        });
      }

      console.error("Financial advice error:", error.message);

      const errorResponse = createAIErrorResponse(
        error,
        "Finansal öneri şu anda üretilemedi."
      );

      return res.status(errorResponse.statusCode).json(errorResponse.body);
    }
  }
);

router.post(
  "/monthly-report",
  aiLimiter,
  validateMonthlyReportRequest,
  async (req, res) => {
    try {
      const { financialContext } = req.validatedBody;

      const aiStartTime = Date.now();

      const report = await generateMonthlyFinancialReport(financialContext);

      console.log(
        `AI monthly report generated in ${Date.now() - aiStartTime}ms`
      );

      return res.json({
        report,
        meta: {
          fallbackMode: false,
          source: "gemini",
        },
      });
    } catch (error) {
      const { financialContext } = req.validatedBody;

      if (isAIQuotaExceeded(error)) {
        console.warn(
          "Monthly report fallback activated because Gemini quota was exceeded."
        );

        const fallbackReport = createFallbackMonthlyReport(financialContext);

        return res.status(200).json({
          report: fallbackReport,
          meta: {
            fallbackMode: true,
            reason: "AI_QUOTA_EXCEEDED",
            source: "calculation-engine",
          },
        });
      }

      console.error("Monthly report error:", error.message);

      const errorResponse = createAIErrorResponse(
        error,
        "Aylık rapor şu anda üretilemedi."
      );

      return res.status(errorResponse.statusCode).json(errorResponse.body);
    }
  }
);

export default router;