import type { PgAsyncTransaction } from "drizzle-orm/pg-core";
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
import type { NodePgQueryResultHKT } from "drizzle-orm/node-postgres";
import { eq, sql } from "drizzle-orm";
import { hash } from "crypto";

const USERS = 100000;
const PROJECTS = 5000;
const TASKS_PER_COLUMN = 20;
const MAX_USERS_PER_PROJECT = 100;
const MAX_COMMENTS_PER_TASK = 10;
const MAX_ASSIGNEES_PER_TASK = 3;

function randomInt(max: number): number {
  return Math.floor(Math.random() * max);
}

async function createUser(
  tx: PgAsyncTransaction<NodePgQueryResultHKT>,
  username: string,
  email: string,
  password: string,
  profilePicture: string,
): Promise<number> {
  const [{ id }] = await tx
    .insert(usersTable)
    .values({ username, email, password, profilePicture })
    .returning({ id: usersTable.id });

  return id;
}

async function createProject(
  tx: PgAsyncTransaction<NodePgQueryResultHKT>,
  name: string,
  defaultPermissions: number,
  ownerId: number,
): Promise<number> {
  const [{ id }] = await tx
    .insert(projectsTable)
    .values({ name, defaultPermissions, ownerId })
    .returning({ id: projectsTable.id });

  return id;
}

async function createRoles(
  tx: PgAsyncTransaction<NodePgQueryResultHKT>,
  projectId: number,
): Promise<number[]> {
  const ids = (
    await tx
      .insert(rolesTable)
      .values([
        { name: "Admin", permissions: 511, projectId },
        { name: "Developer", permissions: 2, projectId },
        { name: "Viewer", permissions: 0, projectId },
      ])
      .returning({ id: rolesTable.id })
  ).map((r) => r.id);

  return ids;
}

async function createColumns(
  tx: PgAsyncTransaction<NodePgQueryResultHKT>,
  projectId: number,
): Promise<number[]> {
  const ids = (
    await tx
      .insert(columnsTable)
      .values([
        { name: "To Do", position: 0, projectId },
        { name: "Doing", position: 1, projectId },
        { name: "Done", position: 2, projectId },
      ])
      .returning({ id: columnsTable.id })
  ).map((r) => r.id);

  return ids;
}

async function createLabels(
  tx: PgAsyncTransaction<NodePgQueryResultHKT>,
  projectId: number,
): Promise<number[]> {
  const ids = (
    await tx
      .insert(labelsTable)
      .values([
        { name: "Frontend", projectId },
        { name: "Backend", projectId },
        { name: "Performance", projectId },
        { name: "Feature", projectId },
        { name: "Bug", projectId },
        { name: "Refactor", projectId },
      ])
      .returning({ id: labelsTable.id })
  ).map((r) => r.id);

  return ids;
}

async function createNewTask(
  tx: PgAsyncTransaction<NodePgQueryResultHKT>,
  title: string,
  description: string,
  columnId: number,
  creatorId: number,
): Promise<number> {
  return await tx.transaction(async (taskTx) => {
    await taskTx
      .select()
      .from(columnsTable)
      .where(eq(columnsTable.id, columnId))
      .for("no key update");

    // Shift over all the other tasks.
    await taskTx
      .update(tasksTable)
      .set({ position: sql`${tasksTable.position} + 1` })
      .where(eq(tasksTable.columnId, columnId));

    const [{ id: taskId }] = await taskTx
      .insert(tasksTable)
      .values({
        title,
        description,
        position: 0,
        columnId,
        creatorId,
      })
      .returning({ id: tasksTable.id });

    return taskId;
  });
}

async function addMembers(
  tx: PgAsyncTransaction<NodePgQueryResultHKT>,
  projectId: number,
  userIds: number[],
  roleIds: number[],
): Promise<number[]> {
  const [{ id: ownerId }] = await tx
    .select({ id: projectsTable.ownerId })
    .from(projectsTable)
    .where(eq(projectsTable.id, projectId));

  const memberIds: number[] = [ownerId];
  for (let i = 0; i < randomInt(MAX_USERS_PER_PROJECT); i++) {
    const allowedUserIds = userIds.filter((id) => !memberIds.includes(id));
    // Exit loop if there are no more available users
    if (allowedUserIds.length === 0) break;
    const newMemberId = allowedUserIds[randomInt(allowedUserIds.length)];
    await tx
      .insert(projectMembershipsTable)
      // roleIds.length + 1 so undefined is possible (no role)
      .values({
        userId: newMemberId,
        projectId,
        roleId: roleIds[randomInt(roleIds.length + 1)],
      });
    memberIds.push(newMemberId);
  }

  return memberIds;
}

await db.transaction(async (tx) => {
  console.log("Creating users...");
  const userIds: number[] = [];
  for (let i = 0; i < USERS; i++) {
    const userId = await createUser(
      tx,
      `user${i}`,
      `email${i}@garten.com`,
      `password${i}`,
      `pfp${i}`,
    );
    userIds.push(userId);

    // Create a password reset link for the user
    await tx.insert(passwordResetLinkTable).values({
      hash: hash("sha512", `${i}`, "buffer"),
      userId,
    });
  }

  console.log("Creating projects...");
  const projectIds: number[] = [];
  for (let i = 0; i < PROJECTS; i++) {
    projectIds.push(await createProject(tx, `project${i}`, 0, userIds[randomInt(userIds.length)]));
  }

  console.log("Filling projects with data...");
  let projectNumber = 1;
  for (const projectId of projectIds) {
    // Create roles
    const roleIds = await createRoles(tx, projectId);
    // Create columns
    const columnIds = await createColumns(tx, projectId);
    // Create labels
    const labelIds = await createLabels(tx, projectId);
    // Add members
    const memberIds = await addMembers(tx, projectId, userIds, roleIds);
    const taskIds: number[] = [];

    // Add tasks
    for (const columnId of columnIds) {
      for (let i = 0; i < TASKS_PER_COLUMN; i++) {
        const taskId = await createNewTask(
          tx,
          `Task${i}`,
          `Description of task${i}`,
          columnId,
          memberIds[randomInt(memberIds.length)],
        );
        taskIds.push(taskId);
      }
    }

    for (const taskId of taskIds) {
      // Add labels to task
      await tx.insert(labelingsTable).values({
        taskId,
        labelId: labelIds[randomInt(labelIds.length)],
      });
      // Add comments to task
      for (let i = 0; i < randomInt(MAX_COMMENTS_PER_TASK); i++) {
        await tx.insert(commentsTable).values({
          content: `Comment ${i}`,
          taskId,
          // memberIds.length + 1 so undefined is possible (meaning deleted user)
          creatorId: memberIds[randomInt(memberIds.length + 1)],
        });
      }

      const assigneeIds: number[] = [];
      // Assign users to tasks
      for (let i = 0; i < randomInt(MAX_ASSIGNEES_PER_TASK); i++) {
        const allowedAssignees = memberIds.filter((id) => !assigneeIds.includes(id));
        // Exit loop if there are no more members to assign
        if (allowedAssignees.length === 0) break;

        const assigneeId = allowedAssignees[randomInt(allowedAssignees.length)];
        await tx.insert(taskAssignmentsTable).values({
          taskId,
          userId: assigneeId,
        });
        assigneeIds.push(assigneeId);
      }
    }

    // Create an invite link for the project
    await tx.insert(inviteLinkTable).values({
      code: `1nv1T3${projectId}`,
      isSingleUse: randomInt(2) === 0,
      projectId,
    });
    console.log(`Project ${projectNumber} done`);
    projectNumber++;
  }
});

console.log("Done");
