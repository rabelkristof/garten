import { Router } from "express";
import { authenticate } from "../middleware/authentication.js";
import {
  createProject,
  getOwnProjectData,
  getProject,
  getProjectMembers,
  getProjects,
} from "../controllers/project.js";

const router = Router();

router.get("/projects", authenticate(getProjects));
router.post("/projects", authenticate(createProject));
router.get("/projects/:projectId", authenticate(getProject));
router.get("/projects/:projectId/users", authenticate(getProjectMembers));
router.get("/projects/:projectId/users/me", authenticate(getOwnProjectData));

export default router;
