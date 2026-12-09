import { Router } from "express";
import { authenticate } from "../middleware/authentication.js";
import { getProjects } from "../controllers/project.js";

const router = Router();

router.get("/projects", authenticate(getProjects));

export default router;
