import express from "express";
import {
  createDocument,
  getMyDocuments,
} from "../controllers/document.controller.js";
import auth from "../middleware/auth.middleware.js";
import { allowRoles } from "../middleware/role.middleware.js";

const router = express.Router();

/**
 * Only EDITORS can create documents
 */
router.post(
  "/",
  auth,
  allowRoles("editor"),
  createDocument
);

/**
 * Viewers + Editors can view documents
 */
router.get(
  "/",
  auth,
  allowRoles("editor", "viewer"),
  getMyDocuments
);

export default router;
