import { Router } from "express";
import { authenticate } from "../auth/auth.middleware";
import { authorize } from "../auth/rbac.middleware";

import {
  createStudentController,
  getStudentsController,
  getStudentByIdController,
  updateStudentController,
  deleteStudentController,
} from "./students.controller";

const router = Router();

router.post(
  "/",
  authenticate,
  authorize("SUPER_ADMIN"),
  createStudentController
);

router.get(
  "/",
  authenticate,
  authorize("SUPER_ADMIN", "ADMIN"),
  getStudentsController
);

router.get(
  "/:id",
  authenticate,
 authorize("SUPER_ADMIN", "ADMIN"),
  getStudentByIdController
);

router.patch(
  "/:id",
  authenticate,
  authorize("SUPER_ADMIN"),
  updateStudentController
);

router.delete(
  "/:id",
  authenticate,
  authorize("SUPER_ADMIN"),
  deleteStudentController
);

export default router;