import type { NextFunction, Request, Response } from "express";
import { EarlyReturn } from "../types/earlyreturn.js";

type Controller<Req> = (req: Req, res: Response) => Promise<void>;
type Middleware = (req: Request, res: Response) => any;

type MergeReturns<F1 extends Middleware, F2> = ReturnType<F1> &
  (F2 extends Middleware ? ReturnType<F2> : F2);

type MergeHelper<First extends Middleware, Rest extends [...Middleware[]]> = Rest extends [
  Middleware,
]
  ? MergeReturns<First, ReturnType<Rest[0]>>
  : Rest extends [infer NextFirst extends Middleware, ...infer NextRest extends [...Middleware[]]]
    ? MergeReturns<First, MergeHelper<NextFirst, NextRest>>
    : never;

type MergeTupleReturns<Tuple> = Tuple extends [infer Only extends Middleware]
  ? ReturnType<Only>
  : Tuple extends [infer First extends Middleware, ...infer Rest extends Middleware[]]
    ? MergeHelper<First, Rest>
    : never;

export function chain<Ms extends Middleware[]>(
  ...handlers: [...middleware: Ms, controller: Controller<MergeTupleReturns<Ms>>]
) {
  return async (req: Request, res: Response, next: NextFunction) => {
    let finalRequest = req;
    try {
      // length - 1 so we don't end up calling the controller early
      for (let i = 0; i < handlers.length - 1; i++) {
        Object.assign(finalRequest, (handlers as unknown as Ms)[i](req, res)); // oxlint-disable-line
      }

      await handlers[handlers.length - 1](finalRequest as MergeTupleReturns<Ms>, res); // oxlint-disable-line
    } catch (err) {
      if (err instanceof EarlyReturn) {
        next();
      } else {
        next(err);
      }
    }
  };
}
