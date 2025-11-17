import bcrypt from "bcryptjs";
import { UserModel } from "../models/user.model.ts";

import { JwtUtils } from "../utils/jwt.utils.ts";
import { RoleNames, Roles } from "../constants/role.constants.ts";
import { AppError } from "../utils/appError.utils.ts";

const jwtUtils = new JwtUtils();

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

    const payload = {
      // userId: user.userId,
      email: user.email,
      role: RoleNames[user.role as Roles],
    };
    const token = jwtUtils.generateTokens(payload);
    return { user, ...token };
  }

  async refreshAccessToken(refreshAccessToken: string) {
    try {
      const newAccessToken = jwtUtils.regenerateAccessToken(refreshAccessToken);
      return { accessToken: newAccessToken };
    } catch {
      throw new Error("Invalid or expired refresh token");
    }
  }
}
