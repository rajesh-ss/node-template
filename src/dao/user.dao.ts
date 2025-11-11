import { UserModel, type userSchemaType } from "../models/user.model.ts";

export class UserDAO {
  // Create a user
  async onboardUser(
    userData: Partial<userSchemaType>
  ): Promise<userSchemaType> {
    return await UserModel.create(userData);
  }

  async findByEmail(email: string): Promise<userSchemaType | null> {
    return await UserModel.findOne({ email });
  }

  async findAll(): Promise<userSchemaType[]> {
    return await UserModel.find();
  }

  async updateById(
    userId: string,
    data: Partial<userSchemaType>
  ): Promise<userSchemaType | null> {
    return await UserModel.findByIdAndUpdate(userId, data, { new: true });
  }

  async incrementFailedAttempts(userId: string): Promise<void> {
    await UserModel.findByIdAndUpdate(userId, {
      $inc: { failedLoginAttempts: 1 },
    });
  }

  async lockUser(userId: string, until: Date): Promise<void> {
    await UserModel.findByIdAndUpdate(userId, { lockedUntil: until });
  }
}
