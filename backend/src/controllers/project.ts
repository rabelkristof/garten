import z from "zod";
import type { Response } from "express";
import { ProjectManager } from "../managers/projectmanager.js";
import { AuthenticatedRequest } from "../types/authenticatedController.js";
import { NewProject } from "../types/project.js";

const projects = new ProjectManager();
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

export async function getProject(req: AuthenticatedRequest, res: Response) {
  const projectId = z.parse(z.int(), Number(req.params.projectId));

  const project = await projects.getProject(projectId, req.userId);
  if (!project) {
    res.status(404).json({ reason: "Project not found" });
    return;
  }

  res.status(200).json(project);
}

export async function getProjectMembers(req: AuthenticatedRequest, res: Response) {
  const projectId = z.parse(z.int(), Number(req.params.projectId));

  const members = await projects.getProjectMembers(projectId, req.userId);
  if (!members) {
    res.status(404).json({ reason: "Project not found" });
    return;
  }

  res.status(200).json(members);
}

export async function getOwnProjectData(req: AuthenticatedRequest, res: Response) {
  const projectId = z.parse(z.int(), Number(req.params.projectId));

  const memberData = await projects.getProjectMemberData(projectId, req.userId);
  if (!memberData) {
    res.status(404).json({ reason: "Project not found" });
    return;
  }

  res.status(200).json(memberData);
}

export async function getProjectLabels(req: AuthenticatedRequest, res: Response) {
  const projectId = z.parse(z.int(), Number(req.params.projectId));

  const labels = await projects.getLabels(projectId, req.userId);
  if (!labels) {
    res.status(404).json({ reason: "Project not found" });
    return;
  }

  res.status(200).json(labels);
}
