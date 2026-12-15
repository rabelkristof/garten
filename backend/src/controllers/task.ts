import type { Response } from "express";
import { RequestWithParams } from "../types/parameterisedrequest.js";
import { TaskManager } from "../managers/taskmanager.js";

const tasks = new TaskManager();
export async function getTask(req: RequestWithParams<"userId" | "taskId">, res: Response) {
  const task = tasks.getTask(req.taskId, req.userId);
  if (!task) {
    res.status(404).json({ reason: "Task not found" });
  }

  res.status(200).json(task);
}
