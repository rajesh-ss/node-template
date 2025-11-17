import {
  CompactEncrypt,
  exportJWK,
  importJWK,
  SignJWT,
  generateKeyPair as joseGenerateKeyPair,
  jwtVerify,
} from "jose";
import jwt from "jsonwebtoken";
import { envVar } from "../config/env.config.ts";
import { AppError } from "./appError.utils.ts";
import { ERROR_CODES } from "../constants/errorCodes.constants.ts";

export type JwtPayload = {
  sub: string; // user id or subject
  email?: string;
  role?: string;
  jti?: string;
  [k: string]: any;
};

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
}

export class JwtUtils {
  private readonly accessSecret: string;
  private readonly refreshSecret: string;
  // private readonly accessExpSeconds: number;
  // private readonly refreshExpSeconds: number;

  // server private keys for signing
  private signPrivateKeyJwk: any;
  private signPublicKeyJwk: any;

  // optional encryption key pair (we'll use the server's public key to encrypt? Typically you encrypt to recipient's public key)
  // For simplicity we'll encrypt with a symmetric key (AES-GCM) derived and then use Direct encryption.
  private encKey: CryptoKey | null = null; // jose CryptoKey
  // config
  private accessExpSeconds: number;
  private refreshExpSeconds: number;
  private issuer: string;
  private audience: string;

  constructor() {
    this.accessSecret = envVar.JWT_ACCESS_SECRET || "my_super_secret_jwt_key";
    this.refreshSecret = envVar.JWT_REFRESH_SECRET || "my_refresh_token_secret";
    this.accessExpSeconds = Number(envVar.JWT_EXPIRES_IN) || 15;
    this.refreshExpSeconds = Number(envVar.JWT_REFRESH_EXP) || 1;
    this.issuer = envVar.JWT_ISSUER || "your-issuer";
    this.audience = envVar.JWT_AUDIENCE || "your-audience";
  }

  // Generate keys on startup (for production, load from vault / env)
  async init() {
    // generate an EC key pair for signing (ES256)
    const { publicKey, privateKey } = await joseGenerateKeyPair("ES256", {
      extractable: true,
    });
    this.signPrivateKeyJwk = await exportJWK(privateKey);
    this.signPublicKeyJwk = await exportJWK(publicKey);

    // optionally create a symmetric encryption key for JWE direct encryption (alg: dir, enc: A256GCM)
    // For many cases you can skip JWE. If using JWE, store enc key in secret manager.
    this.encKey = await crypto.subtle.generateKey(
      { name: "AES-GCM", length: 256 },
      true,
      ["encrypt", "decrypt"]
    );
  }

  makeKid(jwk: any) {
    // simple deterministic kid: use x + y or thumbprint in real world
    return (
      jwk.kid ||
      (jwk.x ? Buffer.from(jwk.x).toString("base64url") : Date.now().toString())
    );
  }

  // Create signed (JWS) token
  async signToken(
    payload: JwtPayload,
    expiresInSeconds = this.accessExpSeconds
  ) {
    // if (!this.signPrivateKeyJwk) throw new Error("Sign keys not ready");
    if (!this.signPrivateKeyJwk) throw AppError.fromCode("SIGN_KEYS_NOT_READY");

    const pk = await importJWK(this.signPrivateKeyJwk, "ES256");

    const iat = Math.floor(Date.now() / 1000);
    const exp = iat + expiresInSeconds;

    const token = await new SignJWT({ ...payload })
      .setProtectedHeader({
        alg: "ES256",
        kid: this.makeKid(this.signPublicKeyJwk),
      })
      .setIssuedAt(iat)
      .setExpirationTime(exp)
      .setIssuer(this.issuer)
      .setAudience(this.audience)
      .sign(pk);

    return token;
  }

  // Optionally encrypt (JWE) the signed token. Here we demonstrate direct encryption (alg=dir, enc=A256GCM).
  async encryptToken(signedJwt: string) {
    if (!this.encKey) throw AppError.fromCode("ENCRYPTION_FAILED");
    const enc = new CompactEncrypt(Buffer.from(signedJwt)).setProtectedHeader({
      alg: "dir",
      enc: "A256GCM",
    });

    // jose requires WebCrypto CryptoKey -> use jose's wrapper import
    const jwk = await exportJWK(this.encKey as CryptoKey);
    // import back as key usable by jose:
    const key = await importJWK(jwk, "A256GCM");

    const jwe = await enc.encrypt(key);
    return jwe;
  }

  async generateTokens(
    payload: JwtPayload & { sub: string }
  ): Promise<TokenPair> {
    // access token: sign payload (optionally encrypt)
    const basePayload = {
      ...payload,
    };
    const access = await this.signToken(basePayload, this.accessExpSeconds);

    // Refresh token — must be unique (use jti)
    const jti = crypto.getRandomValues(new Uint8Array(16)).join("-");
    const refreshPayload: JwtPayload = {
      sub: payload.sub,
      jti,
      type: "refresh",
    };

    // set longer expiry for refresh
    const refreshToken = await this.signToken(
      refreshPayload,
      this.refreshExpSeconds
    );

    return { accessToken: access, refreshToken: refreshToken };
  }

  // Verify access token
  async verifyAccessToken(token: string) {
    // If you encrypted with JWE, decrypt first — this example assumes signed (JWS)
    try {
      const pub = await importJWK(this.signPublicKeyJwk, "ES256");
      const { payload } = await jwtVerify(token, pub, {
        issuer: this.issuer,
        audience: this.audience,
      });

      return payload as any;
    } catch (err: any) {
      console.log("err", err);
      if (err.code === "ERR_JWT_EXPIRED") {
        throw AppError.fromCode("TOKEN_EXPIRED");
      }

      throw new AppError(
        ERROR_CODES.COOKIE_INVALID.message,
        err?.message || "some thing went wrong",
        "500"
      );
    }
  }

  verifyRefreshToken(token: string): JwtPayload {
    return jwt.verify(token, this.refreshSecret) as JwtPayload;
  }

  regenerateAccessToken(refreshToken: string): string {
    const payload = this.verifyRefreshToken(refreshToken);
    const { iat, exp, ...rest } = payload as any;

    return jwt.sign(rest, this.accessSecret, {
      expiresIn: this.accessExpSeconds,
    });
  }
}
