import mongoose, { Schema, Document, Model } from "mongoose";

export interface IUser extends Document {
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: number;
  createAt: Date;
  updatedAt: Date;
  applicationId: string | null;
}

const userSchema = new Schema<IUser>({
  userId: { type: String, required: true, unique: true },
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true },
  role: { type: Number, required: true },
  createAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  applicationId: { type: String, default: null },
});

export const UserModel: Model<IUser> = mongoose.model<IUser>(
  "User",
  userSchema
);
