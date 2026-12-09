import type { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { config } from "../app/config.js";
import { AuthenticatedController, AuthenticatedRequest } from "../types/authenticatedController.js";

export function authenticate(controller: AuthenticatedController) {
  return (req: Request, res: Response) => {
    try {
      const payload = jwt.verify(req.cookies["token"], config.secret);
      console.log(payload);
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
      controller(authenticatedRequest, res);
    } catch {
      res.status(401).json({ reason: "Unauthenticated" });
    }
  };
}
