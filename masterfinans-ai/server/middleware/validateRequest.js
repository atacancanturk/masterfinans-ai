import { z } from "zod";

const financialContextSchema = z.object({}).passthrough();

const financialAdviceSchema = z.object({
  question: z
    .string({
      required_error: "question alanı zorunludur.",
      invalid_type_error: "question metin olmalıdır.",
    })
    .trim()
    .min(3, "question en az 3 karakter olmalıdır.")
    .max(500, "question en fazla 500 karakter olabilir."),

  selectedAgent: z.string().trim().max(100).optional(),

  financialContext: financialContextSchema,
});

const monthlyReportSchema = z.object({
  financialContext: financialContextSchema,
});

function validate(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        error: "Geçersiz istek gövdesi.",
        details: result.error.flatten(),
      });
    }

    req.validatedBody = result.data;
    next();
  };
}

export const validateFinancialAdviceRequest = validate(financialAdviceSchema);
export const validateMonthlyReportRequest = validate(monthlyReportSchema);