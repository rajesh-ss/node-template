import type { Request, Response, NextFunction } from "express";
import { JwtUtils } from "../utils/jwt.utils";

const jwtUtils = new JwtUtils();

export class AuthMiddleware {
  static authenticate(req: Request, res: Response, next: NextFunction) {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      const token = authHeader.split(" ")[1];

      if (token === undefined) {
        throw new Error("Invalid Token");
      }
      const decoded = jwtUtils.verifyAccessToken(token);
      (req as any).user = decoded; // attach user info
      next();
    } catch (error) {
      return res.status(401).json({ message: "Invalid or expired token" });
    }
  }

  static authorize(roles: string[]) {
    return (req: Request, res: Response, next: NextFunction) => {
      const user = (req as any).user;
      if (!user || !roles.includes(user.role)) {
        return res
          .status(403)
          .json({ message: "Forbidden: insufficient role" });
      }
      next();
    };
  }
}
