import db from "./db.js";
import {
  columnsTable,
  commentsTable,
  inviteLinkTable,
  labelingsTable,
  labelsTable,
  passwordResetLinkTable,
  projectMembershipsTable,
  projectsTable,
  rolesTable,
  taskAssignmentsTable,
  tasksTable,
  usersTable,
} from "./schema.js";
import { hash } from "crypto";
import argon2 from "argon2";

// If you increase these too much it will oom so i don't recommend doing that
const USERS = 1000;
const PROJECTS = 50;
const TASKS_PER_COLUMN = 10;
const MAX_USERS_PER_PROJECT = 10;
const MAX_COMMENTS_PER_TASK = 5;
const MAX_ASSIGNEES_PER_TASK = 2;

function randomInt(max: number): number {
  return Math.floor(Math.random() * max);
}

async function bulkInsert<T>(
  values: T[],
  batchSize: number,
  insertFunction: (rows: T[]) => Promise<void>,
) {
  for (let i = 0; i < values.length; i += batchSize) {
    const toInsert = values.slice(i, i + batchSize);
    await insertFunction(toInsert);
  }
}

await db.transaction(async (tx) => {
  console.log("Creating users...");
  const users: (typeof usersTable.$inferInsert)[] = [];
  for (let i = 0; i < USERS; i++) {
    users.push({
      username: `user${i}`,
      email: `email${i}@garten.com`,
      password: await argon2.hash(`password${i}`),
    });
  }

  // Add users
  let userIds: number[] = [];
  await bulkInsert(users, 5000, async (rows) => {
    userIds = userIds.concat(
      (await tx.insert(usersTable).values(rows).returning({ id: usersTable.id })).map((r) => r.id),
    );
  });

  // Add a password reset link for each
  console.log("Creating password reset links...");
  await bulkInsert(
    userIds.map((id) => {
      return {
        hash: hash("sha512", `${id}`, "buffer"),
        userId: id,
      };
    }),
    10000,
    async (rows) => {
      await tx.insert(passwordResetLinkTable).values(rows);
    },
  );

  console.log("Creating projects...");
  const projectsToCreate: (typeof projectsTable.$inferInsert)[] = [];
  for (let i = 0; i < PROJECTS; i++) {
    projectsToCreate.push({
      name: `project${i}`,
      defaultPermissions: {
        assignDeassignLabelsForOthersTasks: false,
        assignUsersToOthersTasks: false,
        createEditDeleteColumns: false,
        createEditDeleteLabels: false,
        createEditDeleteTasks: false,
        deassignUsersFromOthersTasks: false,
        editDeleteOthersTasks: false,
        inviteUsers: false,
        removeUsers: false,
      },
      ownerId: userIds[randomInt(userIds.length)],
    });
  }

  let projectData: { id: number; ownerId: number }[] = [];
  await bulkInsert(projectsToCreate, 5000, async (rows) => {
    projectData = projectData.concat(
      await tx
        .insert(projectsTable)
        .values(rows)
        .returning({ id: projectsTable.id, ownerId: projectsTable.ownerId }),
    );
  });

  type ProjectData = {
    ownerId: number;
    roleIds: number[];
    labelIds: number[];
    memberIds: number[];
    columnIds: number[];
    taskIds: number[];
  };

  const projects: Map<number, ProjectData> = new Map(
    projectData.map((d) => {
      return [
        d.id,
        {
          ownerId: d.ownerId,
          roleIds: [],
          labelIds: [],
          memberIds: [d.ownerId],
          columnIds: [],
          taskIds: [],
        },
      ];
    }),
  );

  console.log("Creating roles...");
  const roles = projects
    .keys()
    .flatMap((projectId): (typeof rolesTable.$inferInsert)[] => [
      {
        name: "Admin",
        permissions: {
          assignDeassignLabelsForOthersTasks: true,
          assignUsersToOthersTasks: true,
          createEditDeleteColumns: true,
          createEditDeleteLabels: true,
          createEditDeleteTasks: true,
          deassignUsersFromOthersTasks: true,
          editDeleteOthersTasks: true,
          inviteUsers: true,
          removeUsers: true,
        },
        projectId,
      },
      {
        name: "Developer",
        permissions: {
          assignDeassignLabelsForOthersTasks: true,
          assignUsersToOthersTasks: true,
          createEditDeleteColumns: false,
          createEditDeleteLabels: false,
          createEditDeleteTasks: true,
          deassignUsersFromOthersTasks: true,
          editDeleteOthersTasks: false,
          inviteUsers: false,
          removeUsers: false,
        },
        projectId,
      },
      {
        name: "Viewer",
        permissions: {
          assignDeassignLabelsForOthersTasks: false,
          assignUsersToOthersTasks: false,
          createEditDeleteColumns: false,
          createEditDeleteLabels: false,
          createEditDeleteTasks: false,
          deassignUsersFromOthersTasks: false,
          editDeleteOthersTasks: false,
          inviteUsers: false,
          removeUsers: false,
        },
        projectId,
      },
    ])
    .toArray();

  await bulkInsert(roles, 5000, async (rows) => {
    (
      await tx
        .insert(rolesTable)
        .values(rows)
        .returning({ id: rolesTable.id, projectId: rolesTable.projectId })
    ).forEach((r) => {
      projects.get(r.projectId)!.roleIds.push(r.id);
    });
  });

  const columnIdToProject: Map<number, ProjectData> = new Map();
  console.log("Creating columns...");
  const columns = projects
    .keys()
    .flatMap((projectId) => [
      { name: "To Do", position: 0, projectId },
      { name: "Doing", position: 1, projectId },
      { name: "Done", position: 2, projectId },
    ])
    .toArray();

  await bulkInsert(columns, 5000, async (rows) => {
    (
      await tx
        .insert(columnsTable)
        .values(rows)
        .returning({ id: columnsTable.id, projectId: columnsTable.projectId })
    ).forEach((r) => {
      projects.get(r.projectId)!.columnIds.push(r.id);
      columnIdToProject.set(r.id, projects.get(r.projectId)!);
    });
  });

  console.log("Creating labels...");
  const labels = projects
    .keys()
    .flatMap((projectId) => [
      { name: "Frontend", projectId },
      { name: "Backend", projectId },
      { name: "Performance", projectId },
      { name: "Feature", projectId },
      { name: "Bug", projectId },
      { name: "Refactor", projectId },
    ])
    .toArray();

  await bulkInsert(labels, 5000, async (rows) => {
    (
      await tx
        .insert(labelsTable)
        .values(rows)
        .returning({ id: labelsTable.id, projectId: labelsTable.projectId })
    ).forEach((r) => {
      projects.get(r.projectId)!.labelIds.push(r.id);
    });
  });

  console.log("Creating memberships...");
  const memberships = projects
    .entries()
    .flatMap(([projectId, project]) => {
      const projectMemberships: (typeof projectMembershipsTable.$inferInsert)[] = [];
      // If it's zero, only the owner is a member
      for (let i = 0; i < randomInt(MAX_USERS_PER_PROJECT); i++) {
        let chosenUserId = userIds[randomInt(userIds.length)];
        // If this person is already a member, choose another one
        while (project.memberIds.includes(chosenUserId)) {
          chosenUserId = userIds[randomInt(userIds.length)];
        }
        project.memberIds.push(chosenUserId);

        // length + 1 so undefined is possible (meaning no role)
        projectMemberships.push({
          projectId,
          userId: chosenUserId,
          roleId: project.roleIds[randomInt(project.roleIds.length + 1)],
        });
      }

      return projectMemberships;
    })
    .toArray();

  await bulkInsert(memberships, 5000, async (rows) => {
    await tx.insert(projectMembershipsTable).values(rows);
  });

  console.log("Creating tasks...");
  const tasks = projects
    .values()
    .flatMap((project, i) =>
      project.columnIds.flatMap((columnId, j) => {
        const columnTasks: (typeof tasksTable.$inferInsert)[] = [];
        for (let k = 0; k < TASKS_PER_COLUMN; k++) {
          columnTasks.push({
            title: `Task ${i + j + k + 1}`,
            description: `Description of task ${i + j + 1}`,
            position: k,
            columnId,
            creatorId: project.memberIds[randomInt(project.memberIds.length)],
          });
        }

        return columnTasks;
      }),
    )
    .toArray();

  await bulkInsert(tasks, 5000, async (rows) => {
    (
      await tx
        .insert(tasksTable)
        .values(rows)
        .returning({ id: tasksTable.id, columnId: tasksTable.columnId })
    ).forEach((r) => columnIdToProject.get(r.columnId)!.taskIds.push(r.id));
  });

  console.log("Adding labels...");
  const labelings = projects
    .values()
    .flatMap((project) => {
      return project.taskIds.map((taskId) => {
        return {
          taskId,
          labelId: project.labelIds[randomInt(project.labelIds.length)],
        };
      });
    })
    .toArray();

  await bulkInsert(labelings, 5000, async (rows) => {
    await tx.insert(labelingsTable).values(rows);
  });

  console.log("Adding comments...");
  const comments = projects
    .values()
    .flatMap((project, i) => {
      return project.taskIds.flatMap((taskId, j) => {
        const taskComments: (typeof commentsTable.$inferInsert)[] = [];
        for (let k = 0; k < randomInt(MAX_COMMENTS_PER_TASK); k++) {
          taskComments.push({
            content: `Comment on task ${i + j + k}`,
            taskId,
            creatorId: project.memberIds[randomInt(project.memberIds.length)],
          });
        }

        return taskComments;
      });
    })
    .toArray();

  await bulkInsert(comments, 5000, async (rows) => {
    await tx.insert(commentsTable).values(rows);
  });

  console.log("Adding assignments...");
  const assignments = projects
    .values()
    .flatMap((project) => {
      return project.taskIds.flatMap((taskId) => {
        const taskAssignments: (typeof taskAssignmentsTable.$inferInsert)[] = [];
        const assigneeIds: number[] = [];
        for (let i = 0; i < randomInt(MAX_ASSIGNEES_PER_TASK); i++) {
          let chosenUserId = userIds[randomInt(userIds.length)];
          // If this person is already assigned, choose another one
          while (assigneeIds.includes(chosenUserId)) {
            chosenUserId = userIds[randomInt(userIds.length)];
          }
          assigneeIds.push(chosenUserId);

          taskAssignments.push({
            taskId,
            userId: chosenUserId,
          });
        }

        return taskAssignments;
      });
    })
    .toArray();

  await bulkInsert(assignments, 5000, async (rows) => {
    await tx.insert(taskAssignmentsTable).values(rows);
  });

  console.log("Creating invite links...");
  const inviteLinks = projects
    .keys()
    .map((projectId) => {
      return {
        code: `1nv1T3${projectId}`,
        isSingleUse: randomInt(2) === 0,
        projectId,
      };
    })
    .toArray();

  await bulkInsert(inviteLinks, 5000, async (rows) => {
    await tx.insert(inviteLinkTable).values(rows);
  });
});

await db.$client.end();
console.log("Done");
