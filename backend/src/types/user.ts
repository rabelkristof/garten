import z from "zod";

const NewUser = z.object({
  username: z.string().normalize("NFKC").min(3).max(50),
  email: z.email(),
  password: z.string(),
});

type INewUser = z.infer<typeof NewUser>;

type User = {
  id: number;
  username: string;
  email: string;
  password: string;
  profilePicture: string;
};

export { NewUser, INewUser, User };
