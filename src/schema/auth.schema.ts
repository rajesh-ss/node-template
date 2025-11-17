import z from "zod";

export const authLoginSchema = z.object({
  body: z.object({
    email: z
      .string({
        error: "Invalid/Missing Email",
      })
      .email(),
    password: z
      .string({
        error: "Invalid/Missing Password",
      })
      .min(1, "Password is required")
      .max(24, "Invalid password"),
  }),
});

export type authLoginSchemaType = z.infer<typeof authLoginSchema>["body"];
