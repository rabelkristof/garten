import z from "zod";
import type { Request, Response } from "express";
import { RequestWithParams } from "../types/parameterisedrequest.js";

export function parseProjectId(req: Request, _res: Response): Request & { projectId: number } {
  const projectId = z.parse(z.int(), Number(req.params.projectId));
  const requestWithProject: RequestWithParams<"projectId"> = Object.assign(req, {
    projectId: projectId,
  });

  return requestWithProject;
}
