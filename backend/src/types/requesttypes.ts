import type { Request } from "express";

export type Params = "userId" | "projectId" | "taskId";

export type RequestWithParams<Include extends Params> = Request & {
  [K in Include]: number;
};
