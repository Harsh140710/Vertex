import { Router } from "express";
import { createProject, deleteProject, getProjects, getProjectsById, getStaredProjects, toggleStar } from "../controllers/project.contoller";

const router = Router();

router.post("/", createProject);
router.get("/", getProjects);
router.get("/stared", getStaredProjects);
router.get("/:id", getProjectsById);
router.patch("/:id", toggleStar);
router.delete("/:id", deleteProject);

export default router;
