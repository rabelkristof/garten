import db from "../db/db.js";
import { columnsTable, projectsTable, rolesTable } from "../db/schema.js";
import { numberFromPermissions, permissionsFromNumber } from "../types/permissions.js";
import { INewProject, Project } from "../types/project.js";

export class Projects {
  async getUserProjects(userId: number): Promise<Pick<Project, "id" | "name">[]> {
    const projects = await db.query.projects.findMany({
      where: { members: { id: userId } },
      columns: { id: true, name: true },
    });

    return projects;
  }

  async createProject(project: INewProject): Promise<number | undefined> {
    const id = await db.transaction(async (tx) => {
      const result = await tx
        .insert(projectsTable)
        .values({
          name: project.name,
          defaultPermissions: numberFromPermissions(project.defaultPermissions),
          ownerId: project.ownerId,
        })
        .onConflictDoNothing()
        .returning({ id: projectsTable.id });

      if (result.length === 0) {
        return undefined;
      }

      const projectId = result[0].id;

      await tx.insert(columnsTable).values(
        project.columns.map((c) => {
          return {
            ...c,
            projectId,
          };
        }),
      );

      await tx.insert(rolesTable).values(
        project.roles.map((r) => {
          return {
            name: r.name,
            permissions: numberFromPermissions(r.permissions),
            projectId,
          };
        }),
      );

      return projectId;
    });

    return id;
  }

  async getProject(projectId: number, userId: number): Promise<Project | undefined> {
    const project = await db.query.projects.findFirst({
      where: {
        id: projectId,
        members: {
          id: userId,
        },
      },
      with: {
        columns: {
          columns: { id: true, name: true },
          with: {
            tasks: {
              columns: { id: true, title: true },
              with: {
                creator: { columns: { id: true, username: true, profilePicture: true } },
                assignees: { columns: { id: true, username: true, profilePicture: true } },
                labels: { columns: { id: true, name: true } },
              },
            },
          },
        },
      },
      columns: {
        id: true,
        name: true,
        defaultPermissions: true,
      },
    });

    if (!project) {
      return undefined;
    }

    return {
      id: project.id,
      name: project.name,
      columns: project.columns,
      defaultPermissions: permissionsFromNumber(project.defaultPermissions),
    };
  }
}
