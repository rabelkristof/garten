import z from "zod";
import type { Request, Response } from "express";
import { RequestWithProject } from "../types/requesttypes.js";

export function parseProjectId(req: Request, _res: Response): Request & { projectId: number } {
  const projectId = z.parse(z.int(), Number(req.params.projectId));
  const requestWithProject: RequestWithProject = Object.assign(req, { projectId: projectId });

  return requestWithProject;
}
