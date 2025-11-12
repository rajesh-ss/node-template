import bcrypt from "bcryptjs";
import type { userSchemaType } from "../models/user.model.ts";
import { v4 as uuidv4 } from "uuid";
import { RoleValues } from "../constants/role.constants.ts";
import { UserDAO } from "../dao/user.dao.ts";
import { AppError } from "../utils/appError.utils.ts";
import type { createUserSchemaType } from "../schema/user.schema.ts";
const userDAO = new UserDAO();

export class UserService {
  constructor() {
    // super(UserModel);
  }

  // Create new user with hashed password and generated userId
  async createUser(
    data: createUserSchemaType
  ): Promise<Partial<userSchemaType>> {
    const hashedPassword = await bcrypt.hash(data?.password, 10);

    // check if the email id is already present
    const isUsrPresent = await userDAO.findByUsrEmail(data?.email);

    // Custom error with code
    if (isUsrPresent) {
      throw AppError.fromCode("USER_EXIST");
    }

    const user = await userDAO.onboardUser({
      ...data,
      applicationId: uuidv4(),
      userId: uuidv4(),
      password: hashedPassword,
      createAt: new Date(),
      updatedAt: new Date(),
      role: RoleValues[data?.role] as number,
    });

    return user;
  }

  async getAllUsers(): Promise<Partial<userSchemaType[]>> {
    return await userDAO.findAll();
  }

  async getUserById(userId: string): Promise<Partial<userSchemaType[] | null>> {
    return await userDAO.findById(userId);
  }

  async findByEmail(email: string): Promise<userSchemaType | null> {
    return await userDAO.findByUsrEmail(email);
  }

  async comparePassword(plain: string, hashed: string): Promise<boolean> {
    return bcrypt.compare(plain, hashed);
  }

  async updatePassword(
    userId: string,
    newPassword: string
  ): Promise<userSchemaType | null> {
    const userDAO = new UserDAO();
    const hashed = await bcrypt.hash(newPassword, 10);
    return await userDAO.findOneAndUpdate(
      { userId },
      { password: hashed },
      { new: true }
    );
  }
}
