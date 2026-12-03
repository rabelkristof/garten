import { User, type INewUser } from "../types/user.js";
import db from "../db/db.js";
import { usersTable } from "../db/schema.js";
import argon2 from "argon2";

export class Users {
  async createUser(user: INewUser): Promise<User> {
    const passwordHash = await argon2.hash(user.password, {
      type: argon2.argon2id,
    });

    const [{ id }] = await db
      .insert(usersTable)
      .values({
        username: user.username,
        email: user.email,
        password: passwordHash,
      })
      .returning({ id: usersTable.id });

    return id;
  }
}
