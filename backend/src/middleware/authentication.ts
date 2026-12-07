import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { config } from "../app/config.js";

export function authenticate(req: Request, res: Response, next: NextFunction) {
  console.log(req);
  try {
    const payload = jwt.verify(req.cookies["token"], config.secret);
    (req as any).userId = (payload as any).id; // oxlint-disable-line
    next();
  } catch {
    res.status(401).json({ reason: "Unauthenticated" });
  }
}
