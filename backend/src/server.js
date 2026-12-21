import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDatabase } from "./config/database.js";
import bookRoutes from "./routes/bookRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();
const allowedOrigins = (process.env.CORS_ORIGIN || "http://localhost:4200").split(",");
app.use(cors({ origin: allowedOrigins, methods: ["GET", "POST", "PUT", "DELETE"], allowedHeaders: ["Content-Type"] }));
app.use(express.json({ limit: "1mb" }));
app.get("/api/health", (req, res) => res.json({ status: "ok", service: "book-library-api" }));
app.use("/api/books", bookRoutes);
app.use((req, res) => res.status(404).json({ message: "Route not found." }));
app.use(errorHandler);

const port = Number(process.env.PORT || 5000);
connectDatabase()
  .then(() => app.listen(port, () => console.log(`API listening on http://localhost:${port}`)))
  .catch(error => { console.error("Failed to start:", error.message); process.exit(1); });
