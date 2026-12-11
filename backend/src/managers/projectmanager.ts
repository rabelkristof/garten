import db from "../db/db.js";
import { columnsTable, projectsTable, rolesTable } from "../db/schema.js";
import { Label } from "../types/label.js";
import { numberFromPermissions, permissionsFromNumber } from "../types/permissions.js";
import { INewProject, Project } from "../types/project.js";
import { ExposableUserWithRole, ExposableUserWithRoleAndPermissions } from "../types/user.js";

export class ProjectManager {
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

  async getProject(projectId: number, requesterId: number): Promise<Project | undefined> {
    const project = await db.query.projects.findFirst({
      where: {
        id: projectId,
        members: {
          id: requesterId,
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

  async getProjectMembers(
    projectId: number,
    requesterId: number,
  ): Promise<ExposableUserWithRole[] | undefined> {
    const memberships = await db.query.memberships.findMany({
      where: {
        project: {
          id: projectId,
          members: {
            id: requesterId,
          },
        },
      },
      columns: {},
      with: {
        user: {
          columns: {
            id: true,
            username: true,
            profilePicture: true,
          },
        },
        role: {
          columns: {
            id: true,
            name: true,
          },
        },
      },
    });

    // This means the user is not a member of that project,
    // since there will always be at least 1 member (the owner)
    if (memberships.length === 0) {
      return undefined;
    }

    return memberships.map((m) => {
      return {
        ...m.user,
        role: m.role
          ? {
              ...m.role,
            }
          : null,
      };
    });
  }

  async getProjectMemberData(
    projectId: number,
    userId: number,
  ): Promise<ExposableUserWithRoleAndPermissions | undefined> {
    const membership = await db.query.memberships.findFirst({
      where: {
        project: {
          id: projectId,
          members: {
            id: userId,
          },
        },
      },
      columns: {},
      with: {
        user: {
          columns: {
            id: true,
            username: true,
            profilePicture: true,
          },
        },
        role: {
          columns: {
            id: true,
            name: true,
            permissions: true,
          },
        },
        project: {
          columns: {
            defaultPermissions: true,
          },
        },
      },
    });

    if (!membership) {
      return undefined;
    }

    const mergedPermissions =
      (membership.role?.permissions ?? 0) | membership.project.defaultPermissions;

    return {
      ...membership.user,
      role: membership.role
        ? {
            id: membership.role?.id,
            name: membership.role?.name,
          }
        : null,
      permissions: permissionsFromNumber(mergedPermissions),
    };
  }

  async getLabels(projectId: number, requesterId: number): Promise<Label[] | undefined> {
    const project = await db.query.projects.findFirst({
      where: {
        id: projectId,
        members: {
          id: requesterId,
        },
      },
      columns: {},
      with: {
        labels: {
          columns: {
            id: true,
            name: true,
          },
        },
      },
    });

    if (!project) {
      return undefined;
    }

    return project.labels;
  }
}
