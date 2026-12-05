import { User } from "../types/user.js";
import { type INewUser } from "../types/auth.js";
import db from "../db/db.js";
import { usersTable } from "../db/schema.js";
import argon2 from "argon2";

export class Users {
  async createUser(
    user: INewUser,
  ): Promise<Omit<User, "password"> | { usernameTaken: boolean; emailTaken: boolean }> {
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
      .returning({
        id: usersTable.id,
        username: usersTable.username,
        email: usersTable.email,
        profilePicture: usersTable.profilePicture,
      });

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

  async getUserByIdentifier(identifier: string): Promise<User | undefined> {
    if (identifier.includes("@")) {
      const user = await db.query.users.findFirst({ where: { email: identifier } });
      return user;
    } else {
      const user = await db.query.users.findFirst({ where: { username: identifier } });
      return user;
    }
  }
}
