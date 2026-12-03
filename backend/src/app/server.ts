import app from "./app.js";
import type { NextFunction, Request, Response } from "express";
import authRouter from "../routes/auth.js";
import { ZodError } from "zod";

app.use(authRouter);

app.use((err: unknown, _req: Request, res: Response, next: NextFunction) => {
  if (err) {
    if (err instanceof ZodError) {
      res.status(400).json({ reason: "Invalid request body" });
      return;
    }
    res.status(500).json({ reason: "Internal Server Error" });
    return;
  }

  next();
});
app.listen(3000);
