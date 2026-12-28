import { eq, max } from "drizzle-orm";
import db from "../db/db.js";
import { columnsTable, projectsTable, rolesTable } from "../db/schema.js";
import { IColumn as INewColumn } from "../types/column.js";
import { Label } from "../types/label.js";
import { mergePermissions } from "../types/permissions.js";
import { INewProject, Project } from "../types/project.js";
import { Role } from "../types/role.js";
import { ExposableUserWithRole, ProjectUserData } from "../types/user.js";

export type ProjectCreationError = {
  duplicateRoles: boolean;
  duplicateColumns: boolean;
  projectExists: boolean;
};

export class ProjectManager {
  async getUserProjects(userId: number): Promise<Pick<Project, "id" | "name">[]> {
    const projects = await db.query.projects.findMany({
      where: { members: { id: userId } },
      columns: { id: true, name: true },
    });

    return projects;
  }

  async createProject(project: INewProject): Promise<number | ProjectCreationError> {
    const columnNames = project.columns.map((c) => c.name.toLowerCase());
    const roleNames = project.roles.map((r) => r.name.toLowerCase());

    const duplicateColumns = new Set(columnNames).size !== columnNames.length;
    const duplicateRoles =
      roleNames.includes("owner") || new Set(roleNames).size !== roleNames.length;

    if (duplicateColumns || duplicateRoles) {
      return {
        duplicateColumns,
        duplicateRoles,
        projectExists: false,
      };
    }

    const id = await db.transaction(async (tx) => {
      const result = await tx
        .insert(projectsTable)
        .values({
          name: project.name,
          defaultPermissions: project.defaultPermissions,
          ownerId: project.ownerId,
        })
        .onConflictDoNothing()
        .returning({ id: projectsTable.id });

      if (result.length === 0) {
        return undefined;
      }

      const projectId = result[0].id;

      if (project.columns.length > 0) {
        await tx.insert(columnsTable).values(
          project.columns.map((c) => {
            return {
              name: c.name,
              position: c.position,
              projectId,
            };
          }),
        );
      }

      if (project.roles.length > 0) {
        await tx.insert(rolesTable).values(
          project.roles.map((r) => {
            return {
              name: r.name,
              permissions: r.permissions,
              projectId,
            };
          }),
        );
      }

      return projectId;
    });

    return id ?? { duplicateColumns: false, duplicateRoles: false, projectExists: true };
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
          columns: { id: true, name: true, position: true },
          with: {
            tasks: {
              columns: { id: true, title: true, position: true },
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

    return project;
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
  ): Promise<ProjectUserData | undefined> {
    const membership = await db.query.memberships.findFirst({
      where: {
        projectId: projectId,
        userId: userId,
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
            ownerId: true,
          },
        },
      },
    });

    if (!membership) {
      return undefined;
    }

    const mergedPermissions = membership.role
      ? mergePermissions(membership.role.permissions, membership.project.defaultPermissions)
      : membership.project.defaultPermissions;

    return {
      ...membership.user,
      role: membership.role
        ? {
            id: membership.role?.id,
            name: membership.role?.name,
            isOwner: membership.project.ownerId === userId,
          }
        : null,
      permissions: mergedPermissions,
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

  async getRoles(projectId: number, requesterId: number): Promise<Role[] | undefined> {
    const project = await db.query.projects.findFirst({
      where: {
        id: projectId,
        members: {
          id: requesterId,
        },
      },
      columns: {},
      with: {
        roles: {
          columns: {
            id: true,
            name: true,
            permissions: true,
          },
        },
      },
    });

    if (!project) {
      return undefined;
    }

    return project.roles;
  }

  async createColumn(
    projectId: number,
    column: INewColumn,
    requesterId: number,
  ): Promise<number | undefined> {
    const columnId = await db.transaction(async (tx) => {
      const membership = await tx.query.memberships.findFirst({
        where: {
          projectId: projectId,
          userId: requesterId,
        },
        columns: {},
        with: {
          role: {
            columns: {
              permissions: true,
            },
          },
          project: {
            columns: {
              defaultPermissions: true,
              ownerId: true,
            },
          },
        },
      });

      if (!membership) {
        return undefined;
      }

      const mergedPermissions = membership.role
        ? mergePermissions(membership.role.permissions, membership.project.defaultPermissions)
        : membership.project.defaultPermissions;

      // Lock the project while we are doing this, so no one else can insert a column
      await tx
        .select()
        .from(projectsTable)
        .where(eq(projectsTable.id, projectId))
        .for("no key update");
      const [{ maxPosition }] = await tx
        .select({ maxPosition: max(columnsTable.position) })
        .from(columnsTable)
        .where(eq(columnsTable.projectId, projectId));

      if (membership.project.ownerId === requesterId || mergedPermissions.createEditDeleteColumns) {
        const [result] = await tx
          .insert(columnsTable)
          .values({
            name: column.name,
            projectId: projectId,
            position: maxPosition !== null ? maxPosition + 1 : 0,
          })
          .onConflictDoNothing({ target: [columnsTable.projectId, columnsTable.name] })
          .returning({ id: columnsTable.id });
        // TODO: error for already exists
        return result?.id;
      } else {
        return undefined;
      }
    });

    return columnId;
  }
}
