// src/constants/errorCodes.ts
export const ERROR_CODES = {
  USER_EXIST: {
    code: "USER_EXIST",
    message: "User already exists",
    statusCode: 409,
  },
  USER_NOT_FOUND: {
    code: "USER_NOT_FOUND",
    message: "User not found",
    statusCode: 404,
  },
  INVALID_CREDENTIALS: {
    code: "INVALID_CREDENTIALS",
    message: "Invalid Credentials",
    statusCode: 401,
  },
  VALIDATION_ERROR: {
    code: "VALIDATION_ERROR",
    message: "Invalid input data",
    statusCode: 400,
  },
  INTERNAL_SERVER_ERROR: {
    code: "INTERNAL_SERVER_ERROR",
    message: "Something went wrong",
    statusCode: 500,
  },
} as const;
export type ErrorCodeKeys = keyof typeof ERROR_CODES;
