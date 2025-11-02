import bcrypt from "bcryptjs";
import { BaseService } from "../services/base.services.ts";
import { UserModel } from "../models/user.model.ts";
import type { IUser } from "../models/user.model.ts";
import { v4 as uuidv4 } from "uuid";
import { AppError } from "../utils/appError.utils.ts";

export class UserService extends BaseService<IUser> {
  constructor() {
    super(UserModel);
  }

  // Create new user with hashed password and generated userId
  async createUser(data: Partial<IUser>): Promise<Partial<IUser>> {
    // if password is not defined
    if (data?.password === undefined) {
      throw new Error("Invalid email or password");
    }

    const hashedPassword = await bcrypt.hash(data?.password, 10);

    // check if the email id is already present
    const isUsrPresent = await UserModel.findOne({ email: data?.email });

    // Custom error with code
    if (isUsrPresent) {
      throw new AppError("User already exists", 409, "USER_ALREADY_EXISTS");
    }

    const user = await this.create({
      ...data,
      userId: uuidv4(),
      password: hashedPassword,
      createAt: new Date(),
      updatedAt: new Date(),
    });

    return user;
  }

  async findByEmail(email: string): Promise<IUser | null> {
    return this.model.findOne({ email });
  }

  async comparePassword(plain: string, hashed: string): Promise<boolean> {
    return bcrypt.compare(plain, hashed);
  }

  async updatePassword(
    userId: string,
    newPassword: string
  ): Promise<IUser | null> {
    const hashed = await bcrypt.hash(newPassword, 10);
    return this.model.findOneAndUpdate(
      { userId },
      { password: hashed },
      { new: true }
    );
  }
}
