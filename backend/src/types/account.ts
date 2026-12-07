import z from "zod";

export const LoginInfo = z.strictObject({
  usernameOrEmail: z.string().min(3).max(50),
  password: z.string(),
});

export type ILoginInfo = z.infer<typeof LoginInfo>;

export const NewUser = z.strictObject({
  username: z
    .string()
    .normalize("NFKC")
    .min(3)
    .max(50)
    .refine((s) => !s.includes("@"), { error: "Username can't contain @" }),
  email: z.email(),
  password: z.string(),
});

export type INewUser = z.infer<typeof NewUser>;
