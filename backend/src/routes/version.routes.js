import express from "express";
import {
  createVersion,
  getVersionsByDocument,
  rollbackVersion,
} from "../controllers/version.controller.js";
import auth from "../middleware/auth.middleware.js";
import { allowRoles } from "../middleware/role.middleware.js";

const router = express.Router();

/**
 * Only editors can create versions
 */
router.post(
  "/",
  auth,
  allowRoles("editor"),
  createVersion
);

/**
 * Editors & viewers can see version history
 */
router.get(
  "/:documentId",
  auth,
  allowRoles("editor", "viewer"),
  getVersionsByDocument
);

/**
 * Only editors can rollback
 */
router.post(
  "/rollback/:versionId",
  auth,
  allowRoles("editor"),
  rollbackVersion
);

export default router;
