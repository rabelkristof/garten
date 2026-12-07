import type { Request, Response } from "express";
import { Projects } from "../managers/projects.js";

const projects = new Projects();
export async function getProjects(req: Request, res: Response) {
  if (req.userId === undefined) {
    res.status(401).json({ reason: "Unauthenticated" });
    return;
  }

  const results = projects.getUserProjects(req.userId);

  res.status(200).json(results);
}
