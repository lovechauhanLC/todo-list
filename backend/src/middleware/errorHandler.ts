import { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/ApiError";
import { LogModel } from "../models/Log";

export const notFoundHandler = (_req: Request, res: Response, _next: NextFunction) => {
  res.status(404).json({ message: "Route not found" });
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const errorHandler = async (
  err: Error | ApiError,
  req: Request,
  res: Response,
  _next: NextFunction
) => {
  const statusCode = err instanceof ApiError ? err.statusCode : 500;
  const message =
    err instanceof ApiError ? err.message : "Something went wrong, please try again";

  try {
    await LogModel.create({
      level: "error",
      message: err.message,
      stack: err.stack,
      method: req.method,
      route: req.originalUrl,
      statusCode
    });
  } catch (loggingError) {
    // last resort logging
    console.error("Failed to write log", loggingError);
  }

  if (process.env.NODE_ENV !== "production") {
    console.error(err);
  }

  res.status(statusCode).json({ message });
};
