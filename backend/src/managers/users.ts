import { User, type INewUser } from "../types/user.js";
import db from "../db/db.js";
import { usersTable } from "../db/schema.js";
import argon2 from "argon2";

export class Users {
  async createUser(
    user: INewUser,
  ): Promise<User | { usernameTaken: boolean; emailTaken: boolean }> {
    const passwordHash = await argon2.hash(user.password, {
      type: argon2.argon2id,
    });

    const [newUser] = await db
      .insert(usersTable)
      .values({
        username: user.username,
        email: user.email,
        password: passwordHash,
      })
      .onConflictDoNothing()
      .returning();

    if (newUser) {
      return newUser;
    }

    const usernameConflict = await db.query.users.findFirst({
      where: { username: user.username },
    });
    const emailConflict = await db.query.users.findFirst({
      where: { email: user.email },
    });

    return {
      usernameTaken: usernameConflict !== undefined,
      emailTaken: emailConflict !== undefined,
    };
  }
}
