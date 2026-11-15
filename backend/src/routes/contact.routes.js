import express from "express";
import {
  submitContact,
  getContacts,
  markAsRead,
  deleteContact,
} from "../controllers/contact.controller.js";
import { validateContactForm, handleValidationErrors } from "../middleware/validation.js";
import { contactLimiter } from "../middleware/rateLimiter.js";
import { requireAdmin } from "../middleware/auth.js";

const router = express.Router();

// Public route - submit contact form (strictly rate limited & validated)
router.post("/", contactLimiter, validateContactForm, handleValidationErrors, submitContact);

// Protected routes (Admin only)
router.get("/", requireAdmin, getContacts);
router.patch("/:id/read", requireAdmin, markAsRead);
router.delete("/:id", requireAdmin, deleteContact);

export default router;
