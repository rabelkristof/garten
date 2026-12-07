import z from "zod";
import { Task } from "./task.js";

export const NewColumn = z.strictObject({
  name: z.string().normalize("NFKC").min(3).max(30),
  position: z.int(),
});

export type Column = {
  id: number;
  name: string;
  tasks: Task[];
};
