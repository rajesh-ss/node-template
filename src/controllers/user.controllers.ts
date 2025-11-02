import type { NextFunction, Request, Response } from "express";
import { UserService } from "../services/user.services.ts";
import { v4 as uuidv4 } from "uuid";
import { RoleValues } from "../constants/role.ts";
import type { RoleNameTypes } from "../constants/role.ts";
import type { IUser } from "../models/user.model.ts";
// import bcrypt from "bcryptjs";
import { AppError } from "../utils/appError.utils.ts";
// import { AppError } from "@utils/appError.utils.ts";

interface createUserPayloadType {
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: RoleNameTypes;
  applicationId: string | null;
}

const userService = new UserService();

export class UserController {
  async createUser(
    req: Request<{}, {}, createUserPayloadType>,
    res: Response,
    next: NextFunction
  ) {
    try {
      // const now = new Date();

      const body: Partial<IUser> = {
        applicationId: uuidv4(),
        userId: uuidv4(),
        firstName: req?.body?.firstName,
        lastName: req?.body?.lastName,
        email: req?.body?.email,
        password: req?.body?.password,
        role: RoleValues[req?.body?.role] as number,
        // createAt: now,
        // updatedAt: now,
      };
      const user = await userService.createUser(body);
      return res.status(201).json(user);
    } catch (error: any) {
      next(error);
    }
  }

  async getAllUsers(req: Request, res: Response, next: NextFunction) {
    try {
      const users = await userService.findAll();
      return res.status(200).json(users);
    } catch (error: any) {
      return next(error);
    }
  }

  async getUserById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      if (!id) {
        const noId = new AppError(
          "User already exists",
          400,
          "The client didn’t send all required data"
        );
        return next(noId);
      }
      const user = await userService.findById(id);
      if (!user) return res.status(404).json({ message: "User not found" });
      return res.status(200).json(user);
    } catch (error: any) {
      return next(error);
    }
  }

  async getUserByEmail(req: Request, res: Response, next: NextFunction) {
    try {
      const { email } = req.params;
      if (email === undefined) {
        throw new Error();
      }
      const user = await userService.findByEmail(email);
      if (!user) return res.status(404).json({ message: "User not found" });
      return res.status(200).json(user);
    } catch (error: any) {
      return next(error);
    }
  }

  async deleteUser(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      if (id === undefined) {
        throw new Error("");
      }
      await userService.delete(id);
      return res.status(204).send();
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  }

  async updatePassword(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId } = req.params;
      if (userId === undefined) {
        throw new Error();
      }
      const { newPassword } = req.body;
      const updatedUser = await userService.updatePassword(userId, newPassword);
      if (!updatedUser)
        return res.status(404).json({ message: "User not found" });
      return res.status(200).json({ message: "Password updated successfully" });
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }
}
