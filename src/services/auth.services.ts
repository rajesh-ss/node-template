import bcrypt from "bcryptjs";
import { UserModel } from "../models/user.model.ts";

import { JwtUtils } from "../utils/jwt.utils.ts";
import { RoleNames, Roles } from "../constants/role.constants.ts";

const jwtUtils = new JwtUtils();

export class AuthService {
  async login(email: string, password: string) {
    const user = await UserModel.findOne({ email });

    if (!user) {
      throw new Error("Invalid email or password");
    }

    // console.log(user);
    // console.log(password);

    // const hashedPassword = await bcrypt.hash("1234", 10);
    console.log(user);
    console.log(user.password);
    console.log(password);

    // const trimmedHash = user.password.trim();

    const isPasswordValid = await bcrypt.compare(password, user.password);
    console.log(isPasswordValid);
    if (!isPasswordValid) {
      throw new Error("Invalid email or password");
    }

    const payload = {
      userId: user.userId,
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
