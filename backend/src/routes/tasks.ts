import { Router } from "express";
import { getTask } from "../controllers/task.js";
import { authenticate } from "../middleware/authentication.js";
import { parseTaskId } from "../middleware/parseTaskId.js";
import { chain } from "../middleware/chain.js";

const router = Router();

router.get("/tasks/:taskId", chain(authenticate, parseTaskId, getTask));

export default router;
