import { Router } from "express";
import { creaetFile, creaetRootFolder, createFolder, delteFile, getTree, updateFile, getFile } from "../controllers/file.conroller";

const router = Router();


router.post("/create-root-folder", creaetRootFolder);
router.post("/create-folder", createFolder);
router.post("/create-file", creaetFile);
router.put("/update/:id", updateFile);
router.delete("/:id", delteFile);
router.get("/:id", getFile);
router.get("/tree/:projectId", getTree)

export default router;