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
import { createAIErrorResponse } from "../utils/errorHelpers.js";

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
      });
    } catch (error) {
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
      });
    } catch (error) {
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