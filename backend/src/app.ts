import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { json } from "express";
import authRoutes from "./routes/auth.routes";
import todoRoutes from "./routes/todo.routes";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler";

export const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
    credentials: true
  })
);

app.use(cookieParser());
app.use(json());

// Simple health check
app.get("/", (_req, res) => {
  res.json({ message: "IntelliSQR Todo API is running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/todos", todoRoutes);

app.use(notFoundHandler);
app.use(errorHandler);
