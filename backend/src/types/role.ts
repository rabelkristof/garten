import z from "zod";
import { NewPermissions } from "./permissions.js";

export const NewRole = z.strictObject({
  name: z.string().normalize("NFKC").min(1).max(30),
  permissions: NewPermissions,
});

export type Role = z.infer<typeof NewRole> & { id: number };
