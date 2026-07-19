import { Router } from "express";
import { authenticate } from "../auth/auth.middleware";
import { authorize } from "../auth/rbac.middleware";
import {
  createSubjectController,
  getSubjectsController,
  getSubjectByIdController,
  updateSubjectController,
  deleteSubjectController,
} from "./subjects.controller";

const router = Router();

router.post(
  "/",
  authenticate,
  authorize("SUPER_ADMIN"),
  createSubjectController
);
router.get(
  "/",
  authenticate,
  authorize("SUPER_ADMIN", "ADMIN"),
  getSubjectsController
);

router.get(
  "/:id",
  authenticate,
  authorize("SUPER_ADMIN", "ADMIN"),
  getSubjectByIdController
);

router.patch(
  "/:id",
  authenticate,
  authorize("SUPER_ADMIN"),
  updateSubjectController
);

router.delete(
  "/:id",
  authenticate,
  authorize("SUPER_ADMIN"),
  deleteSubjectController
);

export default router;