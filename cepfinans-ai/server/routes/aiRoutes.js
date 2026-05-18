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

const router = express.Router();

router.post(
  "/financial-advice",
  aiLimiter,
  validateFinancialAdviceRequest,
  async (req, res) => {
    try {
      const { question, selectedAgent, financialContext } = req.validatedBody;

      const advice = await generateFinancialAdvice(
        question,
        financialContext,
        selectedAgent
      );

      return res.json({
        data: advice,
      });
    } catch (error) {
      console.error("Financial advice error:", error.message);

      return res.status(500).json({
        error: "Finansal öneri şu anda üretilemedi.",
        details:
          process.env.NODE_ENV === "production"
            ? undefined
            : error.message,
      });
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

      const report = await generateMonthlyFinancialReport(financialContext);

      return res.json({
        report,
      });
    } catch (error) {
      console.error("Monthly report error:", error.message);

      return res.status(500).json({
        error: "Aylık rapor şu anda üretilemedi.",
        details:
          process.env.NODE_ENV === "production"
            ? undefined
            : error.message,
      });
    }
  }
);

export default router;