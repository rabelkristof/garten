import type { Request, Response } from "express";
import { LoginInfo } from "../types/account.js";
import { UserManager } from "../managers/usermanager.js";
import { config } from "../app/config.js";
import jwt from "jsonwebtoken";
import argon2 from "argon2";
import { NewUser } from "../types/user.js";

const users = new UserManager();
export async function register(req: Request, res: Response) {
  const newUser = NewUser.parse(req.body);

  const createdUser = await users.createUser(newUser);
  if ("emailTaken" in createdUser) {
    res.status(409).json(createdUser);
    return;
  }

  const token = jwt.sign({ userId: createdUser.id }, config.secret, {
    expiresIn: "30 days",
  });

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

export async function login(req: Request, res: Response) {
  const loginInfo = LoginInfo.parse(req.body);

  const user = await users.getUserByIdentifier(loginInfo.usernameOrEmail);
  if (!user) {
    res.status(404).json({
      reason: "Wrong credentials",
    });
    return;
  }

  if (!(await argon2.verify(user.password, loginInfo.password))) {
    res.status(404).json({ reason: "Wrong credentials" });
    return;
  }

  const responseUser = {
    id: user.id,
    username: user.username,
    email: user.email,
    profilePicture: user.profilePicture,
  };
  const token = jwt.sign({ userId: responseUser.id }, config.secret, {
    expiresIn: "30 days",
  });

  res.cookie("token", token, {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    maxAge: 2_592_000_000 /* 30 days */,
  });

  res.status(200).json(responseUser);
}

export async function logout(_req: Request, res: Response) {
  res.clearCookie("token");
  res.status(204).send();
}
