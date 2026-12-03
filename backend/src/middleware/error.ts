import type { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";

export function handleError(err: unknown, _req: Request, res: Response, next: NextFunction) {
  if (err) {
    if (err instanceof ZodError) {
      res.status(400).json({ reason: "Invalid request body" });
      return;
    }
    if (err instanceof Error) {
      res.status(500).json({ reason: "Internal Server Error", message: err.message });
      return;
    }
    res.status(500).json({ reason: "Internal Server Error" });
  }

  next();
}
