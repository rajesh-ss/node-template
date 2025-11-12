import { UserModel, type userSchemaType } from "../models/user.model.ts";

export class UserDAO {
  // Create a user
  async onboardUser(
    userData: Partial<userSchemaType>
  ): Promise<userSchemaType> {
    return await UserModel.create(userData);
  }

  async findByUsrEmail(email: string): Promise<userSchemaType | null> {
    return await UserModel.findOne({ email });
  }

  async findAll(): Promise<userSchemaType[]> {
    return await UserModel.find();
  }

  async findOneAndUpdate(
    filter: Partial<userSchemaType>,
    updateData: Partial<userSchemaType>,
    options: Record<string, unknown> = { new: true }
  ): Promise<userSchemaType | null> {
    return await UserModel.findOneAndUpdate(filter, updateData, options);
  }

  async findById(userId: string): Promise<userSchemaType[] | null> {
    return await UserModel.findOne({ userId: userId });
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
