import z from "zod";

export const LoginInfo = z.strictObject({
  usernameOrEmail: z.string().min(3).max(50),
  password: z.string(),
});

export type ILoginInfo = z.infer<typeof LoginInfo>;
