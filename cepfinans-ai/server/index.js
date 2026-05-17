import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import aiRoutes from "./routes/aiRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174", "http://localhost:5175"],
  })
);

app.use(express.json({ limit: "1mb" }));

app.get("/", (req, res) => {
  res.json({
    message: "CepFinans AI backend is running.",
  });
});

app.use("/api", aiRoutes);

app.listen(PORT, () => {
  console.log(`CepFinans AI backend running on http://localhost:${PORT}`);
});