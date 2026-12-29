import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import apiRoutes from "./routes/index.js";

const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));
app.get("/api/v1/health", (_req, res) => res.json({ success: true, message: "QueryLab API is running", timestamp: new Date().toISOString() }));
app.use("/api/v1", apiRoutes);
app.use((_req, res) => res.status(404).json({ success: false, message: "API endpoint not found." }));
app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ success: false, message: "Internal server error." });
});
export default app;
