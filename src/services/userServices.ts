import bcrypt from "bcryptjs";
import { UserModel } from "@models/userModel.ts";
import type { IUser } from "@models/userModel.ts";

export class UserService {
  // ✅ Create user with hashed password
  static async createUser(
    name: string,
    email: string,
    password: string
  ): Promise<IUser> {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new UserModel({ name, email, password: hashedPassword });
    return user.save();
  }

  // ✅ Find user by email
  static async findByEmail(email: string): Promise<IUser | null> {
    return UserModel.findOne({ email });
  }

  // ✅ Compare password for login
  static async comparePassword(
    plain: string,
    hashed: string
  ): Promise<boolean> {
    return bcrypt.compare(plain, hashed);
  }

  // ✅ Get all users
  static async getAllUsers(): Promise<IUser[]> {
    return UserModel.find();
  }

  // ✅ Delete user by ID
  static async deleteUser(id: string): Promise<void> {
    await UserModel.findByIdAndDelete(id);
  }
}
