import z from "zod";

const User = z.object({
  id: z.int64(),
  username: z.string().normalize("NFKC").min(3).max(50),
  email: z.email(),
  password: z.string(),
  pictureLink: z.string(),
});

type IUser = z.infer<typeof User>;

export { User, IUser };
