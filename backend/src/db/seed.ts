import { PgAsyncTransaction } from "drizzle-orm/pg-core";
import db from "./db.js";
import {
  columnsTable,
  labelsTable,
  projectMembershipsTable,
  projectsTable,
  rolesTable,
  tasksTable,
  usersTable,
} from "./schema.js";
import { NodePgQueryResultHKT } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";

const USERS = 100000;
const PROJECTS = 5000;
const TASKS_PER_COLUMN = 20;
const MAX_USERS_PER_PROJECT = 1000;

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
) {
  const taskIds = (
    await tx.execute(
      sql<number>`SELECT id FROM ${tasksTable} WHERE ${tasksTable.columnId} = ${columnId} FOR NO KEY UPDATE`,
    )
  ).rows.map((r) => r.id as number);
  tx.insert(tasksTable).values({ title, description, position: 0, columnId, creatorId });
}

async function createMembership(
  tx: PgAsyncTransaction<NodePgQueryResultHKT>,
  userId: number,
  projectId: number,
  roleId: number | undefined,
) {
  await tx.insert(projectMembershipsTable).values({ userId, projectId, roleId });
}

await db.transaction(async (tx) => {
  const userIds: number[] = [];
  for (let i = 0; i < USERS; i++) {
    userIds.push(
      await createUser(tx, `user${i}`, `email${i}@garten.com`, `password${i}`, `pfp${i}`),
    );
  }

  const projectIds: number[] = [];
  for (let i = 0; i < PROJECTS; i++) {
    // Add owner to members
    projectIds.push(await createProject(tx, `project${i}`, 0, userIds[randomInt(userIds.length)]));
  }

  for (const projectId of projectIds) {
    const roleIds = await createRoles(tx, projectId);
    const columnIds = await createColumns(tx, projectId);
    const labelIds = await createLabels(tx, projectId);
    const memberIds: number[] = [];
    tx.transaction(async (taskTx) => {
      const columnIds = (
        await taskTx.query.columns.findMany({
          columns: { id: true },
          where: { projectId: projectId },
        })
      ).map((r) => r.id);
      for (const columnId of columnIds) {
        for (let i = 0; i < TASKS_PER_COLUMN; i++) {
          await createNewTask(tx, `Task${i}`, `Description of task${i}`, columnId);
        }
      }
    });
  }
});
