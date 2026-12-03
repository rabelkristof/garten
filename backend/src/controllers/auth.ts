import type { Request, Response } from "express";
import { NewUser } from "../types/user.js";
import { Users } from "../managers/users.js";

const users = new Users();
export async function register(req: Request, res: Response) {
  const newUser = NewUser.parse(req.body);

  const id = await users.createUser(newUser);
  res.status(201).send();
}
