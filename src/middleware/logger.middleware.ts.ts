import type { Request, Response, NextFunction } from "express";
import pino from "pino";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

export const loggers = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const __filename = fileURLToPath(import.meta.url);
  const __logdirname = path.join(__filename, "../../../logs");
  const pinoLogger = pino(pino.destination(__logdirname + "/app.log"));
  pinoLogger.info(`${req.method} ${req.url}`);
  console.log(`${req.method} ${req.url}`);
  next();
};
