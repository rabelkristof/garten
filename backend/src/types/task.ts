import { Label } from "./label.js";
import { ExposableUser } from "./user.js";

export type Task = {
  id: number;
  title: string;
  creator: ExposableUser | null;
  assignees: ExposableUser[];
  labels: Label[];
  position: number;
};
