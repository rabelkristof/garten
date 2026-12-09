import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { config } from "../app/config.js";
import { AuthenticatedController, AuthenticatedRequest } from "../types/authenticatedController.js";

export function authenticate(controller: AuthenticatedController) {
  return async (req: Request, res: Response, _next: NextFunction) => {
    let payload;
    try {
      payload = jwt.verify(req.cookies["token"], config.secret);
      if (
        typeof payload === "string" ||
        !("userId" in payload) ||
        typeof payload.userId !== "number"
      ) {
        throw new Error("Invalid jwt payload");
      }
    } catch {
      res.status(401).json({ reason: "Unauthenticated" });
      return;
    }

    const authenticatedRequest: AuthenticatedRequest = Object.assign(req, {
      userId: payload.userId,
    });
    await controller(authenticatedRequest, res);
  };
}
