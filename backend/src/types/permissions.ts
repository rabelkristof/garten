import z from "zod";

export const NewPermissions = z.strictObject({
  createEditDeleteColumns: z.boolean(),
  createEditDeleteTasks: z.boolean(),
  editDeleteOthersTasks: z.boolean(),
  createEditDeleteLabels: z.boolean(),
  assignDeassignLabelsForOthersTasks: z.boolean(),
  assignUsersToOthersTasks: z.boolean(),
  deassignUsersFromOthersTasks: z.boolean(),
  inviteUsers: z.boolean(),
  removeUsers: z.boolean(),
});

export type Permissions = z.infer<typeof NewPermissions>;

export function permissionsFromNumber(number: number): Permissions {
  return {
    createEditDeleteColumns: (number & 1) === 1,
    createEditDeleteTasks: (number & 2) === 2,
    editDeleteOthersTasks: (number & 4) === 4,
    createEditDeleteLabels: (number & 8) === 8,
    assignDeassignLabelsForOthersTasks: (number & 16) === 16,
    assignUsersToOthersTasks: (number & 32) === 32,
    deassignUsersFromOthersTasks: (number & 64) === 64,
    inviteUsers: (number & 128) === 128,
    removeUsers: (number & 256) === 256,
  };
}

export function numberFromPermissions(permissions: Permissions): number {
  return (
    (permissions.createEditDeleteColumns ? 1 : 0) +
    (permissions.createEditDeleteTasks ? 2 : 0) +
    (permissions.editDeleteOthersTasks ? 4 : 0) +
    (permissions.createEditDeleteLabels ? 8 : 0) +
    (permissions.assignDeassignLabelsForOthersTasks ? 16 : 0) +
    (permissions.assignUsersToOthersTasks ? 32 : 0) +
    (permissions.deassignUsersFromOthersTasks ? 64 : 0) +
    (permissions.inviteUsers ? 128 : 0) +
    (permissions.removeUsers ? 256 : 0)
  );
}
