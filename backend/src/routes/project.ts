import { Router } from "express";
import { authenticate } from "../middleware/authentication.js";
import {
  createProject,
  getOwnProjectData,
  getProject,
  getProjectLabels,
  getProjectMembers,
  getProjects,
} from "../controllers/project.js";
import { chain } from "../middleware/chain.js";
import { parseProjectId } from "../middleware/parseprojectid.js";

const router = Router();

router.get("/projects", chain(authenticate, getProjects));
router.post("/projects", chain(authenticate, createProject));
router.get("/projects/:projectId", chain(authenticate, parseProjectId, getProject));
router.get("/projects/:projectId/users", chain(authenticate, parseProjectId, getProjectMembers));
router.get("/projects/:projectId/users/me", chain(authenticate, parseProjectId, getOwnProjectData));
router.get("/projects/:projectId/labels", chain(authenticate, parseProjectId, getProjectLabels));

export default router;
