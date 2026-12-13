import type { Request } from "express";

export type AuthenticatedRequest = Request & { userId: number };
export type RequestWithProject = Request & { projectId: number };

export type AuthenticatedRequestWithProject = AuthenticatedRequest & RequestWithProject;
