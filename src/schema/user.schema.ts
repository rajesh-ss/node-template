import { RoleNames } from "../constants/role.ts";
import { z } from "zod";

export const createUserSchema = z.object({
  body: z.object({
    firstName: z
      .string()
      .min(1, "First name is required")
      .max(30, "First name cannot more than 30 characters"),
    lastName: z
      .string()
      .min(1, "Last name is required")
      .max(30, "Last name cannot be more than 30 characters"),
    email: z.string().email("Invalid email"),
    password: z
      .string()
      .min(6, { message: "Password must be at least 6 characters long" })
      .max(16, { message: "Password must not exceed 16 characters" })
      .refine((val: string) => /[0-9]/.test(val), {
        message: "Password must contain at least one number",
      })
      .refine((val: string) => /[A-Z]/.test(val), {
        message: "Password must contain at least one uppercase letter",
      })
      .refine((val: string) => /[!@#$%^&*(),.?":{}|<>_\-+=]/.test(val), {
        message: "Password must contain at least one special character",
      }),
    role: z.enum(RoleNames, {
      error: "Invalid role",
    }),
  }),
});
