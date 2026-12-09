import type { Response } from "express";
import { Projects } from "../managers/projects.js";
import { AuthenticatedRequest } from "../types/authenticatedController.js";

const projects = new Projects();
export async function getProjects(req: AuthenticatedRequest, res: Response) {
  const results = await projects.getUserProjects(req.userId);

  res.status(200).json(results);
}

export async function createProject(req: AuthenticatedRequest, res: Response) {}
