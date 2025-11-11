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
  // Convert the module's import.meta.url to a file path
  // console.log("loggers");
  // console.log("env", process.env.NODE_ENV);

  const __filename = fileURLToPath(import.meta.url);
  const __logdirname = path.join(__filename, "../../../logs");
  // console.log(__logdirname);
  // const __dirname = path.dirname(__filename);
  // const __dirname = path.dirname("@logs");

  // console.log(__dirname);
  const pinoLogger = pino(pino.destination(__logdirname + "/app.log"));
  pinoLogger.info(`${req.method} ${req.url}`);
  console.log(`${req.method} ${req.url}`);
  next();
};
