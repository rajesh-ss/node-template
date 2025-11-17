export const ERROR_CODES = {
  // 400 - Bad Request
  VALIDATION_ERROR: {
    code: "VALIDATION_ERROR",
    message: "Invalid input data",
    statusCode: 400,
  },

  // 401 - Unauthorized
  INVALID_CREDENTIALS: {
    code: "INVALID_CREDENTIALS",
    message: "Invalid credentials",
    statusCode: 401,
  },
  TOKEN_EXPIRED: {
    code: "TOKEN_EXPIRED",
    message: "Authentication token has expired",
    statusCode: 401,
  },
  TOKEN_INVALID: {
    code: "TOKEN_INVALID",
    message: "Invalid or malformed authentication token",
    statusCode: 401,
  },
  TOKEN_MISSING: {
    code: "TOKEN_MISSING",
    message: "Authentication token is required",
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

  // 409 - Conflict
  USER_EXIST: {
    code: "USER_EXIST",
    message: "User already exists",
    statusCode: 409,
  },

  // 422 - Unprocessable Entity
  JWT_PAYLOAD_INVALID: {
    code: "JWT_PAYLOAD_INVALID",
    message: "Token payload contains invalid or unexpected fields",
    statusCode: 422,
  },

  // 500 - Server error
  INTERNAL_SERVER_ERROR: {
    code: "INTERNAL_SERVER_ERROR",
    message: "Something went wrong",
    statusCode: 500,
  },

  // 401 - Unauthorized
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
} as const;

export type ErrorCodeKeys = keyof typeof ERROR_CODES;
