import mongoose, { Schema, Document, Model } from "mongoose";
import z from "zod";

export const userSchema = z.object({
  userId: z.string().min(1, "userId is required"),
  firstName: z.string().min(1, "firstName is required"),
  lastName: z.string().min(1, "lastName is required"),
  email: z.string().email("Invalid email address"),
  // password: z.string().min(1, "password is required"),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters long" })
    .max(16, { message: "Password must not exceed 16 characters" })
    .refine((val: string) => /[0-9]/.test(val), {
      message: "Password must contain at least one number",
    })
    .refine((val: string) => /[A-Z]/.test(val), {
      message: "Password must contain at least one uppercase letter",
    }),
  role: z.number().int().nonnegative(),
  createAt: z.date().default(() => new Date()),
  updatedAt: z.date().default(() => new Date()),
  applicationId: z.string().nullable().default(null),
  failedLoginAttempts: z.number().int().nonnegative().default(0),
  lockUntil: z.date().nullable().default(null),
  previousPsw: z.array(z.string()).default([]),
});

export type userSchemaType = z.infer<typeof userSchema>;
export interface userSchemaWithMong extends userSchemaType, Document {}

const userSchemaModel = new Schema<userSchemaWithMong>(
  {
    userId: { type: String, required: true, unique: true },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true },
    role: { type: Number, required: true },
    createAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
    applicationId: { type: String, default: null },
    failedLoginAttempts: { type: Number, default: 0 },
    lockUntil: { type: Date, default: null },
    previousPsw: { type: [String], default: [] },
  },
  {
    toObject: {
      transform(_, ret: any) {
        delete ret?.password;
        delete ret?.__v;
        delete ret._id;
        delete ret.failedLoginAttempts;
        delete ret.lockUntil;
        delete ret.previousPsw;
      },
    },
    toJSON: {
      transform(_, ret: any) {
        delete ret.password;
        delete ret.__v;
        delete ret._id;
        delete ret.failedLoginAttempts;
        delete ret.lockUntil;
        delete ret.previousPsw;
      },
    },
  }
);

export const UserModel: Model<userSchemaWithMong> =
  mongoose.model<userSchemaWithMong>("User", userSchemaModel);
