import type { Response } from "express";
import { Projects } from "../managers/projects.js";
import { AuthenticatedRequest } from "../types/authenticatedController.js";
import { NewProject } from "../types/project.js";

const projects = new Projects();
export async function getProjects(req: AuthenticatedRequest, res: Response) {
  const results = await projects.getUserProjects(req.userId);

  res.status(200).json(results);
}

export async function createProject(req: AuthenticatedRequest, res: Response) {
  const newProject = NewProject.parse(req.body);

  const projectId = await projects.createProject({ ...newProject, ownerId: req.userId });
  if (projectId === undefined) {
    res.status(409).json({ reason: "You already have a project with this name" });
    return;
  }

  res.status(201).json({ id: projectId });
}
