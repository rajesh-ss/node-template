import bcrypt from "bcryptjs";
import { BaseService } from "../services/base.services.ts";
import { UserModel } from "../models/user.model.ts";
import type {
  userSchemaType,
  userSchemaWithMong,
} from "../models/user.model.ts";
import { v4 as uuidv4 } from "uuid";

export class UserService extends BaseService<userSchemaWithMong> {
  constructor() {
    super(UserModel);
  }

  // Create new user with hashed password and generated userId
  async createUser(
    data: Partial<userSchemaType>
  ): Promise<Partial<userSchemaType>> {
    // if password is not defined
    if (data?.password === undefined) {
      throw new Error("Invalid email or password");
    }

    const hashedPassword = await bcrypt.hash(data?.password, 10);

    // check if the email id is already present
    // const isUsrPresent = await UserModel.findOne({ email: data?.email });

    // Custom error with code
    // if (isUsrPresent) {
    //   throw new AppError("User already exists", 409, "USER_ALREADY_EXISTS");
    // }

    const user = await this.create({
      ...data,
      userId: uuidv4(),
      password: hashedPassword,
      createAt: new Date(),
      updatedAt: new Date(),
    });

    return user;
  }

  async findByEmail(email: string): Promise<userSchemaType | null> {
    return this.model.findOne({ email });
  }

  async comparePassword(plain: string, hashed: string): Promise<boolean> {
    return bcrypt.compare(plain, hashed);
  }

  async updatePassword(
    userId: string,
    newPassword: string
  ): Promise<userSchemaType | null> {
    const hashed = await bcrypt.hash(newPassword, 10);
    return this.model.findOneAndUpdate(
      { userId },
      { password: hashed },
      { new: true }
    );
  }
}
