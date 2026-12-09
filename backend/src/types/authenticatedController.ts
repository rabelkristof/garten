import type { Request, Response } from "express";

export interface AuthenticatedRequest extends Request {
  userId: number;
}

export type AuthenticatedController = (req: AuthenticatedRequest, res: Response) => Promise<void>;
