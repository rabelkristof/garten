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

export type IPermissions = z.infer<typeof NewPermissions>;

export class Permissions implements IPermissions {
  #permissions: IPermissions;

  constructor(from: number | IPermissions) {
    if (typeof from === "number") {
      this.#permissions = this.#permissionsFromNumber(from);
    } else {
      this.#permissions = from;
    }
  }

  #permissionsFromNumber(number: number): IPermissions {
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

  get createEditDeleteColumns(): boolean {
    return this.#permissions.createEditDeleteColumns;
  }

  get createEditDeleteTasks(): boolean {
    return this.#permissions.createEditDeleteTasks;
  }

  get editDeleteOthersTasks(): boolean {
    return this.#permissions.editDeleteOthersTasks;
  }

  get createEditDeleteLabels(): boolean {
    return this.#permissions.createEditDeleteLabels;
  }

  get assignDeassignLabelsForOthersTasks(): boolean {
    return this.#permissions.assignDeassignLabelsForOthersTasks;
  }

  get assignUsersToOthersTasks(): boolean {
    return this.#permissions.assignUsersToOthersTasks;
  }

  get deassignUsersFromOthersTasks(): boolean {
    return this.#permissions.deassignUsersFromOthersTasks;
  }

  get inviteUsers(): boolean {
    return this.#permissions.inviteUsers;
  }

  get removeUsers(): boolean {
    return this.#permissions.removeUsers;
  }

  get value(): number {
    return (
      (this.#permissions.createEditDeleteColumns ? 1 : 0) +
      (this.#permissions.createEditDeleteTasks ? 2 : 0) +
      (this.#permissions.editDeleteOthersTasks ? 4 : 0) +
      (this.#permissions.createEditDeleteLabels ? 8 : 0) +
      (this.#permissions.assignDeassignLabelsForOthersTasks ? 16 : 0) +
      (this.#permissions.assignUsersToOthersTasks ? 32 : 0) +
      (this.#permissions.deassignUsersFromOthersTasks ? 64 : 0) +
      (this.#permissions.inviteUsers ? 128 : 0) +
      (this.#permissions.removeUsers ? 256 : 0)
    );
  }
}
