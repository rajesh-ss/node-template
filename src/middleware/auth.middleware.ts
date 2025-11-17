import type { Request, Response, NextFunction } from "express";
import { JwtUtils } from "../utils/jwt.utils.ts";
import { AppError } from "../utils/appError.utils.ts";

const jwtUtils = new JwtUtils();

export class AuthMiddleware {
  static authenticate(req: Request, res: Response, next: NextFunction) {
    try {
      const token = req.cookies?.accessToken;

      if (token === undefined) {
        throw AppError.fromCode("COOKIE_MISSING");
      }

      let decoded;

      try {
        decoded = jwtUtils.verifyAccessToken(token);
      } catch (err: any) {
        // if the token is expired
        if (err.name === "TokenExpiredError") {
          throw AppError.fromCode("COOKIE_EXPIRED");
        }

        console.log("I have token", token);
        console.log(`err`, err);
        throw AppError.fromCode("COOKIE_INVALID");
      }

      (req as any).user = decoded; // attach user info
      next();
    } catch (error) {
      next(error); // delegate to global error handler
    }
  }

  static authorize(roles: string[]) {
    return (req: Request, _: Response, next: NextFunction) => {
      const user = (req as any).user;
      if (!user || !roles.includes(user.role)) {
        // return res
        //   .status(403)
        //   .json({ message: "Forbidden: insufficient role" });
        return AppError.fromCode("JWT_PAYLOAD_INVALID");
      }
      next();
    };
  }
}
