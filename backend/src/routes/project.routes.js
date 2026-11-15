import express from "express";
import {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
} from "../controllers/project.controller.js";
import { validateProject, handleValidationErrors } from "../middleware/validation.js";
import { requireAdmin } from "../middleware/auth.js";

const router = express.Router();

// Public routes (read-only)
router.get("/", getProjects);
router.get("/:id", getProjectById);

// Protected administrative routes
router.post("/", requireAdmin, validateProject, handleValidationErrors, createProject);
router.put("/:id", requireAdmin, validateProject, handleValidationErrors, updateProject);
router.delete("/:id", requireAdmin, deleteProject);

export default router;
