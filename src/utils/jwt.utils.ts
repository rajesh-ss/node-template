import jwt from "jsonwebtoken";

export interface JwtPayload {
  email: string;
  role: string;
  [key: string]: any;
}

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
}

export class JwtUtils {
  private readonly accessSecret: string;
  private readonly refreshSecret: string;
  private readonly accessExpiresIn: number;
  private readonly refreshExpiresIn: number;

  constructor() {
    this.accessSecret =
      process.env.JWT_ACCESS_SECRET || "my_super_secret_jwt_key";
    this.refreshSecret =
      process.env.JWT_REFRESH_SECRET || "my_refresh_token_secret";
    this.accessExpiresIn = Number(process.env.JWT_EXPIRES_IN) || 15;
    this.refreshExpiresIn = Number(process.env.JWT_REFRESH_EXP) || 1;
  }

  generateTokens(payload: JwtPayload): TokenPair {
    const accessToken = jwt.sign(payload, this.accessSecret, {
      algorithm: "HS256",
      expiresIn: this.accessExpiresIn,
    });

    const refreshToken = jwt.sign(payload, this.refreshSecret, {
      expiresIn: this.refreshExpiresIn,
    });

    return { accessToken, refreshToken };
  }

  verifyAccessToken(token: string): JwtPayload {
    return jwt.verify(token, this.accessSecret, {
      // algorithms: ["HS256"],
    }) as JwtPayload;
  }

  verifyRefreshToken(token: string): JwtPayload {
    return jwt.verify(token, this.refreshSecret) as JwtPayload;
  }

  regenerateAccessToken(refreshToken: string): string {
    const payload = this.verifyRefreshToken(refreshToken);
    const { iat, exp, ...rest } = payload as any;

    return jwt.sign(rest, this.accessSecret, {
      expiresIn: this.accessExpiresIn,
    });
  }
}
