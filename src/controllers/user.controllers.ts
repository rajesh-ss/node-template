import type { NextFunction, Request, Response } from "express";
import { UserService } from "../services/user.services.ts";
import { AppError } from "../utils/appError.utils.ts";
import type { createUserSchemaType } from "../schema/user.schema.ts";
import { successResponse } from "../utils/successRes.utils.ts";
const userService = new UserService();

export class UserController {
  async createUser(
    req: Request<{}, {}, createUserSchemaType>,
    res: Response,
    next: NextFunction
  ) {
    const body: createUserSchemaType = {
      firstName: req?.body?.firstName,
      lastName: req?.body?.lastName,
      email: req?.body?.email,
      password: req?.body?.password,
      role: req?.body?.role,
    };
    const user = await userService.createUser(body);
    return successResponse(res, 201, `User Created Successfully`, user);
  }

  async getAllUsers(_: Request, res: Response, next: NextFunction) {
    const users = await userService.getAllUsers();
    return res.status(200).json(users);
  }

  async getUserById(req: Request, res: Response, next: NextFunction) {
    const { id } = req.params;
    if (!id) {
      const noId = new AppError(
        "User already exists",
        400,
        "The client didn’t send all required data"
      );
      return next(noId);
    }
    const user = await userService.getUserById(id);
    if (!user) return res.status(404).json({ message: "User not found" });
    return res.status(200).json(user);
  }

  async getUserByEmail(req: Request, res: Response, next: NextFunction) {
    const { email } = req.params;
    if (email === undefined) {
      throw new Error();
    }
    const user = await userService.findByEmail(email);
    if (!user) return res.status(404).json({ message: "User not found" });
    return res.status(200).json(user);
  }

  async updatePassword(req: Request, res: Response, next: NextFunction) {
    const { userId } = req.params;
    if (userId === undefined) {
      throw new Error();
    }
    const { newPassword } = req.body;
    const updatedUser = await userService.updatePassword(userId, newPassword);
    if (!updatedUser)
      return res.status(404).json({ message: "User not found" });
    return res.status(200).json({ message: "Password updated successfully" });
  }
}
