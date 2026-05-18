import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";
import aiRoutes from "./routes/aiRoutes.js";
import { generalLimiter } from "./middleware/rateLimiter.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const defaultOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "http://localhost:5175",
];

const allowedOrigins = process.env.CLIENT_ORIGIN
  ? process.env.CLIENT_ORIGIN.split(",").map((origin) => origin.trim())
  : defaultOrigins;

app.use(helmet());

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
  })
);

app.use(express.json({ limit: "1mb" }));
app.use((req, res, next) => {
  const startTime = Date.now();

  res.on("finish", () => {
    const durationMs = Date.now() - startTime;

    console.log(
      `${req.method} ${req.originalUrl} ${res.statusCode} - ${durationMs}ms`
    );
  });

  next();
});
app.use(generalLimiter);

app.get("/", (req, res) => {
  res.json({
    message: "MasterFinans AI backend is running.",
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    service: "MasterFinans AI Backend",
    version: "1.0.0",
    environment: process.env.NODE_ENV || "development",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

app.use("/api", aiRoutes);

app.use((err, req, res, next) => {
  console.error("Unhandled backend error:", err.message);

  if (err.message === "Not allowed by CORS") {
    return res.status(403).json({
      error: "Bu origin backend tarafından kabul edilmiyor.",
    });
  }

  return res.status(500).json({
    error: "Beklenmeyen bir sunucu hatası oluştu.",
  });
});

app.listen(PORT, () => {
  console.log(`MasterFinans AI backend running on http://localhost:${PORT}`);
  console.log(`Allowed origins: ${allowedOrigins.join(", ")}`);
});