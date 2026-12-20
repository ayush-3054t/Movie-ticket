import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import router from "./routes";
import { globalErrorHandler } from "./middleware/error.middleware";

dotenv.config();

const app = express();

const allowedOrigins = new Set(
  ["http://localhost:5173", ...(process.env.FRONTEND_URL ?? "").split(",")]
    .map((origin) => origin.trim())
    .filter(Boolean)
);

app.use(
  cors({
    credentials: true,
    origin(origin, callback) {
      if (!origin || allowedOrigins.has(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error("Origin is not allowed by CORS"));
    },
  })
);
app.use(cookieParser());
app.use(express.json());

app.use('/api/v1/',router)


// Global error handler (MUST be after all routes)
app.use(globalErrorHandler)

app.get("/", (_, res) => {
  res.json({
    message: "Welcome to BookMyScreen API",
  });
});

export default app;
