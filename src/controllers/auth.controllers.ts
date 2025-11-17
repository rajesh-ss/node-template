import type { Request, Response } from "express";

import { AuthService } from "../services/auth.services.ts";
import { successResponse } from "../utils/successRes.utils.ts";
import type { authLoginSchemaType } from "../schema/auth.schema.ts";

const authService = new AuthService();

const cookieOptions = {
  httpOnly: true,
  secure: false,
  sameSite: "lax" as "lax",
  // Don't set maxAge here for access token; we'll set when we cookie it
};

export class AuthController {
  async login(req: Request<{}, {}, authLoginSchemaType>, res: Response) {
    const data = await authService.login(req.body.email, req.body.password);

    res.cookie("accessToken", data.accessToken, {
      ...cookieOptions,
      maxAge: 15 * 60 * 1000, // 15 minutes
    });
    res.cookie("refreshToken", data.refreshToken, {
      ...cookieOptions,
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    // console.log("This is the data: ", data);

    return successResponse(res, 200, `Login successful`, {
      data: data,
      // accessToken: data.accessToken,
      // refreshToken: data.refreshToken,
    });
  }

  async refreshToken(req: Request, res: Response) {
    const { refreshToken } = req.body;
    if (!refreshToken)
      return res.status(400).json({ message: "Refresh token required" });

    const data = await authService.refreshAccessToken(refreshToken);
    return res.status(200).json({
      message: "Access token refreshed",
      ...data,
    });
  }
}
