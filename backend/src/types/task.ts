import { Label } from "./label.js";
import { ExposableUser } from "./user.js";

export type Task = {
  id: number;
  title: string;
  creator: ExposableUser;
  assignees: ExposableUser[];
  labels: Label[];
};
