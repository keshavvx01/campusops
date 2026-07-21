import { Router } from "express";
import { authenticate } from "../auth/auth.middleware";
import { authorize } from "../auth/rbac.middleware";

import {
  createFacultyController,
  getFacultiesController,
  getFacultyByIdController,
  updateFacultyController,
  deleteFacultyController,
} from "./faculty.controller";

const router = Router();

router.post(
  "/",
  authenticate,
  authorize("SUPER_ADMIN"),
  createFacultyController
);

router.get(
  "/",
  authenticate,
  authorize("SUPER_ADMIN", "ADMIN"),
  getFacultiesController
);

router.get(
  "/:id",
  authenticate,
  authorize("SUPER_ADMIN", "ADMIN"),
  getFacultyByIdController
);

router.patch(
  "/:id",
  authenticate,
  authorize("SUPER_ADMIN"),
  updateFacultyController
);

router.delete(
  "/:id",
  authenticate,
  authorize("SUPER_ADMIN"),
  deleteFacultyController
);

export default router;