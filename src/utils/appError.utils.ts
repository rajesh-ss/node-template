import {
  ERROR_CODES,
  type ErrorCodeKeys,
} from "../constants/errorCodes.constants.ts";

// utils/AppError.ts
export class AppError extends Error {
  public readonly statusCode: number;
  public readonly errorCode: string;
  public readonly isOperational: boolean;

  constructor(
    message: string,
    statusCode: number,
    errorCode: string,
    isOperational = true
  ) {
    super(message);
    Object.setPrototypeOf(this, new.target.prototype);

    this.statusCode = statusCode;
    this.errorCode = errorCode;
    this.isOperational = isOperational;

    Error.captureStackTrace(this);
  }

  static fromCode(code: ErrorCodeKeys, overrideMessage?: string) {
    const { message, statusCode } = ERROR_CODES[code];
    return new AppError(overrideMessage || message, statusCode, code);
  }
}
