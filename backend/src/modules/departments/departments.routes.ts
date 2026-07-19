import { Router } from "express";
import { authenticate } from "../auth/auth.middleware";
import { authorize } from "../auth/rbac.middleware";
import {
  createDepartmentController,
  getDepartmentsController,
  getDepartmentByIdController,
  updateDepartmentController,
  deleteDepartmentController,}
from "./departments.controller";

const router = Router();

router.post(
  "/",
  authenticate,
  authorize("SUPER_ADMIN"),
  createDepartmentController
);

router.get(
  "/",
  authenticate,
  authorize("SUPER_ADMIN", "ADMIN"),
  getDepartmentsController
);

router.get(
  "/:id",
  authenticate,
  authorize("SUPER_ADMIN", "ADMIN"),
  getDepartmentByIdController
);

router.patch(
  "/:id",
  authenticate,
  authorize("SUPER_ADMIN"),
  updateDepartmentController
);

router.delete(
  "/:id",
  authenticate,
  authorize("SUPER_ADMIN"),
  deleteDepartmentController
);

export default router;