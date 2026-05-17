import express from "express";
import {
  generateFinancialAdvice,
  generateMonthlyFinancialReport,
} from "../services/geminiService.js";

const router = express.Router();

router.post("/financial-advice", async (req, res) => {
  try {
    const { question, financialContext } = req.body;

    if (!question || !financialContext) {
      return res.status(400).json({
        error: "question and financialContext are required.",
      });
    }

    const advice = await generateFinancialAdvice(question, financialContext);

    return res.json({
      data: advice,
    });
  } catch (error) {
    console.error("Financial advice error:", error);

    return res.status(500).json({
      error: "Financial advice could not be generated.",
      details: error.message,
    });
  }
});

router.post("/monthly-report", async (req, res) => {
  try {
    const { financialContext } = req.body;

    if (!financialContext) {
      return res.status(400).json({
        error: "financialContext is required.",
      });
    }

    const report = await generateMonthlyFinancialReport(financialContext);

    return res.json({
      report,
    });
  } catch (error) {
    console.error("Monthly report error:", error);

    return res.status(500).json({
      error: "Monthly report could not be generated.",
      details: error.message,
    });
  }
});

export default router;