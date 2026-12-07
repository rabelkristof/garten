import db from "../db/db.js";
import { Project } from "../types/project.js";

export class Projects {
  async getUserProjects(userId: number): Promise<Pick<Project, "id" | "name">[]> {
    const projects = await db.query.projects.findMany({
      where: { ownerId: userId },
      columns: { id: true, name: true },
    });

    return projects;
  }
}
