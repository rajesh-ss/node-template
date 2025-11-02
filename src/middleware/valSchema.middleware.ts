import type { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/appError.utils.ts";
import { ZodObject, type ZodRawShape, ZodError } from "zod";

const formatZodError = (error: ZodError) => {
  return error.issues.map((issue) => {
    const fieldPath = issue.path.join(".");

    const cc = fieldPath.includes("body")
      ? fieldPath.replaceAll("body.", "")
      : fieldPath;
    return `${cc ? `${cc}: ` : ""}${issue.message}`;
  });
};

export const validateRequest =
  (schema: ZodObject<ZodRawShape>) =>
  async (req: Request, _res: Response, next: NextFunction) => {
    try {
      await schema.parseAsync({
        body: req.body,
        params: req.params,
        query: req.query,
      });
      return next(); // ✅ All good, move on to controller
    } catch (error: any) {
      //   console.log(`Error`, error);
      const zodErrors = formatZodError(error)?.join(",");
      const message =
        zodErrors && zodErrors?.length > 0 ? zodErrors : "Invalid request data";
      next(new AppError(message, 400, "VALIDATION_ERROR"));
    }
  };
