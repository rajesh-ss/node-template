import bcrypt from "bcryptjs";
import { UserModel } from "../models/user.model.ts";

import { jwtUtil } from "../utils/jwt.instance.utils.ts";
import { RoleNames, Roles } from "../constants/role.constants.ts";
import { AppError } from "../utils/appError.utils.ts";
import { v4 as uuidv4 } from "uuid";

export class AuthService {
  async login(email: string, password: string) {
    const user = await UserModel.findOne({ email });

    if (!user) {
      throw AppError.fromCode("INVALID_CREDENTIALS");
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw AppError.fromCode("INVALID_CREDENTIALS");
    }

    const JWTpayload = {
      // userId: user.userId,
      email: user.email,
      role: RoleNames[user.role as Roles],
      jti: uuidv4(),
      sub: user.userId,
    };
    const token = await jwtUtil.generateTokens(JWTpayload);
    return { user, ...token };
  }

  async refreshAccessToken(refreshAccessToken: string) {
    try {
      const newAccessToken = jwtUtil.regenerateAccessToken(refreshAccessToken);
      return { accessToken: newAccessToken };
    } catch {
      throw new Error("Invalid or expired refresh token");
    }
  }
}
