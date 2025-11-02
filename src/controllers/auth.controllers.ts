import type { Request, Response } from "express";

import { AuthService } from "../services/auth.services.ts";

const authService = new AuthService();

export class AuthController {
  async login(req: Request, res: Response) {
    try {
      const email = req?.body?.email;
      const password = req?.body?.password;

      if (!email || !password) {
        return res
          ?.status(400)
          .json({ message: "Email and password required !" });
      }
      const data = await authService.login(email, password);

      return res?.status(200).json({
        message: "Login successful",
        data: data.user,
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
      });
    } catch (error: any) {
      return res.status(401).json({ message: error.message });
    }
  }

  async refreshToken(req: Request, res: Response) {
    try {
      const { refreshToken } = req.body;
      if (!refreshToken)
        return res.status(400).json({ message: "Refresh token required" });

      const data = await authService.refreshAccessToken(refreshToken);
      return res.status(200).json({
        message: "Access token refreshed",
        ...data,
      });
    } catch (error: any) {
      return res.status(401).json({ message: error.message });
    }
  }
}
