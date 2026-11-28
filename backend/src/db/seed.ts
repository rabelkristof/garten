import db from "./db.js";
import { usersTable } from "./schema.js";

const USERS = 100000;
const PROJECTS = 5000;
const MAX_USERS_PER_PROJECT = 1000;

async function createUser(
  username: string,
  email: string,
  password: string,
  profilePicture: string,
): Promise<number> {
  const [{ id }] = await db
    .insert(usersTable)
    .values({ username, email, password, profilePicture })
    .returning({ id: usersTable.id });

  return id;
}

await db.transaction(async (tx) => {
  const userIds: number[] = [];
  for (let i = 0; i < USERS; i++) {
    userIds.push(
      await createUser(
        `user${i}`,
        `email${i}@garten.com`,
        `password${i}`,
        `pfp${i}`,
      ),
    );
  }
});
