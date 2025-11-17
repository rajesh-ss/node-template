export const ERROR_CODES = {
  // 400 - Bad Request
  BAD_REQUEST: {
    code: "BAD_REQUEST",
    message: "Bad request",
    statusCode: 400,
  },
  VALIDATION_ERROR: {
    code: "VALIDATION_ERROR",
    message: "Invalid input data",
    statusCode: 400,
  },
  JWT_PAYLOAD_INVALID: {
    code: "JWT_PAYLOAD_INVALID",
    message: "Token payload contains invalid or unexpected fields",
    statusCode: 400,
  },

  // 401 - Unauthorized
  UNAUTHORIZED: {
    code: "UNAUTHORIZED",
    message: "You are not authenticated",
    statusCode: 401,
  },
  INVALID_CREDENTIALS: {
    code: "INVALID_CREDENTIALS",
    message: "Invalid credentials",
    statusCode: 401,
  },

  TOKEN_MISSING: {
    code: "TOKEN_MISSING",
    message: "Authentication token is required",
    statusCode: 401,
  },
  TOKEN_INVALID: {
    code: "TOKEN_INVALID",
    message: "Invalid or malformed token",
    statusCode: 401,
  },
  TOKEN_EXPIRED: {
    code: "TOKEN_EXPIRED",
    message: "Authentication token has expired",
    statusCode: 401,
  },

  REFRESH_TOKEN_INVALID: {
    code: "REFRESH_TOKEN_INVALID",
    message: "Refresh token is invalid",
    statusCode: 401,
  },
  REFRESH_TOKEN_EXPIRED: {
    code: "REFRESH_TOKEN_EXPIRED",
    message: "Refresh token has expired",
    statusCode: 401,
  },

  COOKIE_MISSING: {
    code: "COOKIE_MISSING",
    message: "Authentication cookie is missing",
    statusCode: 401,
  },
  COOKIE_INVALID: {
    code: "COOKIE_INVALID",
    message: "Authentication cookie is invalid",
    statusCode: 401,
  },
  COOKIE_EXPIRED: {
    code: "COOKIE_EXPIRED",
    message: "Authentication cookie has expired",
    statusCode: 401,
  },

  // 403 - Forbidden
  ACCESS_FORBIDDEN: {
    code: "ACCESS_FORBIDDEN",
    message: "You are not allowed to perform this action",
    statusCode: 403,
  },
  ROLE_FORBIDDEN: {
    code: "ROLE_FORBIDDEN",
    message: "Insufficient role permissions",
    statusCode: 403,
  },

  // 404 - Not Found
  USER_NOT_FOUND: {
    code: "USER_NOT_FOUND",
    message: "User not found",
    statusCode: 404,
  },
  RESOURCE_NOT_FOUND: {
    code: "RESOURCE_NOT_FOUND",
    message: "Requested resource does not exist",
    statusCode: 404,
  },

  // 409 - Conflict
  USER_EXIST: {
    code: "USER_EXIST",
    message: "User already exists",
    statusCode: 409,
  },
  CONFLICT: {
    code: "CONFLICT",
    message: "Conflict occurred",
    statusCode: 409,
  },

  // 422 — Unprocessable Entity
  UNPROCESSABLE_ENTITY: {
    code: "UNPROCESSABLE_ENTITY",
    message: "Unable to process request",
    statusCode: 422,
  },

  // 429 - Too Many Requests
  RATE_LIMIT_EXCEEDED: {
    code: "RATE_LIMIT_EXCEEDED",
    message: "Too many requests, please try again later",
    statusCode: 429,
  },

  // 500 - Internal Server Error
  INTERNAL_SERVER_ERROR: {
    code: "INTERNAL_SERVER_ERROR",
    message: "Something went wrong",
    statusCode: 500,
  },
  DB_ERROR: {
    code: "DB_ERROR",
    message: "Database operation failed",
    statusCode: 500,
  },
  JWT_GENERATION_FAILED: {
    code: "JWT_GENERATION_FAILED",
    message: "Failed to generate token",
    statusCode: 500,
  },
  JWT_VERIFICATION_FAILED: {
    code: "JWT_VERIFICATION_FAILED",
    message: "Failed to verify token",
    statusCode: 500,
  },
  ENCRYPTION_FAILED: {
    code: "ENCRYPTION_FAILED",
    message: "Failed to encrypt data",
    statusCode: 500,
  },
  DECRYPTION_FAILED: {
    code: "DECRYPTION_FAILED",
    message: "Failed to decrypt data",
    statusCode: 500,
  },
  SIGN_KEYS_NOT_READY: {
    code: "SIGN_KEYS_NOT_READY",
    message: "JWT signing keys are not initialized",
    statusCode: 500,
  },
} as const;

export type ErrorCodeKeys = keyof typeof ERROR_CODES;
