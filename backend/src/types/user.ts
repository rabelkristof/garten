import z from "zod";
import { Role } from "./role.js";
import { Permissions } from "./permissions.js";

export type InternalUser = {
  id: number;
  username: string;
  email: string;
  password: string;
  profilePicture: string;
};

export type ExposableUser = Omit<InternalUser, "email" | "password">;
export type ExposableUserWithRole = ExposableUser & {
  role: Omit<Role, "permissions"> | null;
};
export type ProjectUserData = ExposableUser & {
  role: (Omit<Role, "permissions"> & { isOwner: boolean }) | null;
  permissions: Permissions;
};

export const NewUser = z.strictObject({
  username: z
    .string()
    .normalize("NFKC")
    .min(3)
    .max(50)
    .refine((s) => !s.includes("@"), { error: "Username can't contain @" }),
  email: z.email(),
  password: z.string().min(8).max(500),
});

export type INewUser = z.infer<typeof NewUser>;
