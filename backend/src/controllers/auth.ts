import type { Request, Response } from "express";
import { NewUser } from "../types/user.js";
import { Users } from "../managers/users.js";
import { TokenGenerator } from "../managers/tokengenerator.js";

const users = new Users();
export async function register(req: Request, res: Response) {
  const newUser = NewUser.parse(req.body);

  const createdUser = await users.createUser(newUser);
  if ("emailTaken" in createdUser) {
    res.status(403).json(createdUser);
    return;
  }

  const token = TokenGenerator.createToken({ id: createdUser.id });

  res.cookie("token", token, {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    maxAge: 2_592_000_000 /* 30 days */,
  });

  res.status(201).json({
    id: createdUser.id,
    username: createdUser.username,
    email: createdUser.email,
    pictureLink: createdUser.profilePicture,
  });
}
