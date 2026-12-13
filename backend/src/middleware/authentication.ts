import type { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { config } from "../app/config.js";
import { AuthenticatedRequest } from "../types/requesttypes.js";
import { EarlyReturn } from "../types/earlyreturn.js";

export function authenticate(req: Request, res: Response): Request & { userId: number } {
  try {
    const payload = jwt.verify(req.cookies["token"], config.secret);
    if (
      typeof payload === "string" ||
      !("userId" in payload) ||
      typeof payload.userId !== "number"
    ) {
      throw new Error("Invalid jwt payload");
    }

    const authenticatedRequest: AuthenticatedRequest = Object.assign(req, {
      userId: payload.userId,
    });

    return authenticatedRequest;
  } catch {
    res.status(401).json({ reason: "Unauthenticated" });
    throw new EarlyReturn();
  }
}
