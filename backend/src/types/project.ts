import z from "zod";
import { Column, NewColumn } from "./column.js";
import { NewRole } from "./role.js";
import { Permissions, NewPermissions } from "./permissions.js";

const noDuplicatePositions = (arr: { position: number }[]) => {
  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i].position === arr[j].position) {
        return false;
      }
    }
  }

  return true;
};

export const NewProject = z.strictObject({
  name: z.string().normalize("NFKC").min(3).max(50),
  columns: z
    .array(NewColumn)
    .refine(noDuplicatePositions, { error: "Two columns can't have the same position" })
    .max(20),
  roles: z.array(NewRole).max(20),
  defaultPermissions: NewPermissions,
});

export type INewProject = z.infer<typeof NewProject> & { ownerId: number };

export type Project = {
  id: number;
  name: string;
  columns: Column[];
  defaultPermissions: Permissions;
};
