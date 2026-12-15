import type { Response } from "express";
import { ProjectManager } from "../managers/projectmanager.js";
import { NewProject } from "../types/project.js";
import { RequestWithParams } from "../types/parameterisedrequest.js";

const projects = new ProjectManager();
export async function getProjects(req: RequestWithParams<"userId">, res: Response) {
  const results = await projects.getUserProjects(req.userId);

  res.status(200).json(results);
}

export async function createProject(req: RequestWithParams<"userId">, res: Response) {
  const newProject = NewProject.parse(req.body);

  const projectId = await projects.createProject({
    ...newProject,
    ownerId: req.userId,
  });
  if (projectId === undefined) {
    res.status(409).json({ reason: "You already have a project with this name" });
    return;
  }

  res.status(201).json({ id: projectId });
}

export async function getProject(req: RequestWithParams<"userId" | "projectId">, res: Response) {
  const project = await projects.getProject(req.projectId, req.userId);
  if (!project) {
    res.status(404).json({ reason: "Project not found" });
    return;
  }

  res.status(200).json(project);
}

export async function getProjectMembers(
  req: RequestWithParams<"userId" | "projectId">,
  res: Response,
) {
  const members = await projects.getProjectMembers(req.projectId, req.userId);
  if (!members) {
    res.status(404).json({ reason: "Project not found" });
    return;
  }

  res.status(200).json(members);
}

export async function getOwnProjectData(
  req: RequestWithParams<"userId" | "projectId">,
  res: Response,
) {
  const memberData = await projects.getProjectMemberData(req.projectId, req.userId);
  if (!memberData) {
    res.status(404).json({ reason: "Project not found" });
    return;
  }

  res.status(200).json(memberData);
}

export async function getProjectLabels(
  req: RequestWithParams<"userId" | "projectId">,
  res: Response,
) {
  const labels = await projects.getLabels(req.projectId, req.userId);
  if (!labels) {
    res.status(404).json({ reason: "Project not found" });
    return;
  }

  res.status(200).json(labels);
}

export async function getProjectRoles(
  req: RequestWithParams<"userId" | "projectId">,
  res: Response,
) {
  const roles = await projects.getRoles(req.projectId, req.userId);
  if (!roles) {
    res.status(404).json({ reason: "Project not found" });
    return;
  }

  res.status(200).json(roles);
}
