import z from "zod";

const LoginInfo = z.strictObject({
  usernameOrEmail: z.string().min(3).max(50),
  password: z.string(),
});

type ILoginInfo = z.infer<typeof LoginInfo>;

const NewUser = z.strictObject({
  username: z
    .string()
    .normalize("NFKC")
    .min(3)
    .max(50)
    .refine((s) => !s.includes("@"), { error: "Username can't contain @" }),
  email: z.email(),
  password: z.string(),
});

type INewUser = z.infer<typeof NewUser>;

export { NewUser, INewUser, LoginInfo, ILoginInfo };
