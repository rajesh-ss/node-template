// middleware/errorHandler.ts
import type { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/appError.utils.ts";

export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      status: false,
      message: err.message,
      error_code: err.statusCode,
      error_message: err.errorCode,
    });
  }

  // Unknown / unexpected error
  console.error("Unexpected Error:", err);
  return res.status(500).json({
    status: false,
    message: "Something went wrong",
    error_code: 500,
    error_message: "INTERNAL_SERVER_ERROR",
  });
};
