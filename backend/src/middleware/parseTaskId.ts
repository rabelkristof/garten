import z from "zod";
import type { Request, Response } from "express";
import { RequestWithParams } from "../types/parameterisedrequest.js";

export function parseTaskId(req: Request, _res: Response): Request & { taskId: number } {
  const taskId = z.parse(z.int(), Number(req.params.projectId));
  const requestWithTask: RequestWithParams<"taskId"> = Object.assign(req, {
    taskId: taskId,
  });

  return requestWithTask;
}
