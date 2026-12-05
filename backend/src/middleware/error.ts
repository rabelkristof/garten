import type { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";

export function handleError(err: unknown, _req: Request, res: Response, next: NextFunction) {
  if (!err) {
    next();
  }

  if (err instanceof ZodError) {
    res
      .status(400)
      .json({ reason: "Invalid request body", errors: err.issues.map((i) => i.message) });
  } else if (err instanceof SyntaxError && "body" in err && "status" in err && err.status === 400) {
    res.status(400).json({ reason: "Invalid request body", error: err.message });
  } else {
    console.error(err);
    res.status(500).json({ reason: "Internal Server Error" });
  }
}
