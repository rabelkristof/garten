import { Router } from "express";
import { authenticate } from "../middleware/authentication.js";
import { createProject, getProjects } from "../controllers/project.js";

const router = Router();

router.get("/projects", authenticate(getProjects));
router.post("/projects", authenticate(createProject));

export default router;
