import { userSchema } from "../models/user.model.ts";
import { RoleNames } from "../constants/role.constants.ts";
import { z } from "zod";

export const createUserSchema = z.object({
  body: z.object(
    userSchema
      .pick({
        firstName: true,
        lastName: true,
        email: true,
        password: true,
      })
      .extend({
        role: z.enum(RoleNames, {
          error: "Invalid role",
        }),
      }).shape
  ),
});

export type API_POSTCreateUserSchemaType = z.infer<typeof createUserSchema>;
export type API_POSTCreateUserSchemaPayloadType = z.infer<
  typeof createUserSchema
>["body"];

export type createUserSchemaType = z.infer<typeof createUserSchema>["body"];
